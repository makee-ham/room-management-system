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
  history(){state.liveView='cleaning';cleaningState().inspectionDetail={readOnly:true,status:'ready',photos:[],submission:{id:'${id(8)}',status:'approved',candleCount:0,reviewContext:{roomNumber:'101',maidDisplayName:'테스트 메이드 1'}}};render();},
  adjustment(){return renderLivePayrollDetail({cycle:{maidProfileId:'${id(2)}',weekStart:state.remote.payroll.weekStart},entries:{adjustments:[{amount:8000,reasonCode:'MANUAL_PAYROLL_ADDITION',reason:'대청소 지원',availableWeekStart:state.remote.payroll.weekStart}]}});},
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
const writes=[],errors=[],unhandled=[];
page.on('pageerror',e=>errors.push(e.message));
await page.route('**/*',async route=>{
  const req=route.request(),url=new URL(req.url());
  const send=data=>route.fulfill({contentType:'application/json',body:JSON.stringify(data)});
  if(url.origin===origin){if(url.pathname==='/index.html')return route.fulfill({contentType:'text/html',body:source.replace('\n      void bootApplication();',()=>boot)});return route.continue();}
  assert(req.url().startsWith(api+'/'));const path=url.pathname.replace('/functions/v1/api','');
  if(req.method()==='POST')writes.push({path,body:req.postDataJSON(),key:req.headers()['idempotency-key']});
  if(path==='/v1/payroll/manual-additions')return send({addition:{...req.postDataJSON(),id:id(10)}});
  if(path==='/v1/payroll')return send({payroll:[],nextCursor:null});
  if(path==='/v1/attempts/lifecycle-impact')return send(impact);
  if(path==='/v1/availability/candidates')return send({candidates:people.map(row=>({...row,maidProfileId:row.id,workDate:today}))});
  if(path==='/v1/attempts/'+id(6)+'/lifecycle')return send({attempt:{...impact.attempt,status:'interrupted'}});
  if(path==='/v1/cleaning/performer-corrections/preview')return send({previewToken:'qa-impact',previousMaidProfileId:id(1),maidProfileId:id(2),previousDelta:-20000,newDelta:20000,settlementWeekStart:'2026-11-30'});
  if(path==='/v1/cleaning/performer-corrections')return send({correctionId:id(11),maidProfileId:id(2)});
  if(path==='/v1/assignments')return send({assignments:[]});
  if(path==='/v1/assignments/commit-impact')return send({impact:{serviceDate:today,committableDrafts:[],blockedDrafts:[],remainingUnassignedTargets:[]}});
  if(path==='/v1/availability')return send({availability:[]});
  if(path==='/v1/accounts')return send({accounts:people});
  if(path==='/v1/inspections')return send({submissions:[],nextCursor:null});
  if(path==='/v1/assignment-change-requests')return send({requests:[],nextCursor:null});
  if(path==='/v1/notifications/unread-count')return send({unreadCount:0});
  if(path==='/v1/cleaning-history/'+id(8))return send({submission:{id:id(8),status:'approved',photos:[],reviewContext:{roomNumber:'101'}}});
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
  await page.screenshot({path:'WIREFRAME/QA/screenshots/manual-extra-pay-390.png'});
  await setup('admin',false);await page.evaluate(()=>qa.history());
  await page.getByRole('button',{name:'담당자·주급 정정'}).click();assert(await page.getByRole('button',{name:'주급 변동 확인'}).isDisabled());assert.equal(writes.length,0);
  await setup('admin',true);await page.getByRole('button',{name:'급여 추가',exact:true}).click();
  await page.getByLabel('메이드',{exact:true}).selectOption(id(2));await page.getByLabel('지급 사유').fill('대청소 지원');
  await page.getByLabel('추가 금액 (원)').fill('0');await page.getByRole('button',{name:'추가 급여 저장'}).click();assert.equal(writes.length,0);
  await page.getByLabel('추가 금액 (원)').fill('8000');await page.getByRole('button',{name:'추가 급여 저장'}).click();
  await page.waitForFunction(()=>!document.getElementById('payroll-addition-form'));
  assert.equal(writes.length,1);assert.equal(writes[0].body.amount,8000);assert.equal(writes[0].body.maidProfileId,id(2));assert(writes[0].key);
  assert.match(await page.evaluate(()=>qa.adjustment()),/추가 급여.*8,000.*대청소 지원/s);
  await setup('admin',true);await page.evaluate(()=>qa.manage());await page.getByLabel('새 담당',{exact:true}).selectOption(id(2));
  assert.equal(await page.locator('#cleaning-lifecycle-maid option').count(),2);
  await page.getByRole('button',{name:'담당 변경',exact:true}).click();await page.waitForFunction(()=>!document.getElementById('cleaning-handover-form'));
  const handover=writes.find(w=>w.path.endsWith('/lifecycle'));assert.equal(handover.body.action,'interrupt_handover');assert.equal(handover.body.payload.maidProfileId,id(2));assert.equal(handover.body.payload.deactivateOld,false);assert(handover.key);
  await setup('admin',true);await page.evaluate(()=>qa.history());await page.getByRole('button',{name:'담당자·주급 정정'}).click();
  await page.getByLabel('실제 담당자').selectOption(id(2));await page.getByLabel('변경 사유').fill('교대 확인');await page.getByRole('button',{name:'주급 변동 확인'}).click();
  await page.getByText(/이전 담당.*20,000/).waitFor();await page.getByRole('button',{name:'변경 확정'}).click();await page.waitForFunction(()=>!document.getElementById('performer-correction-review'));
  assert.deepEqual(writes.at(-1).body,{previewToken:'qa-impact'});assert(writes.at(-1).key);
  await setup('maid',true);assert.equal(await page.getByRole('button',{name:'급여 추가',exact:true}).count(),0);
  for(const width of [360,390,768,1440]){await page.setViewportSize({width,height:900});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);}
  assert.deepEqual(errors,[]);assert.deepEqual(unhandled,[]);
  console.log('PASS: notified rollover, admin handover, approved correction preview/commit, extra pay validation and entry, disabled contracts, role scope. Synthetic records only.');
}finally{await browser.close();}
