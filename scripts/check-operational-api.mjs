#!/usr/bin/env node
// Browser regression for payroll, complaint, room status, and Web Push API adapters.
// Every production API write is intercepted by local fixtures.
import assert from 'node:assert/strict';
import { mkdir, readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';

const require=createRequire(import.meta.url),{chromium}=require('playwright');
const origin=process.env.RMS_QA_ORIGIN||'http://127.0.0.1:4176';
const api='https://aodikrxcczbogjpsjwjt.supabase.co/functions/v1/api';
const ids={
  admin:'10000000-0000-4000-8000-000000000001',maid:'10000000-0000-4000-8000-000000000002',maid2:'10000000-0000-4000-8000-000000000003',
  earning:'20000000-0000-4000-8000-000000000001',late:'20000000-0000-4000-8000-000000000002',adjustment:'20000000-0000-4000-8000-000000000003',
  cycle:'30000000-0000-4000-8000-000000000001',attempt:'30000000-0000-4000-8000-000000000002',complaint:'40000000-0000-4000-8000-000000000001',decision:'40000000-0000-4000-8000-000000000002',
  subscription:'50000000-0000-4000-8000-000000000001',room1:'60000000-0000-4000-8000-000000000001',room2:'60000000-0000-4000-8000-000000000002',room3:'60000000-0000-4000-8000-000000000003'
};
const date=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const monday=(()=>{const value=new Date(`${date}T00:00:00Z`),day=value.getUTCDay()||7;value.setUTCDate(value.getUTCDate()-day+1-7);return value.toISOString().slice(0,10);})();
const vapidPublicKey=Buffer.alloc(65,4).toString('base64url');
// Evaluate today's room projection at a fixed KST time, independently of the test runner's clock.
const evaluatedAt=date+'T14:00:00+09:00',recordedAt=date+'T09:00:00+09:00';
const baseRoom={serviceDate:date,projectionMode:'LIVE',evaluatedAt,serverTime:evaluatedAt,
  roomTypeCode:'standard',roomTypeName:'스탠다드',dataStatus:'verified',pinSyncStatus:'verified',
  allocationBlocked:false,cleaningRequired:false,candleCount:0,reasonCodes:[],blockingReasonCodes:[],readinessReasonCodes:[],
  detailConditionCodes:[],nextReservationId:null,nextCheckInAt:null,roomWorkflow:{incomplete:false,stages:[]}};
const rooms=[
  {...baseRoom,id:ids.room1,roomNumber:'211',elevatorZone:'A',stateVersion:2,occupied:false,allocationReady:true,
    reservationPhase:'upcoming',displayReservationId:'70000000-0000-4000-8000-000000000211',displayCheckInAt:date+'T16:00:00+09:00',
    nextReservationId:'70000000-0000-4000-8000-000000000211',nextCheckInAt:date+'T16:00:00+09:00',
    arrival:{status:'SCHEDULED',checkInReady:true,reasonCodes:[],actualCheckInAt:null,recordedAt}},
  {...baseRoom,id:ids.room2,roomNumber:'350',elevatorZone:'C',stateVersion:3,occupied:true,allocationReady:false,
    reservationPhase:'current',displayReservationId:'70000000-0000-4000-8000-000000000350',displayCheckInAt:date+'T13:00:00+09:00',
    arrival:{status:'CHECKIN_PENDING',checkInReady:false,reasonCodes:['CLEANING_REQUIRED'],actualCheckInAt:null,recordedAt}},
  {...baseRoom,id:ids.room3,roomNumber:'516',elevatorZone:'A',stateVersion:4,roomTypeCode:'oceanPremium',roomTypeName:'파셜 오션뷰',
    occupied:true,allocationReady:false,reservationPhase:'current',displayReservationId:'70000000-0000-4000-8000-000000000516',
    displayCheckInAt:date+'T11:00:00+09:00',
    arrival:{status:'CHECKED_IN',checkInReady:null,reasonCodes:null,actualCheckInAt:date+'T11:30:00+09:00',recordedAt}}
];
const source=await readFile(resolve('WIREFRAME/index.html'),'utf8');
const html=source.replace('<body>','<body><div style="position:fixed;top:0;right:0;z-index:99999;background:#fff;color:#18334c;font-size:10px;padding:2px 6px;pointer-events:none">합성 QA 데이터</div>').replace('\n      void bootApplication();',`window.__operationsQA={setup:async role=>{localStorage.clear();LIVE_RUNTIME.mode='live';LIVE_RUNTIME.status='ready';LIVE_RUNTIME.config=normalizeRuntimeConfig({apiBaseUrl:'${api}',supabaseUrl:'https://aodikrxcczbogjpsjwjt.supabase.co',supabasePublishableKey:'sb_publishable_abcdefghijklmnopqrstuvwxyz1234',sessionPersistence:'session',featureFlags:{optionalCleaningWorkflow:false}});state.remote=initialRemoteState();const profileId=role==='admin'?'${ids.admin}':'${ids.maid}';state.remote.auth={...state.remote.auth,status:'authenticated',user:{profileId,displayName:role==='admin'?'QA 관리자':'QA 메이드',role,mustChangePassword:false},session:{accessToken:'qa-token-never-log',refreshToken:'qa-refresh-never-log',expiresAt:Date.now()+3600000}};state.remote.accounts={...state.remote.accounts,status:'ready',items:[{id:'${ids.admin}',profileId:'${ids.admin}',displayName:'QA 관리자',role:'admin',status:'active'},{id:'${ids.maid}',profileId:'${ids.maid}',displayName:'QA 메이드',role:'maid',status:'active'},{id:'${ids.maid2}',profileId:'${ids.maid2}',displayName:'QA 대체 메이드',role:'maid',status:'active'}]};state.remote.rooms={...state.remote.rooms,status:'ready',items:${JSON.stringify(rooms)},lastSuccessAt:new Date().toISOString()};state.remote.roomProjection={...state.remote.roomProjection,date:'${date}',status:'ready',items:state.remote.rooms.items};state.remote.reservations={...state.remote.reservations,status:'ready',items:[]};state.remote.availability={...state.remote.availability,status:'ready',items:[],changeRequests:[]};state.role=role;state.liveView=role==='admin'?'maids':'pay';state.adminMaidTab='pay';syncAuthState(state);LIVE_RUNTIME.serviceWorkerRegistration={active:{},pushManager:{getSubscription:async()=>window.__qaPushSubscription||null,subscribe:async()=>window.__qaPushSubscription={options:{applicationServerKey:null},toJSON:()=>({endpoint:'https://push.example.test/opaque-capability',expirationTime:null,keys:{p256dh:'${Buffer.alloc(65,1).toString('base64url')}',auth:'${Buffer.alloc(16,2).toString('base64url')}'}}),unsubscribe:async()=>{window.__qaPushSubscription=null;return true;}}}};await Promise.all([loadLivePayroll({weekStart:'${monday}',quiet:true}),loadLiveComplaints({quiet:true})]);render();},view:(view,subview='')=>{state.remote.payroll.detail=null;state.remote.complaints.detail=null;state.remote.complaints.showList=false;state.liveView=view;if(view==='maids')state.adminMaidTab=subview||'pay';if(view==='more'&&subview==='complaints')state.remote.complaints.showList=true;syncLiveViewUrl(view);render();},manualPenaltyFlag:value=>{LIVE_RUNTIME.config.featureFlags.manualPenalties=value;},sourceState:({status='ready',empty=false,name='QA 메이드'}={})=>{Object.assign(state.remote.complaintSources,{status,date:'${monday}',weekStart:'${monday}',items:status==='ready'&&!empty?[{name,item:{earningId:'${ids.earning}',earnedOn:'${monday}',amount:20000}}]:[],error:status==='error'?new ApiRequestError('QA source unavailable',{status:503,code:'SERVICE_UNAVAILABLE'}):null});render();},push:()=>registerLivePushSubscription(),get:()=>({role:state.role,view:state.liveView,payroll:state.remote.payroll,complaints:state.remote.complaints,sources:state.remote.complaintSources,push:state.remote.push})};`);

let role='admin',bookVersion=0,pushVersion=1,complaint=null;
let manualPenaltyFailure=0;
let remittanceMarked=false,remittanceVersion=0;
let cycle={cycleId:ids.cycle,maidProfileId:ids.maid,weekStart:monday,status:'open',version:0,lockedAmount:null,paymentStartedAt:null,itemCount:1,totalAmount:20000,items:[{earningId:ids.earning,earnedOn:monday,amount:20000,alreadyClaimed:false}],itemsNextCursor:null,lateEarningCount:1,lateEarningAmount:5000,lateEarnings:[{earningId:ids.late,earnedOn:monday,amount:5000}],lateEarningsNextCursor:null,offsetSettled:false,adjustmentAmount:0,carryInAmount:0,carryOutAmount:0,payableAmount:20000,adjustmentCount:0,paymentAttemptId:null,paymentAttemptNumber:null,paidAt:null,checkReasonCode:null,lastReopenReasonCode:null};
const adjustments=[];
const history=[];
const requests=[];
const receipts=new Map();
let sourceDays=false,sourceFailure=false,holdSourceWeek=null,releaseSourceRead=null;
const sourceDay=offset=>new Date(new Date(monday+'T00:00:00Z').getTime()+offset*86400000).toISOString().slice(0,10);
const dailyId=n=>'80000000-0000-4000-8000-'+String(n).padStart(12,'0');
function resetFixtures(){bookVersion=0;pushVersion=1;complaint=null;adjustments.length=0;history.length=0;receipts.clear();cycle={...cycle,status:'open',version:0,lockedAmount:null,paymentStartedAt:null,adjustmentAmount:0,payableAmount:20000,adjustmentCount:0,paymentAttemptId:null,paymentAttemptNumber:null,paidAt:null,checkReasonCode:null,lastReopenReasonCode:null};}
function complaintFixture(overrides={}){return {id:ids.complaint,roomId:ids.room1,cleaningTargetId:'70000000-0000-4000-8000-000000000001',cleaningAttemptId:'70000000-0000-4000-8000-000000000002',submissionId:'70000000-0000-4000-8000-000000000003',inspectionDecisionId:'70000000-0000-4000-8000-000000000004',originalEarningId:ids.earning,maidProfileId:ids.maid,category:'bathroom_cleanliness',status:'received',version:1,currentDecisionId:null,firstDecidedAt:null,responseDeadline:null,receivedAt:new Date().toISOString(),updatedAt:new Date().toISOString(),currentDecision:null,maidResponse:null,reworkDecision:null,...overrides};}
function historyEvent(toStatus,version){return {id:crypto.randomUUID(),complaintId:ids.complaint,eventType:'status_changed',fromStatus:history.at(-1)?.toStatus||null,toStatus,caseVersion:version,actorProfileId:role==='admin'?ids.admin:ids.maid,occurredAt:new Date().toISOString()};}
function json(route,value,status=200,headers={}){return route.fulfill({status,contentType:'application/json',headers:{'x-request-id':'qa-operational-001',...headers},body:JSON.stringify(value)});}

const browser=await chromium.launch({headless:true,...(process.env.RMS_QA_BROWSER_CHANNEL?{channel:process.env.RMS_QA_BROWSER_CHANNEL}:{})});
const context=await browser.newContext({viewport:{width:390,height:900},serviceWorkers:'block'}),page=await context.newPage();
await page.addInitScript(()=>Object.defineProperty(window,'Notification',{configurable:true,value:{permission:'granted',requestPermission:async()=>'granted'}}));
page.setDefaultTimeout(10000);
const pageErrors=[],consoleProblems=[];
page.on('pageerror',error=>pageErrors.push(error.message));
page.on('console',message=>{if(['warning','error'].includes(message.type())&&!/^Failed to load resource:/.test(message.text()))consoleProblems.push(message.text());});
await page.route('**/favicon.ico',route=>route.fulfill({status:204,body:''}));
await page.route('**/index.html*',route=>route.fulfill({status:200,contentType:'text/html',body:html}));
await page.route(`${api}/**`,async route=>{
  const request=route.request(),url=new URL(request.url()),path=url.pathname.replace('/functions/v1/api',''),method=request.method(),key=request.headers()['idempotency-key']||null,payload=request.postData()?JSON.parse(request.postData()):null;
  requests.push({path,method,key,payload,query:url.search});
  if(method==='POST'){assert(key,`Missing Idempotency-Key for ${path}`);if(receipts.has(key))return json(route,receipts.get(key),200,{'idempotency-replayed':'true'});}
  const send=(value,status=200)=>{if(key)receipts.set(key,value);return json(route,value,status);};
  if(method==='GET'&&path==='/v1/notifications')return json(route,{notifications:[],nextCursor:null});
  if(method==='GET'&&path==='/v1/accounts')return json(route,{accounts:[{profileId:ids.admin,displayName:'QA 관리자',role:'admin',status:'active'},{profileId:ids.maid,displayName:'QA 메이드',role:'maid',status:'active'},{profileId:ids.maid2,displayName:'QA 대체 메이드',role:'maid',status:'active'}]});
  if(method==='GET'&&path.startsWith('/v1/availability'))return json(route,{availabilities:[],availability:null,requests:[]});
  if(method==='GET'&&path==='/v1/work-history')return json(route,{weekStart:monday,items:[],nextCursor:null});
  if(sourceDays&&method==='GET'&&path==='/v1/payroll'){
    if(sourceFailure)return json(route,{error:{code:'SERVICE_UNAVAILABLE',message:'QA unavailable'}},503);
    const selectedWeek=url.searchParams.get('weekStart'),second=url.searchParams.get('cursor')==='daily-maid-2';
    return json(route,{payroll:[{...cycle,maidProfileId:second?ids.maid2:ids.maid,weekStart:selectedWeek}],nextCursor:second?null:'daily-maid-2'});
  }
  if(sourceDays&&method==='GET'&&path==='/v1/payroll/entries'){
    const selectedWeek=url.searchParams.get('weekStart'),maid=url.searchParams.get('maidProfileId'),second=url.searchParams.get('cursor')==='daily-items-2';
    if(selectedWeek===holdSourceWeek&&!second){holdSourceWeek=null;await new Promise(resolve=>releaseSourceRead=resolve);}
    const rows=selectedWeek===monday?(maid===ids.maid?[{earningId:dailyId(1),earnedOn:sourceDay(2),amount:20000},{earningId:dailyId(2),earnedOn:sourceDay(3),amount:16000},{earningId:dailyId(3),earnedOn:sourceDay(6),amount:20000}]:[{earningId:dailyId(4),earnedOn:sourceDay(6),amount:16000}]):maid===ids.maid?[{earningId:dailyId(5),earnedOn:sourceDay(7),amount:20000},{earningId:dailyId(6),earnedOn:date,amount:16000}]:[];
    return json(route,{kind:'items',entries:second?rows.slice(1):rows.slice(0,1),nextCursor:!second&&rows.length>1?'daily-items-2':null});
  }
  if(method==='GET'&&path==='/v1/payroll')return json(route,{payroll:[cycle],nextCursor:null});
  if(path==='/v1/payroll/remittance-markers')return json(route,{weekStart:monday,markers:[{maidProfileId:ids.maid,weekStart:monday,marked:remittanceMarked,version:remittanceVersion,basisFingerprint:'a'.repeat(64),canSet:role==='admin'&&!remittanceMarked,canClear:role==='admin'&&remittanceMarked,canReconfirm:false,needsReconfirmation:false,setBlockedReason:null}]});
  if(path==='/v1/payroll/remittance-marker'){if(method==='PUT'){assert(key);assert.equal(payload.expectedVersion,remittanceVersion);remittanceMarked=payload.marked;remittanceVersion++;}return json(route,{maidProfileId:ids.maid,weekStart:monday,marked:remittanceMarked,version:remittanceVersion,basisFingerprint:'a'.repeat(64),canSet:role==='admin'&&!remittanceMarked,canClear:role==='admin'&&remittanceMarked,canReconfirm:false,needsReconfirmation:false,setBlockedReason:null});}
  if(path==='/v1/payroll/adjustment-book')return json(route,{adjustmentBook:{maidProfileId:ids.maid,weekStart:monday,currentBookVersion:bookVersion}});
  if(path==='/v1/payroll/work-details'){const kind=url.searchParams.get('kind');return json(route,{maidProfileId:ids.maid,weekStart:monday,kind,summary:{accrualAmount:20000},entries:kind==='earnings'?[{entryId:ids.earning,entryDate:monday,earningId:ids.earning,roomNumber:'211',roomTypeName:'스탠다드',cleaningKind:'checkout',baseAmount:20000,bombRoomBonus:0,totalAmount:20000}]:[],nextCursor:null});}
  if(method==='GET'&&path==='/v1/payroll/entries'){const kind=url.searchParams.get('kind'),entries=kind==='items'?cycle.items:kind==='lateEarnings'?cycle.lateEarnings:adjustments;return json(route,{kind,entries,nextCursor:null});}
  if(method==='POST'&&path==='/v1/payroll/start'){assert.equal(payload.expectedVersion,cycle.version);cycle={...cycle,status:'paying',version:cycle.version+1,lockedAmount:cycle.payableAmount,paymentStartedAt:new Date().toISOString(),paymentAttemptId:ids.attempt,paymentAttemptNumber:1};return send({payroll:cycle},201);}
  if(method==='POST'&&path===`/v1/payroll/payment-attempts/${ids.attempt}/paid`){assert.equal(payload.expectedVersion,cycle.version);assert.equal(payload.paymentMethod,'bank_transfer');cycle={...cycle,status:'paid',version:cycle.version+1,paidAt:new Date().toISOString()};return send({result:{cycle,paymentAttempt:{id:ids.attempt,version:cycle.version}}});}
  if(method==='POST'&&path.includes('/payroll/adjustments/corrections')){assert.equal(payload.expectedVersion,bookVersion);bookVersion+=1;const adjustment={adjustmentId:ids.adjustment,maidProfileId:ids.maid,amount:payload.amount,reasonCode:'CORRECTION',availableWeekStart:monday,bookVersion,sourceEarningId:payload.sourceEarningId||null,sourceAdjustmentId:payload.sourceAdjustmentId||null};adjustments.push(adjustment);cycle={...cycle,adjustmentAmount:cycle.adjustmentAmount+payload.amount,payableAmount:cycle.payableAmount+payload.amount,adjustmentCount:adjustments.length};return send({adjustment},201);}
  if(method==='POST'&&path==='/v1/complaints/manual-penalties'){
    assert.equal(role,'admin');
    assert.deepEqual(Object.keys(payload).sort(),['expectedVersion','maidProfileId','penaltyScore','reason']);
    if(manualPenaltyFailure===403)return json(route,{error:{code:'ADMIN_REQUIRED',message:'관리자 권한이 필요합니다.'}},403);
    complaint=complaintFixture({category:'manual_penalty',maidProfileId:payload.maidProfileId,reason:payload.reason,status:'decided',originalEarningId:null,roomId:null,cleaningTargetId:null,cleaningAttemptId:null,submissionId:null,inspectionDecisionId:null,currentDecision:{id:ids.decision,penaltyScore:payload.penaltyScore,finding:'confirmed',reworkRequired:false}});
    if(manualPenaltyFailure===503){
      receipts.set(key,{complaint});
      return json(route,{error:{code:'SERVICE_UNAVAILABLE'}},503);
    }
    return send({complaint},201);
  }
  if(method==='GET'&&path==='/v1/complaints')return json(route,{complaints:complaint?[complaint]:[],nextCursor:null});
  if(method==='POST'&&path==='/v1/complaints'){assert.equal(payload.expectedVersion,0);complaint=complaintFixture({category:payload.category});history.push(historyEvent('received',1));return send({complaint},201);}
  if(method==='GET'&&path===`/v1/complaints/${ids.complaint}`)return json(route,{complaint});
  if(method==='GET'&&path===`/v1/complaints/${ids.complaint}/history`)return json(route,{events:history,nextCursor:null});
  if(method==='POST'&&path===`/v1/complaints/${ids.complaint}/review`){assert.equal(payload.expectedVersion,complaint.version);complaint={...complaint,status:'under_review',version:2,updatedAt:new Date().toISOString()};history.push(historyEvent('under_review',2));return send({complaint});}
  if(method==='POST'&&path===`/v1/complaints/${ids.complaint}/decision`){assert.equal(payload.expectedVersion,complaint.version);const currentDecision={id:ids.decision,complaintId:ids.complaint,decisionVersion:1,decisionKind:'initial',priorDecisionId:null,finding:payload.finding,penaltyScore:payload.penaltyScore,reworkRequired:payload.reworkRequired,decidedAt:new Date().toISOString()};complaint={...complaint,status:'decided',version:3,currentDecisionId:ids.decision,currentDecision,firstDecidedAt:new Date().toISOString(),responseDeadline:new Date(Date.now()+86400000).toISOString(),updatedAt:new Date().toISOString()};history.push(historyEvent('decided',3));return send({complaint});}
  if(method==='POST'&&path===`/v1/complaints/${ids.complaint}/response`){assert.equal(role,'maid');assert.equal(payload.expectedVersion,complaint.version);complaint={...complaint,status:payload.responseType==='appealed'?'appealed':'acknowledged',version:4,maidResponse:{id:crypto.randomUUID(),complaintId:ids.complaint,decisionId:ids.decision,maidProfileId:ids.maid,responseType:payload.responseType,appealReasonCode:payload.appealReasonCode||null,respondedAt:new Date().toISOString()},updatedAt:new Date().toISOString()};history.push(historyEvent(complaint.status,4));return send({complaint});}
  if(method==='POST'&&path===`/v1/complaints/${ids.complaint}/close`){assert.equal(payload.expectedVersion,complaint.version);complaint={...complaint,status:'closed',version:5,updatedAt:new Date().toISOString()};history.push(historyEvent('closed',5));return send({complaint});}
  if(method==='GET'&&path==='/v1/push-subscriptions/config')return json(route,{keyVersion:'qa-v1',publicKey:vapidPublicKey,bindingProof:'qa-session-bound-proof',proofExpiresAt:new Date(Date.now()+600000).toISOString()});
  if(method==='POST'&&path==='/v1/push-subscriptions'){assert(!JSON.stringify(payload).includes('keyVersion'));return send({subscription:{id:ids.subscription,version:pushVersion,status:'active',createdAt:new Date().toISOString(),updatedAt:new Date().toISOString(),retiredAt:null}},201);}
  if(method==='POST'&&path===`/v1/push-subscriptions/${ids.subscription}/retire`){assert.equal(payload.expectedVersion,pushVersion);pushVersion+=1;return send({subscription:{id:ids.subscription,version:pushVersion,status:'retired',createdAt:new Date().toISOString(),updatedAt:new Date().toISOString(),retiredAt:new Date().toISOString()}});}
  return json(route,{error:{code:'QA_ROUTE_MISSING',message:`Missing ${method} ${path}`},requestId:'qa-missing'},404);
});

async function setup(nextRole){role=nextRole;await page.goto(`${origin}/index.html`);await page.evaluate(value=>window.__operationsQA.setup(value),nextRole);await page.waitForFunction(()=>window.__operationsQA.get().payroll.status==='ready'&&window.__operationsQA.get().complaints.status==='ready');}
async function click(action){await page.locator(`[data-action="${action}"]`).first().click();}
async function settle(){await page.waitForFunction(()=>{const value=window.__operationsQA.get();return !value.payroll.busy&&!value.complaints.busy&&!value.push.busy;});}
async function assertResponsive(label){for(const width of [360,390,768,1440]){await page.setViewportSize({width,height:950});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`${label} horizontal overflow at ${width}`);}await page.setViewportSize({width:390,height:900});}

