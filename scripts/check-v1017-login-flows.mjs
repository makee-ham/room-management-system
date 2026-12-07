#!/usr/bin/env node
// Login form + three isolated Chromium contexts. Every API/auth/realtime/push
// response is synthetic; this does not verify the production database or phones.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');
const origin='http://127.0.0.1:4177',project='https://aodikrxcczbogjpsjwjt.supabase.co',api=project+'/functions/v1/api';
const id=n=>'86000000-0000-4000-8000-'+String(n).padStart(12,'0');
const week='2026-11-30',available='2026-12-07';
const users=[{profileId:id(1),role:'admin',displayName:'합성 관리자'},{profileId:id(2),role:'maid',displayName:'합성 메이드 A'},{profileId:id(3),role:'maid',displayName:'합성 메이드 B'}].map(u=>({...u,id:u.profileId,authUserId:u.profileId,status:'active',mustChangePassword:false}));
const tokens=users.map((u,n)=>'eyJhbGciOiJub25lIn0.'+Buffer.from(JSON.stringify({session_id:id(n+10)})).toString('base64url')+'.synthetic');
const source=await readFile('WIREFRAME/index.html','utf8'),spec=JSON.parse(await readFile('contracts/backend-openapi.json','utf8'));
const submission={id:id(20),attemptId:id(21),assignmentId:id(22),maidProfileId:id(2),status:'submitted',current:true,candleCount:0,photos:[{photoId:id(70),slotKey:'cleaning-proof',mediaAvailability:'available',photoVersion:1}],submittedAt:week+'T06:00:00Z',reviewContext:{roomNumber:'901',maidProfileId:id(2),maidDisplayName:'합성 메이드 A',cleaningKind:'checkout',serviceDate:week}};
const rows=[[],[],[]],notices=[[],[],[]],adjustments=[[],[],[]],reads=[[],[],[]],writes=[],unexpected=[],errors=[];
const cycles=[null,...users.slice(1).map(u=>({cycleId:id(u.role==='maid'?Number(u.profileId.slice(-1))+30:30),maidProfileId:u.profileId,weekStart:week,status:'paid',version:1,itemCount:0,totalAmount:0,payableAmount:0,adjustmentAmount:0,adjustmentCount:0,carryInAmount:0,carryOutAmount:0,lateEarningAmount:0,lockedAmount:0,paidAt:'2026-12-07T00:00:00Z',performerAccrualAmount:0,performerExpectedAmount:0}))];
let failPayroll=0,loseAddition=false,additionCount=0,noticeSeq=100,newAttempt=null,photoBytes;
const ownSlot={slotId:id(65),slotKey:'cleaning-proof',maxPhotos:20,required:true,collectionRevision:0,photos:[],photoCount:0,uploadStatus:'missing'};
const ownPhotos=()=>({attemptId:id(64),assignmentId:id(63),assignmentRevision:1,slots:[ownSlot]});
const receipts=new Map(),pages=[];
const hook=`
LIVE_RUNTIME.mode='live';LIVE_RUNTIME.status='ready';
LIVE_RUNTIME.config=normalizeRuntimeConfig({apiBaseUrl:'${api}',supabaseUrl:'${project}',supabasePublishableKey:'sb_publishable_synthetic_not_real_1234567890',sessionPersistence:'local',featureFlags:{optionalCleaningWorkflow:true,manualPayrollAdditions:true,cleaningPerformerCorrections:true}});
loadLiveRoleData=async()=>{
  state.liveView=state.role==='admin'?'maids':'pay';state.adminMaidTab='pay';
  Object.assign(state.remote.accounts,{status:'ready',items:${JSON.stringify(users)},lastSuccessAt:new Date().toISOString()});
  Object.assign(cleaningState(),{status:'ready'});
  await loadLivePayroll({weekStart:'${week}'});render();
};
window.qa={
  actor:()=>state.remote.auth.user?.profileId,
  detail:()=>openLivePayrollDetail(state.remote.auth.user.profileId),
  adminDetail:()=>openLivePayrollDetail('${id(2)}'),
  inspection:()=>{state.cleaningTab='inspection';state.liveView=state.role==='admin'?'cleaning':'done';return openLiveInspection('${id(20)}',document.activeElement,{readOnly:state.role==='maid'});},
  pay:async()=>{cleaningState().inspectionDetail=null;state.liveView=state.role==='admin'?'maids':'pay';state.adminMaidTab='pay';await loadLivePayroll({weekStart:'${week}'});render();},
  work:async()=>{cleaningState().inspectionDetail=null;state.liveView='my';await loadLiveMaidCleaning();render();},
  snapshot:()=>({pay:state.remote.payroll.items.map(c=>c.payableAmount),detail:state.remote.payroll.detail?.entries?.adjustments,unread:state.remote.notificationBadge.unreadCount,dirty:assignmentUpdates?.payrollDirty,error:state.remote.payroll.error?.code,status:state.remote.payroll.status,view:state.liveView,running:assignmentUpdates?.running}),
  reconnect:()=>resumeAssignmentUpdates(),
  hidden(value){Object.defineProperty(document,'hidden',{configurable:true,value});document.dispatchEvent(new Event('visibilitychange'));},
};
void registerPwaSupport();void restoreLiveSession();`;
const html=source.replace('<body>','<body><div style="position:fixed;right:0;top:0;z-index:99999;background:white;font-size:11px;pointer-events:none">합성 로그인 QA</div>').replace('\n      void bootApplication();',()=>hook);
const browser=await chromium.launch({headless:true});
function addNotice(n,title,kind='payrollProfile'){
 const notificationId=id(++noticeSeq);notices[n].push({id:notificationId,title,body:'합성 시나리오 변경',category:kind==='payrollProfile'?'payroll_changed':'assignment_changed',occurredAt:new Date().toISOString(),readAt:null,requiresAction:false,deepLink:{kind,entityId:users[n].profileId,weekStart:week}});return notificationId;
}
async function signal(p,notificationId,changed=['notifications']){
 await p.evaluate(([eventId,notificationId,changed])=>{const socket=window.__sockets.at(-1);socket.onmessage?.({data:JSON.stringify({topic:socket.topic,event:'broadcast',payload:{event:'changed',payload:{version:1,eventId,notificationId,changed}}})});},[id(++noticeSeq),notificationId,changed]);
}
async function pageFor(n){
 const context=await browser.newContext({viewport:{width:390,height:900},serviceWorkers:'block'}),page=await context.newPage();pages.push(page);page.setDefaultTimeout(8000);
 if(!photoBytes)photoBytes=Buffer.from(await page.evaluate(()=>{const c=document.createElement('canvas');c.width=320;c.height=240;const x=c.getContext('2d');x.fillStyle='#dce7ee';x.fillRect(0,0,320,240);x.fillStyle='#000';x.fillText('ORIGINAL SYNTHETIC PHOTO',10,80);return c.toDataURL('image/jpeg').split(',')[1];}),'base64');
 page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(['warning','error'].includes(m.type())&&!m.text().startsWith('Failed to load resource:'))errors.push(m.text());});
 await context.addInitScript(()=>{
  window.__sockets=[];
  window.WebSocket=class {constructor(){window.__sockets.push(this);setTimeout(()=>this.onopen?.(),0);}send(raw){const m=JSON.parse(raw);if(m.event==='phx_join'){this.topic=m.topic;setTimeout(()=>this.onmessage?.({data:JSON.stringify({topic:m.topic,event:'phx_reply',ref:m.ref,payload:{status:'ok'}})}),0);}}close(){}};
  navigator.serviceWorker.register=async()=>({addEventListener(){},waiting:null});
  Object.defineProperty(Notification,'permission',{get:()=>'denied'});
 });
 await context.route('**/*',async route=>{
  const req=route.request(),url=new URL(req.url()),method=req.method();
  if(url.origin===origin)return route.fulfill({contentType:url.pathname==='/index.html'?'text/html':'text/plain',body:url.pathname==='/index.html'?html:''});
  assert.equal(url.origin,project,'no external requests');
  const path=url.pathname.replace('/functions/v1/api',''),body=method==='POST'&&req.headers()['content-type']?.includes('application/json')?req.postDataJSON():null;
  const send=(data,status=200)=>route.fulfill({status,json:data});
  const err=(code,status)=>send({error:{code,message:'synthetic response'}},status);
  if(path==='/v1/auth/login'){assert.equal(body.loginId,['qaadmin','qamaida','qamaidb'][n]);assert.equal(body.password,'123456');return send({accessToken:tokens[n],refreshToken:'synthetic-refresh-'+n,expiresIn:3600,user:users[n]});}
  if(path==='/openapi.json')return send(spec);
  assert.equal(req.headers().authorization,'Bearer '+tokens[n],'isolated authenticated session');
  reads[n].push(path);
  if(path==='/v1/auth/me')return send({user:users[n]});
  if(method==='POST')writes.push({n,path,body,key:req.headers()['idempotency-key']});
  if(path==='/v1/payroll'){
   if(failPayroll===n+1){failPayroll=0;return err('TEMPORARY',503);}
   return send({payroll:n===0?cycles.slice(1):[cycles[n]],nextCursor:null});
  }
  if(path==='/v1/payroll/remittance-markers')return send({weekStart:week,markers:url.searchParams.get('maidProfileIds').split(',').map(maidProfileId=>({maidProfileId,weekStart:week,version:1,marked:true,basisFingerprint:'a'.repeat(64),canSet:false,canClear:true,canReconfirm:false,needsReconfirmation:false}))});
  if(path==='/v1/payroll/entries'){
   const owner=users.findIndex(u=>u.profileId===url.searchParams.get('maidProfileId'));assert(n===0||owner===n);
   return send({entries:url.searchParams.get('kind')==='adjustments'?adjustments[owner]:[],nextCursor:null});
  }
  if(path==='/v1/payroll/work-details'){
   const owner=users.findIndex(u=>u.profileId===url.searchParams.get('maidProfileId'));assert(n===0||owner===n);
   return send({maidProfileId:users[owner].profileId,weekStart:week,kind:url.searchParams.get('kind'),summary:cycles[owner],entries:[],nextCursor:null});
  }
  if(path==='/v1/payroll/manual-additions'){
   assert.equal(n,0);const key=req.headers()['idempotency-key'];assert(key);
   if(!receipts.has(key)){
    assert.deepEqual(body,{maidProfileId:id(2),weekStart:week,amount:8000,reason:'대청소 추가 지원'});
    const addition={id:id(50),...body,availableWeekStart:available,paidWeekStart:null,reasonCode:'MANUAL_PAYROLL_ADDITION'};
    adjustments[1].push(addition);cycles[1].adjustmentCount=1;receipts.set(key,{addition});additionCount++;
   }
   if(loseAddition){loseAddition=false;return route.abort('failed');}
   return send(receipts.get(key),201);
  }
  if(path==='/v1/notifications/unread-count')return send({unreadCount:notices[n].filter(x=>!x.readAt).length});
  if(path==='/v1/notifications')return send({notifications:notices[n],nextCursor:null});
  if(path==='/v1/assignments')return send({assignments:rows[n]});
  if(path==='/v1/attempts/current/batch')return send({items:rows[n].filter(r=>body.assignmentIds.includes(r.assignmentId)).map(r=>({assignmentId:r.assignmentId,assignmentRevision:r.revision,attempt:r.assignmentId===id(63)?newAttempt:null}))});
  if(path==='/v1/attempts/current')return send({attempt:n===2?newAttempt:null});
  if(path.endsWith('/fixed-memo'))return send({fixedMemo:{roomId:id(62),memo:'',version:1,updatedAt:new Date().toISOString()}});
  if(path==='/v1/photos/'+id(70)+'/content'){assert(n!==2);return route.fulfill({contentType:'image/jpeg',body:photoBytes});}
  if(path==='/v1/photos/'+id(66)+'/content')return route.fulfill({contentType:'image/jpeg',body:photoBytes});
  if(path.startsWith('/v1/attempts/'+id(64)+'/')){
    assert.equal(n,2,'only the successor uses the new attempt');
    if(path.endsWith('/photo-slots'))return send(ownPhotos());
    if(path.endsWith('/submissions'))return send({submissions:[]});
    if(path.endsWith('/start-with-lease')){newAttempt={...newAttempt,status:'in_progress',executionVersion:2,startedAt:new Date().toISOString()};return send({attempt:newAttempt});}
    if(path.endsWith('/upload')){
      assert.equal(url.searchParams.get('assignmentId'),id(63));assert.equal(url.searchParams.get('expectedCollectionRevision'),'0');
      const photoItemId=path.split('/').at(-2);Object.assign(ownSlot,{collectionRevision:1,photoCount:1,uploadStatus:'verified',photos:[{photoId:id(66),photoItemId,itemRevision:1,displayOrder:0,uploadStatus:'verified',mediaAvailability:'available'}]});
      return send({status:'accepted',photoId:id(66),photoItemId,collectionRevision:1,itemRevision:1,photoSlots:ownPhotos()});
    }
  }
  if(path==='/v1/inspections')return send({submissions:submission.status==='submitted'?[submission]:[],nextCursor:null});
  if(path==='/v1/assignment-change-requests')return send({requests:[],nextCursor:null});
  if(path==='/v1/work-history')return send({items:[],summary:{},weekEnd:'2026-12-06',nextCursor:null});
  if(path==='/v1/accounts')return send({accounts:users});
  if(path==='/v1/availability/candidates')return send({candidates:[]});
  if(path==='/v1/availability')return send({availability:[]});
  if(path==='/v1/availability/change-requests')return send({changeRequests:[]});
  if(path==='/v1/rooms/candles')return send({items:[]});
  if(path.endsWith('/supplemental-room-issues'))return send({reports:[]});
  if(path==='/v1/inspections/'+id(20)+'/reject'){
   assert.equal(n,0);assert(body.reasonText?.length<=500||body.reasonText===undefined);
   Object.assign(submission,{status:'rejected',inspectionDecision:'rejected',inspectionReasonCode:body.reasonCode,inspectionReasonText:body.reasonText??null});
   return send({inspection:{submissionId:submission.id,decision:'rejected',reasonCode:body.reasonCode,reasonText:body.reasonText??null}},201);
  }
  if(path==='/v1/inspections/'+id(20)||path==='/v1/cleaning-history/'+id(20)){
   if(n===2)return err('SUBMISSION_ACCESS_DENIED',403);
   return send({submission});
  }
  unexpected.push(method+' '+path);return err('QA_UNHANDLED',404);
 });
 await page.goto(origin+'/index.html');
 await page.getByLabel('로그인 아이디',{exact:true}).fill(['qaadmin','qamaida','qamaidb'][n]);
 await page.getByLabel('로그인 비밀번호',{exact:true}).fill('123456');
 await page.getByRole('button',{name:'로그인',exact:true}).click();
 await page.waitForFunction(actor=>qa.actor()===actor,users[n].profileId);
 await page.waitForFunction(()=>__sockets.at(-1)?.topic&&qa.snapshot().pay.length>0);
 return page;
}
try{
 const admin=await pageFor(0),a=await pageFor(1),b=await pageFor(2);
 // Actual login UI, followed by existing inspection actions and API reads.
 await admin.evaluate(()=>qa.inspection());await admin.locator('[data-action="cleaning-inspection-reject-review"]').click();
 const message='욕실 거울 물자국을 닦아 주세요.\n수건 <두 장>을 교체해 주세요.\nOPEN 원장 데모도 원문 유지';
 await admin.getByLabel('반려 유형',{exact:true}).selectOption('EVIDENCE_INCOMPLETE');await admin.getByLabel('반려 사유 (선택)',{exact:true}).fill(message);
 for(const width of [360,390,768,1440]){
  await admin.setViewportSize({width,height:900});assert(await admin.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  assert((await admin.locator('[data-action="cleaning-inspection-reject"]').boundingBox()).height>=44);
  await admin.keyboard.press('Tab');assert(await admin.evaluate(()=>!!document.activeElement.closest('[role="dialog"]')));
  if(width===390)await admin.screenshot({path:'WIREFRAME/QA/screenshots/v1017-reject-optional-390.png'});
 }
 await admin.locator('[data-action="cleaning-inspection-reject"]').click();await admin.waitForFunction(()=>!document.querySelector('#cleaning-inspection-reason'));
 assert.deepEqual(writes.find(w=>w.path.endsWith('/reject')).body,{reasonCode:'EVIDENCE_INCOMPLETE',reasonText:message});
 await a.evaluate(()=>qa.inspection());await a.locator('[data-live-photo-id="'+id(70)+'"] img').waitFor();assert.equal(await a.locator('.inspection-reason-copy').innerText(),'반려 사유 · '+message);
 await a.reload();await a.waitForFunction(()=>qa.actor());await a.evaluate(()=>qa.inspection());
 assert.equal(await a.locator('.inspection-reason-copy').innerText(),'반려 사유 · '+message);
 assert.equal(await a.locator('[data-action="cleaning-inspection-reject-review"]:enabled').count(),0);
 await a.screenshot({path:'WIREFRAME/QA/screenshots/v1017-maid-reason-refresh-390.png'});
 await b.evaluate(()=>qa.inspection());assert.equal(await b.locator('.inspection-reason-copy').count(),0);
 assert(reads[2].includes('/v1/cleaning-history/'+id(20)),'server denial was exercised');
 // A paid, zero-cleaning week accepts an independent unpaid addition; its
 // available week differs. The paid cycle remains locked and is not recomputed.
 await Promise.all(pages.map(p=>p.evaluate(()=>qa.pay())));await a.evaluate(()=>qa.detail());
 await admin.getByRole('button',{name:'급여 추가',exact:true}).click();
 await admin.getByLabel('메이드',{exact:true}).selectOption(id(2));await admin.getByLabel('추가 금액 (원)').fill('8000');await admin.getByLabel('지급 사유').fill('대청소 추가 지원');
 loseAddition=true;await admin.getByRole('button',{name:'추가 급여 저장'}).click();await admin.getByRole('button',{name:'같은 요청 결과 확인'}).click();await admin.getByRole('button',{name:'같은 요청 결과 확인'}).waitFor({state:'hidden'});
 const adds=writes.filter(w=>w.path==='/v1/payroll/manual-additions');assert.equal(adds.length,2);assert.equal(adds[0].key,adds[1].key);assert.deepEqual(adds[0].body,adds[1].body);assert.equal(additionCount,1);
 // Push-only signal: no socket broadcast, no refresh button.
 addNotice(1,'추가 급여 명세 변경');await a.evaluate(()=>navigator.serviceWorker.dispatchEvent(new MessageEvent('message',{data:{type:'PUSH_RECEIVED'}})));
 await a.getByText('대청소 추가 지원',{exact:true}).waitFor();assert.match(await a.locator('#main-content').innerText(),/대상 주차 2026-11-30.*정산 가능 주차 2026-12-07.*미지급/);
 assert.equal((await a.evaluate(()=>qa.snapshot())).unread,1);assert.equal(cycles[1].lockedAmount,0);assert.equal(cycles[1].status,'paid');
 await admin.evaluate(()=>qa.adminDetail());await admin.getByText('대청소 추가 지원',{exact:true}).waitFor();
 for(const width of [360,390,768,1440]){await a.setViewportSize({width,height:900});assert(await a.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));if(width===390)await a.screenshot({path:'WIREFRAME/QA/screenshots/v1017-unpaid-addition-390.png'});}
 // Post-submission correction notifications refresh both visible pay views.
 await Promise.all([a,b].map(p=>p.evaluate(()=>qa.pay())));
 cycles[1].payableAmount=-16000;cycles[2].payableAmount=16000;
 const an=addNotice(1,'주급 명세 변경'),bn=addNotice(2,'주급 명세 변경');
 await Promise.all([signal(a,an),signal(b,bn)]);
 await a.waitForFunction(()=>qa.snapshot().pay[0]===-16000);await b.waitForFunction(()=>qa.snapshot().pay[0]===16000);
 // Poll/reconnect repairs a missed signal; failed reads remain dirty for retry.
 cycles[2].payableAmount=24000;failPayroll=3;await signal(b,addNotice(2,'추가 변경'));
 await b.waitForFunction(()=>qa.snapshot().error==='TEMPORARY');await b.evaluate(()=>qa.reconnect());await b.waitForFunction(()=>qa.snapshot().pay[0]===24000);
 await b.evaluate(()=>qa.hidden(true));cycles[2].payableAmount=25000;await b.evaluate(()=>navigator.serviceWorker.dispatchEvent(new MessageEvent('message',{data:{type:'PUSH_RECEIVED'}})));
 await b.evaluate(()=>qa.hidden(false));await b.waitForFunction(()=>qa.snapshot().pay[0]===25000);
 // Notified handover A -> B: lists and unread badges without manual refresh.
 const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul'}).format(new Date());
 const task={assignmentId:id(60),cleaningTargetId:id(61),roomId:id(62),roomNumber:'902',maidProfileId:id(2),maidDisplayName:'합성 메이드 A',serviceDate:today,planningDate:today,revision:1,isCurrent:true,notifiedAt:today+'T00:00:00Z',availableFrom:today+'T00:00:00Z'};
 rows[1]=[task];await Promise.all([a,b].map(p=>p.evaluate(()=>qa.work())));await a.locator('[data-maid-room-task]').waitFor();
 const originalRecord=structuredClone(submission);
 newAttempt={attemptId:id(64),assignmentId:id(63),assignmentRevision:1,maidProfileId:id(3),executionVersion:1,status:'scheduled',startedAt:null,fieldCompletedAt:null};
 rows[1]=[];rows[2]=[{...task,assignmentId:id(63),maidProfileId:id(3),maidDisplayName:'합성 메이드 B'}];
 await Promise.all([signal(a,addNotice(1,'기존 배정 변경','cleaningTarget'),['assignments','notifications']),signal(b,addNotice(2,'새 청소 배정','cleaningTarget'),['assignments','notifications'])]);
 await a.locator('[data-maid-room-task]').waitFor({state:'hidden'});await b.locator('[data-maid-room-task]').waitFor();
 assert.equal((await a.evaluate(()=>qa.snapshot())).unread,3);assert.equal((await b.evaluate(()=>qa.snapshot())).unread,3);
 await b.locator('[data-action="cleaning-maid-room-toggle"]').click();
 await b.locator('[data-action="cleaning-start"]').click();
 await b.waitForFunction(()=>document.querySelector('[data-upload-source="gallery"]:not(:disabled)'));
 photoBytes=Buffer.from(await b.evaluate(()=>{const canvas=document.createElement('canvas');canvas.width=320;canvas.height=240;const c=canvas.getContext('2d');c.fillStyle='#cce6ee';c.fillRect(0,0,320,240);c.fillStyle='#000';c.fillText('SYNTHETIC EVIDENCE',20,80);return canvas.toDataURL('image/jpeg').split(',')[1];}),'base64');
 await b.locator('[data-slot="'+id(65)+'"][data-upload-source="gallery"]').setInputFiles({name:'synthetic-successor.jpg',mimeType:'image/jpeg',buffer:photoBytes});
 await b.locator('[data-live-photo-id="'+id(66)+'"]').waitFor();
 assert.equal(ownSlot.photoCount,1);assert.deepEqual(submission,originalRecord,'original submission and inspection remain unchanged');
 const uploads=writes.filter(w=>w.path.endsWith('/upload'));assert.equal(uploads.length,1);assert.equal(uploads[0].n,2);assert(uploads[0].path.includes('/attempts/'+id(64)+'/'));
 assert(!writes.some(w=>w.path.includes('/attempts/'+id(21)+'/')),'no old-attempt writes after handover');
 assert.deepEqual(unexpected,[]);assert.deepEqual(errors,[]);
 console.log('PASS synthetic login admin/A/B: multiline rejection and refreshed original, other-maid 403, zero-work paid-week unpaid addition + same-key retry, automatic payroll/list/badge refresh via realtime/push/reconnect, failed read recovery, hidden/resume, successor-only photo upload and preserved original, four widths/keyboard. NOT production/physical-device QA.');
}catch(error){console.error({unexpected,errors,reads:reads.map(x=>x.slice(-12)),snapshot:await Promise.all(pages.map(p=>p.evaluate(()=>qa.snapshot()))),screen:pages.at(-1)?await pages.at(-1).locator('#main-content').innerText():''});throw error;}finally{await browser.close();}
