import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');
const origin=process.env.RMS_QA_ORIGIN||'http://127.0.0.1:4177';
const api='https://aodikrxcczbogjpsjwjt.supabase.co/functions/v1/api';
const source=await readFile('WIREFRAME/index.html','utf8');
const id=n=>'85000000-0000-4000-8000-'+String(n).padStart(12,'0');
const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul'}).format(new Date());
const people=[1,2].map(n=>({id:id(n),profileId:id(n),role:'maid',displayName:'테스트 메이드 '+n,status:'active'}));
const assignment={assignmentId:id(4),revision:1,cleaningTargetId:id(5),isCurrent:true,roomNumber:'101',maidProfileId:id(1),maidDisplayName:people[0].displayName,cleaningKind:'checkout',attemptStatus:'in_progress',notifiedAt:new Date().toISOString(),availableFrom:new Date().toISOString(),dueAt:new Date(Date.now()+3600000).toISOString(),serviceDate:today};
const impact={attempt:{attemptId:id(6),assignmentId:id(4),assignmentRevision:1,executionVersion:2,status:'in_progress'},profileVersion:1};
const boot=`window.qa={
  init(role,enabled){
    LIVE_RUNTIME.mode='live';LIVE_RUNTIME.status='ready';LIVE_RUNTIME.authGeneration++;
    LIVE_RUNTIME.config=normalizeRuntimeConfig({apiBaseUrl:'${api}',supabaseUrl:'https://aodikrxcczbogjpsjwjt.supabase.co',supabasePublishableKey:'sb_publishable_qa_fixture_not_a_real_key_1234567890',featureFlags:{optionalCleaningWorkflow:true,manualPayrollAdditions:enabled,cleaningPerformerCorrections:enabled}});
    state.remote=initialRemoteState();state.role=role;state.liveView=role==='admin'?'maids':'pay';state.adminMaidTab='pay';state.detail=null;
    state.remote.auth={...state.remote.auth,status:'authenticated',user:{profileId:'${id(9)}',role,displayName:'테스트',mustChangePassword:false},session:{accessToken:'qa',expiresAt:Date.now()+3600000}};
    for(const key of ['accounts','availability','payroll','rooms','complaints','notifications'])Object.assign(state.remote[key],{status:'ready',lastSuccessAt:new Date().toISOString()});
    state.remote.accounts.items=${JSON.stringify(people)};state.remote.payroll.weekStart=weekStartIso(liveKstIsoDate());syncAuthState(state);render();
  },
  manage(){const row=${JSON.stringify(assignment)};Object.assign(cleaningState(),{status:'ready',assignments:[row],serviceDate:liveKstIsoDate()});return openLiveAssignmentChange(row.cleaningTargetId);},
  history(status='approved'){state.liveView=state.role==='maid'?'done':'cleaning';cleaningState().inspectionDetail={readOnly:true,status:'ready',photos:[],submission:{id:'${id(8)}',status,candleCount:0,reviewContext:{roomNumber:'101',maidDisplayName:'테스트 메이드 1'}}};render();},
  adjustment(){return renderLivePayrollDetail({cycle:{maidProfileId:'${id(2)}',weekStart:state.remote.payroll.weekStart},entries:{adjustments:[{amount:8000,reasonCode:'MANUAL_PAYROLL_ADDITION',reason:'대청소 지원',weekStart:'2026-11-23',availableWeekStart:'2026-11-30',paidWeekStart:null},{amount:5000,reasonCode:'performer_transfer_in',weekStart:'2026-11-16',availableWeekStart:'2026-11-23',paidWeekStart:'2026-11-30'}]}});},
  totals(){return renderLivePayrollCycleCard({maidProfileId:'${id(1)}',status:'open',weekStart:state.remote.payroll.weekStart,itemCount:1,totalAmount:10,expectedAmount:20,performerAccrualAmount:11000,performerExpectedAmount:16000,payableAmount:19000,pendingAmount:5000});},
  expire(){document.getElementById('performer-correction-review').command.expiresAt=Date.now()-1;},
  rollover(){
    const day=makeScenario(14);initializeCleaningTargetLedger(day);
    const target=Object.values(day.cleaningTargets).find(t=>!t.closed&&day.assignments[t.id]?.maidId);
    if(!target)throw Error('missing assigned fixture');
    const a=day.assignments[target.id];Object.assign(a,{status:'notified',order:3});
    const before=a.maidId,original=target.planDate,next=addIsoDays(targetEffectiveDate(target),1);
    rolloverUnresolvedTargets(day,next);rolloverUnresolvedTargets(day,next);
    return {before,after:a.maidId,order:a.order,original,plan:target.planDate,status:a.status};
  }
};`;
const browser=await chromium.launch({headless:true});
const page=await browser.newPage({viewport:{width:390,height:900},serviceWorkers:'block'});page.setDefaultTimeout(6000);
const writes=[],errors=[],unhandled=[],historyReads=[];
let failHistory=false,loseAddition=false,loseCorrection=false,conflictCorrection=false,historyStatus='approved',correctionStage='approved';
const correctionReceipts=new Map();
page.on('pageerror',e=>errors.push(e.message));
await page.route('**/*',async route=>{
  const req=route.request(),url=new URL(req.url());
  const send=data=>route.fulfill({contentType:'application/json',body:JSON.stringify(data)});
  if(url.origin===origin){if(url.pathname==='/index.html')return route.fulfill({contentType:'text/html',body:source.replace('\n      void bootApplication();',()=>boot)});return route.continue();}
  assert(req.url().startsWith(api+'/'));const path=url.pathname.replace('/functions/v1/api','');
  if(req.method()==='POST')writes.push({path,body:req.postDataJSON(),key:req.headers()['idempotency-key']});
  if(path==='/v1/payroll/manual-additions'&&loseAddition){loseAddition=false;return route.abort('failed');}
  if(path==='/v1/payroll/manual-additions')return send({addition:{...req.postDataJSON(),id:id(10),availableWeekStart:req.postDataJSON().weekStart}});
  if(path==='/v1/payroll')return send({payroll:[],nextCursor:null});
  if(path==='/v1/attempts/lifecycle-impact')return send(impact);
  if(path==='/v1/availability/candidates')return send({candidates:people.map(row=>({...row,maidProfileId:row.id,workDate:today}))});
  if(path==='/v1/attempts/'+id(6)+'/lifecycle')return send({attempt:{...impact.attempt,status:'interrupted'}});
  if(path==='/v1/cleaning/performer-corrections/preview')return send({...req.postDataJSON(),expiresAt:new Date(Date.now()+300000).toISOString(),canConfirm:true,sourceWeekStart:'2026-11-23',stage:correctionStage,previewToken:'qa-impact',previousMaidProfileId:id(1),maidProfileId:id(2),previousDelta:['in_progress','submitted'].includes(correctionStage)?0:-20000,newDelta:['in_progress','submitted'].includes(correctionStage)?0:20000,settlementWeekStart:correctionStage==='paid'?'2026-12-07':'2026-11-30'});
  if(path==='/v1/cleaning/performer-corrections'&&req.method()==='GET'){
    const cursor=url.searchParams.get('beforeRevision');
    historyReads.push(Object.fromEntries(url.searchParams));
    if(failHistory){failHistory=false;return route.fulfill({status:503,contentType:'application/json',body:'{"error":{"code":"TEMPORARY"}}'});}
    return send({hasMore:!cursor,nextBeforeRevision:cursor?null:2,items:[{revision:cursor?1:2,correctionId:id(cursor?31:32),previousMaidProfileId:id(9),maidProfileId:id(2),sourceWeekStart:'2026-11-23',settlementWeekStart:'2026-11-30',lastPostedWeekStart:'2026-12-07',previousDelta:0,newDelta:0,postedPreviousDelta:-8000,postedNewDelta:8000,reason:cursor?'이전 교대':'검수 전 교대',recordedAt:new Date().toISOString()}]});
  }
  if(path==='/v1/cleaning/performer-corrections'){
    if(conflictCorrection){conflictCorrection=false;return route.fulfill({status:409,json:{error:{code:'PERFORMER_CORRECTION_STALE'}}});}
    const key=req.headers()['idempotency-key'];assert(key);
    if(!correctionReceipts.has(key))correctionReceipts.set(key,{correctionId:id(11),assignmentId:assignment.assignmentId,submissionId:id(8),maidProfileId:id(2)});
    if(loseCorrection){loseCorrection=false;return route.abort('failed');}
    return send(correctionReceipts.get(key));
  }
  if(path==='/v1/assignments')return send({assignments:[]});
  if(path==='/v1/assignments/commit-impact')return send({impact:{serviceDate:today,committableDrafts:[],blockedDrafts:[],remainingUnassignedTargets:[]}});
  if(path==='/v1/work-history')return send({items:[],summary:{},weekEnd:today,nextCursor:null});
  if(path==='/v1/availability/change-requests')return send({requests:[]});
  if(path==='/v1/availability')return send({availability:[]});
  if(path==='/v1/rooms')return send({rooms:[]});
  if(path==='/v1/reservations')return send({reservations:[]});
  if(path==='/v1/room-types')return send({roomTypes:[]});
  if(path==='/v1/accounts')return send({accounts:people});
  if(path==='/v1/inspections')return send({submissions:[],nextCursor:null});
  if(path==='/v1/assignment-change-requests')return send({requests:[],nextCursor:null});
  if(path==='/v1/notifications/unread-count')return send({unreadCount:0});
  if(path==='/v1/cleaning-history/'+id(8))return send({submission:{id:id(8),status:historyStatus,photos:[],reviewContext:{roomNumber:'101'}}});
  if(path==='/v1/rooms/candles')return send({items:[]});
  if(path.endsWith('/supplemental-room-issues'))return send({reports:[]});
  unhandled.push(path);return route.fulfill({status:404,body:'{}'});
});
const setup=async(role,enabled)=>{await page.goto(origin+'/index.html');await page.evaluate(([r,e])=>qa.init(r,e),[role,enabled]);};
try{
  await setup('admin',false);
  const rollover=await page.evaluate(()=>qa.rollover());
  assert(rollover.before&&rollover.before===rollover.after&&rollover.order===3&&rollover.original===rollover.plan&&rollover.status==='notified');
  await page.getByRole('button',{name:'급여 추가',exact:true}).click();
  assert(await page.getByRole('button',{name:'추가 급여 저장'}).isDisabled());

  await setup('admin',false);await page.evaluate(()=>qa.history());
  await page.getByText('담당자 관리',{exact:true}).click();await page.getByRole('button',{name:'담당자·주급 정정'}).click();assert(await page.getByRole('button',{name:'주급 변동 확인'}).isDisabled());assert.equal(writes.length,0);
  await setup('admin',true);await page.getByRole('button',{name:'급여 추가',exact:true}).click();
  await page.getByLabel('메이드',{exact:true}).selectOption(id(2));await page.getByLabel('지급 사유').fill('대청소 지원');
  await page.getByLabel('추가 금액 (원)').fill('0');await page.getByRole('button',{name:'추가 급여 저장'}).click();assert.equal(writes.length,0);
  loseAddition=true;await page.getByLabel('추가 금액 (원)').fill('8000');await page.getByRole('button',{name:'추가 급여 저장'}).click();
  await page.waitForFunction(()=>!document.getElementById('payroll-addition-form'));
  await page.getByRole('button',{name:'처리 결과 확인'}).click();
  await page.getByRole('button',{name:'처리 결과 확인'}).waitFor({state:'hidden'});
  const additions=writes.filter(row=>row.path==='/v1/payroll/manual-additions');
  assert.equal(additions.length,2);assert.equal(additions[0].key,additions[1].key);assert.deepEqual(additions[0].body,additions[1].body);
  assert.equal(writes[0].body.amount,8000);assert.equal(writes[0].body.maidProfileId,id(2));assert(writes[0].key);
  const adjustment=await page.evaluate(()=>qa.adjustment());
  assert.match(adjustment,/추가 급여.*8,000.*대청소 지원.*대상 주 2026-11-23.*정산 가능 주 2026-11-30.*미지급/s);
  assert.match(adjustment,/담당 변경으로 추가.*지급 주 2026-11-30/s);
  assert.match(await page.evaluate(()=>qa.totals()),/지급 대상.*19,000.*확정 청소비.*11,000.*예상 청소비.*16,000/s);
  await setup('admin',false);await page.evaluate(()=>qa.manage());await page.getByLabel('새 담당',{exact:true}).selectOption(id(2));
  assert.equal(await page.locator('#cleaning-lifecycle-maid option').count(),2);
  await page.getByRole('button',{name:'담당 변경',exact:true}).click();await page.waitForFunction(()=>!document.getElementById('cleaning-handover-form'));
  const handover=writes.find(w=>w.path.endsWith('/lifecycle'));assert.equal(handover.body.action,'interrupt_handover');assert.equal(handover.body.payload.maidProfileId,id(2));assert.equal(handover.body.payload.deactivateOld,false);assert(handover.key);
  await setup('admin',true);await page.evaluate(()=>qa.history());await page.getByText('담당자 관리',{exact:true}).click();await page.getByRole('button',{name:'담당자·주급 정정'}).click();
  await page.getByLabel('실제 담당자').selectOption(id(2));await page.getByLabel('변경 사유').fill('교대 확인');await page.getByRole('button',{name:'주급 변동 확인'}).click();
  await page.getByText(/이전 담당.*20,000/).waitFor();
  await page.evaluate(()=>qa.expire());const beforeExpiry=writes.length;
  await page.getByRole('button',{name:'변경 확정'}).click();await page.getByLabel('변경 사유').waitFor();
  assert.equal(writes.length,beforeExpiry);assert.equal(await page.getByLabel('변경 사유').inputValue(),'교대 확인');
  await page.getByRole('button',{name:'주급 변동 확인'}).click();await page.getByRole('button',{name:'변경 확정'}).click();await page.waitForFunction(()=>!document.getElementById('performer-correction-review'));
  assert.deepEqual(writes.at(-1).body,{previewToken:'qa-impact'});assert(writes.at(-1).key);
  await setup('admin',true);await page.evaluate(()=>qa.manage());
  await page.getByLabel('실제 담당자').selectOption(id(2));await page.getByLabel('변경 사유').fill('진행 중 담당 교대');
  assert.equal(await page.getByLabel('변경 사유').getAttribute('maxlength'),'200');
  await page.getByRole('button',{name:'주급 변동 확인'}).click();await page.getByText(/이전 담당.*20,000/).waitFor();
  assert.equal(writes.at(-1).body.assignmentId,assignment.assignmentId);
  for(const width of [360,390,768,1440]){
    await page.setViewportSize({width,height:900});
    assert(await page.getByRole('button',{name:'변경 확정'}).isVisible());
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
    if(width===390)await page.screenshot({path:'WIREFRAME/QA/screenshots/performer-correction-v1017-390.png'});
  }
  for(const stage of ['in_progress','submitted','approved','paid']){
    await setup('admin',true);correctionStage=stage;historyStatus=stage==='paid'?'approved':stage;
    if(stage==='in_progress')await page.evaluate(()=>qa.manage());
    else {await page.evaluate(status=>qa.history(status),historyStatus);await page.getByText('담당자 관리',{exact:true}).click();await page.getByRole('button',{name:'담당자·주급 정정'}).click();}
    await page.getByLabel('실제 담당자').selectOption(id(2));await page.getByLabel('변경 사유').fill(stage+' 교대');
    await page.getByRole('button',{name:'주급 변동 확인'}).click();
    await page.getByText(new RegExp('이전 담당.*'+(['in_progress','submitted'].includes(stage)?'0원':'20,000'))).waitFor();
    if(stage==='paid')assert.match(await page.locator('#performer-correction-review').innerText(),/청소 귀속 주차 2026-11-23.*정산 반영 주차 2026-12-07/);
    conflictCorrection=true;await page.getByRole('button',{name:'변경 확정'}).click();
    await page.getByLabel('변경 사유').waitFor();assert.equal(await page.getByLabel('변경 사유').inputValue(),stage+' 교대');
    assert.equal(await page.getByLabel('실제 담당자').inputValue(),id(2));
    await page.getByRole('button',{name:'주급 변동 확인'}).click();
    const start=writes.length,receiptsBefore=correctionReceipts.size;
    loseCorrection=true;await page.getByRole('button',{name:'변경 확정'}).click();
    await page.getByRole('button',{name:'처리 결과 확인'}).click();await page.getByRole('button',{name:'처리 결과 확인'}).waitFor({state:'hidden'});
    const confirms=writes.slice(start).filter(row=>row.path==='/v1/cleaning/performer-corrections');
    assert.equal(confirms.length,2);assert.equal(confirms[0].key,confirms[1].key);assert.deepEqual(confirms[0].body,confirms[1].body);
    assert.equal(correctionReceipts.size,receiptsBefore+1,'synthetic server sees one correction for an identical retry');
    assert(!writes.slice(start).some(row=>row.path.includes('/payroll/')),'frontend never changes the original payout during correction');
  }
  await setup('maid',true);await page.evaluate(()=>qa.history());
  assert.equal(await page.getByRole('button',{name:'담당자·주급 정정'}).count(),0);
  failHistory=true;await page.getByRole('button',{name:'담당 변경 이력'}).click();
  await page.getByRole('button',{name:'다시 불러오기',exact:true}).click();await page.getByText(/검수 전 교대/).waitFor();
  await page.getByRole('button',{name:'더 보기',exact:true}).click();await page.getByText(/이전 교대/).waitFor();
  assert.equal(historyReads.at(-1).beforeRevision,'2');assert.equal(historyReads.at(-1).submissionId,id(8));
  assert.equal(await page.getByRole('button',{name:'더 보기',exact:true}).count(),0);
  assert.equal(await page.getByText(/실제 반영 · 이전 담당.*8,000/).count(),2);
  await setup('maid',true);assert.equal(await page.getByRole('button',{name:'급여 추가',exact:true}).count(),0);
  for(const width of [360,390,768,1440]){await page.setViewportSize({width,height:900});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);}
  assert.deepEqual(errors,[]);assert.deepEqual(unhandled,[]);
  console.log('PASS: notified rollover, in-progress/submitted/approved/paid correction previews, expiry/conflict recovery, same-key lost-response retries, extra pay, history pagination, disabled flags, role scope. Synthetic records only; database ledger immutability not verified.');
}finally{await browser.close();}