async function complaintLayout(){
  for(const width of [360,390,768,1024,1280,1440]){
    await page.setViewportSize({width,height:1000});
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`complaint form overflow ${width}`);
    const problems=await page.locator('#live-complaint-form').evaluate(form=>{
      const issues=[],bounds=form.getBoundingClientRect(),controls=[...form.querySelectorAll('input,select,button')].map(node=>({node,rect:node.getBoundingClientRect()}));
      for(const {node,rect} of controls){if(rect.width<44||rect.height<44)issues.push('small '+(node.id||node.dataset.action));if(rect.left<bounds.left-1||rect.right>bounds.right+1)issues.push('outside form '+(node.id||node.dataset.action));}
      for(let a=0;a<controls.length;a++)for(let b=a+1;b<controls.length;b++){const left=controls[a].rect,right=controls[b].rect;if(Math.min(left.right,right.right)-Math.max(left.left,right.left)>1&&Math.min(left.bottom,right.bottom)-Math.max(left.top,right.top)>1)issues.push('overlap '+controls[a].node.id+'/'+controls[b].node.id);}
      for(const field of form.querySelectorAll('.field')){const rect=field.getBoundingClientRect();for(const node of field.querySelectorAll('input,select,button')){const child=node.getBoundingClientRect();if(child.left<rect.left-1||child.right>rect.right+1)issues.push('outside field '+(node.id||node.dataset.action));}}
      return issues;
    });assert.deepEqual(problems,[],`complaint form containment ${width}`);
    const rowProblems=await page.locator('.complaint-row').evaluateAll(rows=>rows.flatMap(row=>{const bounds=row.getBoundingClientRect();return [...row.children].filter(node=>{const rect=node.getBoundingClientRect();return rect.left<bounds.left-1||rect.right>bounds.right+1;}).map(node=>'outside row '+node.tagName);}));assert.deepEqual(rowProblems,[],`complaint row containment ${width}`);
  }
  await page.setViewportSize({width:390,height:900});
}

async function dailyComplaintSources(){
  sourceDays=true;
  const choose=async value=>{await page.locator('#live-complaint-date').fill(value);await page.locator('#live-complaint-date').dispatchEvent('change');};
  const query=async()=>{await click('live-complaint-sources');await page.waitForFunction(()=>__operationsQA.get().sources.status==='ready');};
  const options=()=>page.locator('#live-complaint-earning option').evaluateAll(items=>items.map(item=>item.value).filter(Boolean));
  await choose(sourceDay(2));await query();assert.deepEqual(await options(),[dailyId(1)]);
  await choose(sourceDay(3));assert(await page.locator('#live-complaint-form button[type="submit"]').isDisabled());assert.deepEqual(await options(),[]);await query();assert.deepEqual(await options(),[dailyId(2)]);
  await choose(sourceDay(6));await query();assert.deepEqual(await options(),[dailyId(3),dailyId(4)]);
  for(const width of [360,390,768,1440]){await page.setViewportSize({width,height:900});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);await page.evaluate(()=>document.getElementById('toast-region').innerHTML='');await page.screenshot({path:`WIREFRAME/QA/screenshots/complaint-date-results-${width}.png`});}
  await choose(sourceDay(7));await query();assert.deepEqual(await options(),[dailyId(5)]);assert.equal(new URLSearchParams(requests.filter(r=>r.path==='/v1/payroll').at(-1).query).get('weekStart'),sourceDay(7));assert.equal(await page.locator('#live-complaint-date').inputValue(),sourceDay(7));
  await choose(date);await query();assert.deepEqual(await options(),[dailyId(6)]);assert.equal(await page.locator('#live-complaint-date').inputValue(),date);
  await choose(sourceDay(1));await query();assert.deepEqual(await options(),[]);assert(await page.locator('#live-complaint-form button[type="submit"]').isDisabled());assert.equal(await page.locator('#live-complaint-earning option').textContent(),'선택한 날짜의 담당 청소가 없습니다.');
  await choose('');let before=requests.length;await click('live-complaint-sources');assert.equal(requests.length,before);
  const tomorrow=new Date(new Date(date+'T00:00:00Z').getTime()+86400000).toISOString().slice(0,10);await choose(tomorrow);before=requests.length;await click('live-complaint-sources');assert.equal(requests.length,before);assert(await page.locator('#live-complaint-form button[type="submit"]').isDisabled());
  await choose(sourceDay(2));sourceFailure=true;await click('live-complaint-sources');await page.waitForFunction(()=>__operationsQA.get().sources.status==='error');assert(await page.locator('#live-complaint-earning').isDisabled());sourceFailure=false;await query();assert.deepEqual(await options(),[dailyId(1)]);
  await page.locator('#live-complaint-date').evaluate((input,value)=>input.value=value,sourceDay(3));before=requests.filter(r=>r.path==='/v1/complaints'&&r.method==='POST').length;await page.locator('#live-complaint-form').evaluate(form=>form.requestSubmit());assert.equal(requests.filter(r=>r.path==='/v1/complaints'&&r.method==='POST').length,before);await page.locator('.toast').filter({hasText:'선택한 청소 일자의 담당 청소를 다시 조회해 주세요.'}).waitFor();
  await choose(sourceDay(6));holdSourceWeek=monday;await click('live-complaint-sources');await page.waitForFunction(()=>__operationsQA.get().sources.status==='loading');const deadline=Date.now()+5000;while(!releaseSourceRead&&Date.now()<deadline)await new Promise(resolve=>setTimeout(resolve,10));assert(releaseSourceRead);
  const oldEntryPages=requests.filter(r=>r.path==='/v1/payroll/entries').length;await choose(sourceDay(7));await query();const entriesAfterNew=requests.filter(r=>r.path==='/v1/payroll/entries').length;releaseSourceRead();releaseSourceRead=null;await page.waitForTimeout(100);assert.equal(requests.filter(r=>r.path==='/v1/payroll/entries').length,entriesAfterNew,'stale read must not follow its cursor');assert.deepEqual(await options(),[dailyId(5)]);assert(entriesAfterNew>oldEntryPages);
  await page.locator('#live-complaint-date').focus();for(let index=0;index<6&&await page.evaluate(()=>document.activeElement.dataset.action!=='live-complaint-sources');index++)await page.keyboard.press('Tab');assert.equal(await page.evaluate(()=>document.activeElement.dataset.action),'live-complaint-sources');
  sourceDays=false;await page.evaluate(()=>__operationsQA.sourceState({status:'ready',empty:true}));
  console.log('[ok] cleaning day: exact earnedOn across all maid/item pages; same-week days/Sunday-Monday/current day; clear/future/empty/error/retry; stale response and cursor stop; stale submit blocked');
}

async function checkManualPenalty(){
  const openButton=page.getByRole('button',{name:'벌점 추가',exact:true});
  const saveButton=page.getByRole('button',{name:'벌점 저장',exact:true});
  const manualRequests=()=>requests.filter(request=>request.path==='/v1/complaints/manual-penalties');
  await page.evaluate(()=>__operationsQA.sourceState({status:'ready',empty:true}));
  await openButton.click();
  assert(await saveButton.isDisabled());
  await page.locator('#live-manual-penalty-form').evaluate(form=>form.requestSubmit());
  assert.equal(manualRequests().length,0);
  await page.keyboard.press('Escape');
  await page.evaluate(()=>__operationsQA.manualPenaltyFlag(true));
  await openButton.focus();
  await page.keyboard.press('Enter');
  const maid=page.getByLabel('메이드',{exact:true}),score=page.getByLabel('벌점 (1~10점)'),reason=page.getByLabel('부여 사유');
  assert.equal(await maid.inputValue(),'');
  assert.equal(await maid.locator('option').count(),3);
  await maid.selectOption(ids.maid2);
  await score.fill('11');
  await reason.fill('   ');
  await saveButton.click();
  assert.equal(manualRequests().length,0);
  await score.fill('3');
  await saveButton.click();
  assert.equal(manualRequests().length,0);
  await reason.fill('  점검표 인계 누락 (예시)  ');
  for(const width of [360,390,768,1440]){
    await page.setViewportSize({width,height:900});
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
    for(const control of [maid,score,reason,saveButton]){
      const bounds=await control.boundingBox();
      assert(bounds&&bounds.x>=0&&bounds.x+bounds.width<=width+1&&bounds.height>=44);
    }
    if(width===390){
      await page.evaluate(()=>document.getElementById('toast-region').replaceChildren());
      await page.screenshot({path:'WIREFRAME/QA/screenshots/manual-penalty-390.png'});
    }
  }
  manualPenaltyFailure=403;
  await saveButton.click();
  await page.waitForFunction(()=>!document.querySelector('[data-action="live-manual-penalty-save"]').disabled);
  assert.equal(await reason.inputValue(),'  점검표 인계 누락 (예시)  ');
  assert.equal(complaint,null);
  manualPenaltyFailure=503;
  await saveButton.dblclick();
  await page.locator('[data-action="confirm-uncertain-live-mutation"]').waitFor();
  assert.equal(manualRequests().length,2);
  manualPenaltyFailure=0;
  await click('confirm-uncertain-live-mutation');
  await page.getByText('직접 부여한 벌점',{exact:true}).waitFor();
  assert.equal(manualRequests().length,3);
  assert.equal(manualRequests()[1].key,manualRequests()[2].key);
  assert.deepEqual(manualRequests()[2].payload,{maidProfileId:ids.maid2,penaltyScore:3,reason:'점검표 인계 누락 (예시)',expectedVersion:0});
  await click('live-complaint-detail');
  await page.getByText('점검표 인계 누락 (예시)',{exact:true}).waitFor();
  assert.equal(await page.getByText('3점',{exact:true}).count(),1);
  assert.equal(await page.getByRole('button',{name:'재청소 배정'}).count(),0);
  await page.evaluate(()=>__operationsQA.view('maids','complaints'));
  await openButton.click();
  await maid.selectOption(ids.maid);
  await score.fill('1');
  await reason.fill('직접 등록 예시');
  await saveButton.click();
  await page.locator('.toast').filter({hasText:'벌점을 추가했습니다.'}).waitFor();
  await click('live-complaint-detail');
  await page.getByText('직접 등록 예시',{exact:true}).waitFor();
  await setup('maid');
  await page.evaluate(()=>__operationsQA.view('more','complaints'));
  assert.equal(await openButton.count(),0);
  await click('live-complaint-detail');
  await page.getByText('직접 등록 예시',{exact:true}).waitFor();
  assert.equal(await page.getByRole('button',{name:'이의 제기'}).count(),1);
  assert.equal(adjustments.length,1);
  complaint=null;
  await setup('admin');
  await page.evaluate(()=>__operationsQA.view('maids','complaints'));
  console.log('[ok] manual penalty: independent of cleaning, role and rollout gates, reason and score, no pay mutation, four viewports, replay and detail');
}

const passed=[];
try{
  resetFixtures();await mkdir(resolve('WIREFRAME/QA/screenshots'),{recursive:true});await setup('admin');
  assert(await page.getByText('주별 지급 이력',{exact:true}).isVisible());assert(await page.getByText('QA 메이드',{exact:true}).isVisible());await assertResponsive('admin payroll');await page.screenshot({path:resolve('WIREFRAME/QA/screenshots/live-admin-payroll-390.png'),fullPage:true});
  await click('live-payroll-detail');await page.getByText('QA 메이드 · 주급 산출 내역',{exact:true}).waitFor();await click('live-payroll-correction-review');await page.locator('#live-payroll-correction-amount').fill('3000');await click('live-payroll-correction');await settle();assert.equal(adjustments.length,1);assert.equal(adjustments[0].amount,3000);passed.push('주급 조회·상세·append-only 금액 정정');
  await click('back');assert(await page.locator('[data-action="live-payroll-toggle"]').isEnabled());await click('live-payroll-toggle');await settle();assert.equal(remittanceMarked,true);assert.equal(await page.locator('#live-payroll-reference').count(),0);assert.equal(cycle.status,'open');assert.equal(requests.some(item=>item.path.endsWith('/paid')),false);passed.push('송금 참조번호 없는 독립 표시 저장 · 실제 지급 원장 불변');
  await page.evaluate(()=>window.__operationsQA.view('maids','complaints'));await page.getByText('컴플레인 접수',{exact:true}).waitFor();
  for(const scenario of [{status:'idle'},{status:'loading'},{status:'error'},{status:'ready',empty:true},{status:'ready',name:'데모 이름이 매우 긴 담당 메이드 청소 담당자'}]){await page.evaluate(scenario=>__operationsQA.sourceState(scenario),scenario);await complaintLayout();assert.equal(await page.locator('#live-complaint-form button[type="submit"]').isDisabled(),scenario.status!=='ready'||!!scenario.empty);if(scenario.empty)for(const width of [360,390,768,1440]){await page.setViewportSize({width,height:900});await page.evaluate(()=>document.getElementById('toast-region').innerHTML='');await page.screenshot({path:`WIREFRAME/QA/screenshots/complaint-date-empty-${width}.png`});}}
  assert.equal(await page.getByLabel('청소 일자',{exact:true}).count(),1);assert.equal(await page.getByLabel('메이드·담당 청소',{exact:true}).count(),1);assert.equal(await page.getByLabel('컴플레인 종류',{exact:true}).count(),1);assert.equal(await page.locator('#live-complaint-form input[readonly]').count(),0);assert(!(await page.locator('#main-content').innerText()).includes('원 청소'));assert.equal(await page.locator('main .notice-info').filter({hasText:'컴플레인·벌점은 주급에서 자동 차감되지 않습니다.'}).count(),0);assert.equal(await page.locator('#live-complaint-date').inputValue(),monday);
  await checkManualPenalty();
  await dailyComplaintSources();await page.evaluate(()=>__operationsQA.sourceState({status:'ready',empty:true}));
  await page.evaluate(()=>__operationsQA.sourceState({status:'ready',empty:true}));const complaintWritesBefore=requests.filter(r=>r.path==='/v1/complaints'&&r.method==='POST').length;await page.locator('#live-complaint-form').evaluate(form=>form.requestSubmit());assert.equal(requests.filter(r=>r.path==='/v1/complaints'&&r.method==='POST').length,complaintWritesBefore);await page.getByText('담당 청소와 컴플레인 종류를 선택해 주세요.',{exact:true}).first().waitFor();
  await click('live-complaint-sources');await page.locator('#live-complaint-form button[type="submit"]:enabled').waitFor();assert(requests.some(item=>item.path==='/v1/payroll/entries'&&item.method==='GET'));await page.locator('[data-action="live-complaint-sources"]').focus();await page.keyboard.press('Tab');assert.equal(await page.evaluate(()=>document.activeElement.id),'live-complaint-earning');await page.keyboard.press('Tab');assert.equal(await page.evaluate(()=>document.activeElement.id),'live-complaint-category');await page.locator('#live-complaint-category').selectOption('bathroom_cleanliness');await page.locator('#live-complaint-form button[type="submit"]').press('Enter');await settle();assert.equal(complaint.status,'received');await click('live-complaint-review');await settle();assert.equal(complaint.status,'under_review');await click('live-complaint-decision-review');await page.keyboard.press('Escape');await page.waitForFunction(()=>!document.body.classList.contains('modal-open')&&document.activeElement?.dataset.action==='live-complaint-decision-review');assert.equal(complaint.status,'under_review');await click('live-complaint-decision-review');await page.locator('#live-complaint-penalty').fill('2');await click('live-complaint-decision');await settle();assert.equal(complaint.status,'decided');await assertResponsive('admin complaint detail');await page.setViewportSize({width:1440,height:1000});await page.waitForTimeout(2600);await page.screenshot({path:resolve('WIREFRAME/QA/screenshots/live-admin-complaint-1440.png'),fullPage:true});passed.push('컴플레인 접수·검토·판정과 처리 이력');await page.evaluate(()=>__operationsQA.view('maids','complaints'));assert.equal(await page.locator('.complaint-row').count(),1);await complaintLayout();
  await setup('maid');await page.setViewportSize({width:390,height:900});await page.screenshot({path:resolve('WIREFRAME/QA/screenshots/live-maid-payroll-390.png'),fullPage:true});await page.evaluate(()=>window.__operationsQA.view('more','complaints'));await click('live-complaint-detail');await click('live-complaint-response');await settle();assert.equal(complaint.status,'acknowledged');passed.push('메이드 본인 주급 조회·컴플레인 내용 확인');
  await setup('admin');await page.evaluate(()=>window.__operationsQA.view('maids','complaints'));await click('live-complaint-detail');await click('live-complaint-close');await settle();assert.equal(complaint.status,'closed');passed.push('관리자 판정 유지·컴플레인 종결');
  await page.evaluate(()=>window.__operationsQA.view('rooms'));
  const room=number=>page.locator(`[data-live-room="${number}"]`);
  const primary=number=>room(number).locator('.concept-status-copy > strong');
  assert.equal(await primary('211').innerText(),'입실 예정');
  assert.equal(await primary('350').innerText(),'입실 대기');
  assert(await room('350').getByText('입실 준비 승인 필요',{exact:true}).isVisible());
  assert.equal(await primary('516').innerText(),'투숙 중');
  const shownRooms=()=>page.locator('[data-live-room]').evaluateAll(rows=>rows.map(row=>row.dataset.liveRoom));
  await page.locator('#live-room-filter').selectOption('arrival');
  assert.deepEqual(await shownRooms(),['211']);
  await page.locator('#live-room-filter').selectOption('occupied');
  assert.deepEqual(await shownRooms(),['516']);
  passed.push('입실 예정·대기·실제 투숙 표시와 일정·점유 필터');
  await page.evaluate(()=>window.__operationsQA.view('more'));await page.evaluate(()=>window.__operationsQA.push());await page.waitForFunction(()=>window.__operationsQA.get().push.status==='active');assert(await page.locator('[data-action="retire-live-push"]').isVisible());await assertResponsive('push settings');await page.waitForTimeout(2600);await page.screenshot({path:resolve('WIREFRAME/QA/screenshots/live-push-settings-390.png'),fullPage:true});await click('retire-live-push');await page.waitForFunction(()=>window.__operationsQA.get().push.status==='idle');assert(requests.some(item=>item.path.endsWith('/retire')));passed.push('세션 결합 Web Push 등록·안전 projection 저장·폐기');
  assert(requests.filter(item=>item.method==='POST').every(item=>item.key));assert(!JSON.stringify(requests).includes('qa-token-never-log'));assert.deepEqual(pageErrors,[]);assert.deepEqual(consoleProblems,[]);passed.push('idempotency·console/URL 민감정보·브라우저 오류 검사');
  passed.forEach(item=>console.log(`[ok] ${item}`));console.log(`Environment: Chromium ${await browser.version()} via Playwright; Browser plugin unavailable. All mutation endpoints were intercepted local fixtures; production writes were not executed.`);
}catch(error){console.error('page errors',pageErrors);console.error('console problems',consoleProblems);await page.screenshot({path:'/tmp/operational-api-qa-failure.png',fullPage:true});throw error;}finally{await browser.close();}
