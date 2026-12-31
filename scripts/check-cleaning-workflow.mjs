#!/usr/bin/env node
// Browser regression for the production cleaning API surface. Every write is intercepted locally.
import {emptyRoomFixedMemoFixture} from './empty-room-fixed-memo-fixture.mjs';
import { readFile, mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import assert from 'node:assert/strict';

const require=createRequire(import.meta.url),{chromium}=require('playwright');
const origin=process.env.RMS_QA_ORIGIN||'http://127.0.0.1:4175';
const api='https://aodikrxcczbogjpsjwjt.supabase.co/functions/v1/api';
const ids={
  room:'10000000-0000-4000-8000-000000000001',room2:'10000000-0000-4000-8000-000000000002',room3:'10000000-0000-4000-8000-000000000003',room4:'10000000-0000-4000-8000-000000000004',
  assignment:'20000000-0000-4000-8000-000000000001',assignment2:'20000000-0000-4000-8000-000000000002',target:'30000000-0000-4000-8000-000000000001',target2:'30000000-0000-4000-8000-000000000002',
  attempt:'40000000-0000-4000-8000-000000000001',attemptOther:'40000000-0000-4000-8000-000000000099',maid:'50000000-0000-4000-8000-000000000001',maid2:'50000000-0000-4000-8000-000000000002',
  slot1:'60000000-0000-4000-8000-000000000001',slot2:'60000000-0000-4000-8000-000000000002',slot3:'60000000-0000-4000-8000-000000000003',photo1:'70000000-0000-4000-8000-000000000001',photo2:'70000000-0000-4000-8000-000000000002',photo3:'70000000-0000-4000-8000-000000000003',photo4:'70000000-0000-4000-8000-000000000004',
  submission:'80000000-0000-4000-8000-000000000001',request:'90000000-0000-4000-8000-000000000001',notification:'a0000000-0000-4000-8000-000000000001'
};
const queueAttemptId='40000000-0000-4000-8000-000000000100',queueSlotId='60000000-0000-4000-8000-000000000100';
let pinDelay=null,pinVersion=2;
let queueSlots=[],uploadDelay=0,uploadsActive=0,maxUploadsActive=0;
const date=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const tomorrowDate=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(Date.now()+86400000));
const afterTomorrowDate=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(Date.now()+172800000));
const tokenSentinel='qa-access-token-never-log',pinSentinel='9274',guestSentinel='QA-GUEST-NEVER-LOG';
const source=await readFile(resolve('WIREFRAME/index.html'),'utf8');
const html=source.replace('\n      void bootApplication();',`window.__cleaningQA={pinScope:action=>{
    const row=cleaningState().assignments[0],attempt=cleaningAttemptForAssignment(row);
    if(action==='logout'){LIVE_RUNTIME.authGeneration++;clearLiveAuthSurface();render();return;}
    if(action==='switch'){state.remote.auth.user.profileId='${ids.maid2}';}
    if(action==='report'){delete attempt.maidProfileId;row.checkoutNotCompleted=true;}
    if(action==='pending'){row.submissionStatus='submitted';row.targetStatus='inspection_pending';}
    if(action==='done')closeMaidPin(row);
    if(action==='refresh')return revealLiveRoomPin(row.roomId,row.assignmentId);
    checkLiveMaidPinScope();render();
  },reloadIncidents:()=>loadLiveCheckoutIncidents(),setup:async role=>{LIVE_RUNTIME.mode='live';LIVE_RUNTIME.status='ready';LIVE_RUNTIME.config=normalizeRuntimeConfig({apiBaseUrl:'${api}',supabaseUrl:'https://aodikrxcczbogjpsjwjt.supabase.co',supabasePublishableKey:'sb_publishable_abcdefghijklmnopqrstuvwxyz1234',sessionPersistence:'session',featureFlags:{optionalCleaningWorkflow:true,supplementalMemoOnly:true,cleaningPerformerCorrections:false,assignmentInstructionMemo:${process.env.RMS_QA_SCOPE==='admin-board'}}});state.remote=initialRemoteState();state.remote.auth={...state.remote.auth,status:'authenticated',user:{profileId:'${ids.maid}',displayName:'QA 계정',role,mustChangePassword:false},session:{accessToken:'${tokenSentinel}',refreshToken:'qa-refresh-never-log',expiresAt:Date.now()+3600000}};state.remote.accounts={...state.remote.accounts,status:'ready',items:[{profileId:'${ids.maid}',displayName:'QA 메이드 1',role:'maid',status:'active'},{profileId:'${ids.maid2}',displayName:'QA 메이드 2',role:'maid',status:'active'}]};state.remote.rooms={...state.remote.rooms,status:'ready',items:[{id:'${ids.room}',roomNumber:'211',roomTypeCode:'standard',roomTypeName:'스탠다드',elevatorZone:'A',dataStatus:'verified',stateVersion:2,occupied:true,cleaningRequired:false,candleCount:0,pinSyncStatus:'verified',allocationBlocked:true,allocationReady:false,reasonCodes:['OCCUPIED']},{id:'${ids.room2}',roomNumber:'350',roomTypeCode:'standard',roomTypeName:'스탠다드',elevatorZone:'C',dataStatus:'verified',stateVersion:3,occupied:false,cleaningRequired:true,candleCount:0,pinSyncStatus:'verified',allocationBlocked:true,allocationReady:false,reasonCodes:['CLEANING_REQUIRED']},{id:'${ids.room3}',roomNumber:'516',roomTypeCode:'oceanPremium',roomTypeName:'파셜 오션뷰 프리미어',elevatorZone:'A',dataStatus:'verified',stateVersion:4,occupied:false,cleaningRequired:false,candleCount:0,pinSyncStatus:'verified',allocationBlocked:false,allocationReady:true,reasonCodes:[]},{id:'${ids.room4}',roomNumber:'629',roomTypeCode:'oceanFamily',roomTypeName:'파셜 오션뷰 패밀리 투룸',elevatorZone:'C',dataStatus:'verification_required',stateVersion:5,occupied:false,cleaningRequired:false,candleCount:0,pinSyncStatus:'unconfigured',allocationBlocked:true,allocationReady:false,reasonCodes:['DATA_UNCONFIRMED']}]};state.remote.reservations={...state.remote.reservations,status:'ready',items:[{id:'f0000000-0000-4000-8000-000000000001',roomId:'${ids.room}',checkInAt:'${date}T15:00:00+09:00',checkOutAt:'${tomorrowDate}T11:00:00+09:00',guestCount:2,status:'active',version:1,actualCheckInAt:null,actualCheckoutAt:null}]};state.role=role;state.liveView=role==='admin'?'cleaning':'my';syncAuthState(state);await Promise.all([loadLiveCleaning(),loadLiveCleaningHistory({quiet:true}),loadLiveWorkHistory({quiet:true}),loadLiveNotifications({quiet:true})]);render();},expireLease:()=>{const lease=cleaningState().leases.get('${ids.attempt}');lease.expiresAt=new Date(Date.now()+lease.serverOffsetMs-1).toISOString();render();},manage:openLiveAssignmentManagement,optimize:optimizeLivePhoto,api:apiRequest,mutate:mutationApiRequest,refresh:loadLiveCleaning,rerender:()=>render(),view:(view,filter='all')=>{state.liveView=view;state.remote.rooms.filter=filter;if(view!=='cleaning'){cleaningState().focusRoomId=null;cleaningState().inspectionDetail=null;}render();},get:()=>({queue:LIVE_PHOTO_QUEUE.map(job=>({slot:job.slotId,error:job.error?.code})),leases:[...cleaningState().leases.values()],offline:LIVE_OFFLINE_COMPLETIONS.size,busy:cleaningState().busy||livePhotoQueueRunning||liveOfflineSyncBusy,status:cleaningState().status,errorCode:cleaningState().error?.code,assignments:cleaningState().assignments,attempts:[...cleaningState().attempts.values()],slots:[...cleaningState().photoSlots.values()],submissions:[...cleaningState().submissions.values()],notifications:state.remote.notifications.items,cleaningHistory:state.remote.cleaningHistory.items,workHistory:state.remote.workHistory.items,inspectionPhotoUrlCount:LIVE_CLEANING_PHOTO_URLS.size,inspectionDetail:!!cleaningState().inspectionDetail})};`);

const htmlWithReservationCalendar=html.replace('state.role=role;',`const calendarRange=liveReservationCalendarRange();state.remote.reservations={...state.remote.reservations,calendarStatus:'ready',calendarItems:[...state.remote.reservations.items],calendarRangeKey:calendarRange.key,calendarServerTime:'${date}T10:00:00+09:00'};const primaryByRoom={211:'OCCUPIED',350:'CLEANING_REQUIRED',516:'READY',629:'BLOCKED'};state.remote.rooms.items=state.remote.rooms.items.map(room=>({...room,primaryDisplayStatus:primaryByRoom[room.roomNumber],projectionMode:'LIVE',serviceDate:liveOperationalDate(),arrival:{status:room.occupied?'CHECKED_IN':'NONE',reasonCodes:[]},blockingReasonCodes:room.roomNumber==='629'?['ROOM_INACTIVE']:[],readinessReasonCodes:[],allocationBlocked:room.roomNumber==='629',roomWorkflow:{incomplete:room.cleaningRequired,stages:[]},evaluatedAt:'${date}T10:00:00+09:00'}));state.remote.roomProjection={status:'ready',date:liveOperationalDate(),items:state.remote.rooms.items};state.role=role;`);

const browser=await chromium.launch({headless:true,executablePath:process.env.RMS_QA_BROWSER_EXECUTABLE,...(process.env.RMS_QA_BROWSER_CHANNEL?{channel:process.env.RMS_QA_BROWSER_CHANNEL}:{})});
const context=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block'}),page=await context.newPage();
const fixtureImage=Buffer.from(await page.evaluate(()=>{const canvas=document.createElement('canvas');canvas.width=640;canvas.height=400;const ctx=canvas.getContext('2d');ctx.fillStyle='#edf2f4';ctx.fillRect(0,0,640,400);['#167c65','#cf3445','#1d607f'].forEach((color,index)=>{ctx.fillStyle=color;ctx.fillRect(40+index*195,40,170,245);});ctx.fillStyle='#162b36';ctx.font='22px sans-serif';ctx.fillText('QA FIXTURE / NOT A ROOM PHOTO',40,345);return canvas.toDataURL('image/png').split(',')[1];}),'base64');
page.setDefaultTimeout(8000);
const pageErrors=[],consoleProblems=[],requests=[],receipts=new Map();
page.on('pageerror',error=>pageErrors.push(error.message));
page.on('console',message=>{const text=message.text();if(['warning','error'].includes(message.type())&&!/^Failed to load resource:/.test(text))consoleProblems.push(text);});

function assignmentFixture({id=ids.assignment,target=ids.target,roomId=ids.room,room='211',maid=ids.maid,maidName='QA 메이드 1',version=3,notified=true}={}){return {assignmentId:id,cleaningTargetId:target,roomId,roomNumber:room,maidProfileId:maid,maidDisplayName:maidName,serviceDate:date,sequenceNumber:1,revision:2,isCurrent:true,targetAssignmentVersion:version,cleaningKind:'checkout',roomTypeCode:'standard',roomTypeName:'스탠다드',elevatorZone:'A',feeSnapshot:16000,durationMinutes:null,originalServiceDate:date,rolloverCount:0,rolloverReason:null,targetStatus:notified?'notified':'draft_assigned',attemptStatus:'scheduled',submissionStatus:null,availableFrom:`${date}T11:00:00+09:00`,dueAt:null,notifiedAt:notified?`${date}T09:00:00+09:00`:null,endedAt:null,createdAt:`${date}T08:00:00+09:00`};}
function roomFixtures(){return [{id:ids.room,roomNumber:'211',roomTypeCode:'standard',roomTypeName:'스탠다드',elevatorZone:'A',dataStatus:'verified',stateVersion:2,occupied:true,cleaningRequired:false,candleCount:0,pinSyncStatus:'verified',allocationBlocked:true,allocationReady:false,reasonCodes:['OCCUPIED']},{id:ids.room2,roomNumber:'350',roomTypeCode:'standard',roomTypeName:'스탠다드',elevatorZone:'C',dataStatus:'verified',stateVersion:3,occupied:false,cleaningRequired:true,candleCount:0,pinSyncStatus:'verified',allocationBlocked:true,allocationReady:false,reasonCodes:['CLEANING_REQUIRED']},{id:ids.room3,roomNumber:'516',roomTypeCode:'oceanPremium',roomTypeName:'파셜 오션뷰 프리미어',elevatorZone:'A',dataStatus:'verified',stateVersion:4,occupied:false,cleaningRequired:false,candleCount:0,pinSyncStatus:'verified',allocationBlocked:false,allocationReady:true,reasonCodes:[]},{id:ids.room4,roomNumber:'629',roomTypeCode:'oceanFamily',roomTypeName:'파셜 오션뷰 패밀리 투룸',elevatorZone:'C',dataStatus:'verification_required',stateVersion:5,occupied:false,cleaningRequired:false,candleCount:0,pinSyncStatus:'unconfigured',allocationBlocked:true,allocationReady:false,reasonCodes:['DATA_UNCONFIRMED']}];}
function attemptFixture(){return {attemptId:ids.attempt,cleaningTargetId:ids.target,assignmentId:ids.assignment,maidProfileId:ids.maid,assignmentRevision:2,executionVersion:3,status:'scheduled',startedAt:null,fieldCompletedAt:null,endedAt:null,effectiveAt:`${date}T09:00:00+09:00`,recordedAt:`${date}T09:00:00+09:00`};}
function submissionFixture({version=1,status='submitted',current=true}={}){return {id:ids.submission,attemptId:ids.attempt,version,status,submittedBy:ids.maid,submittedAt:`${date}T12:00:00+09:00`,currentRevision:version,current,photoCount:2,candleCount:0,bombReportId:null,bombDecision:null,inspectionDecision:null,inspectionReasonCode:null,decidedAt:null,photos:[{photoId:ids.photo1,targetPhotoSlotId:ids.slot1,slotKey:'entrance',label:'입구',displayOrder:0,required:true,photoVersion:1},{photoId:ids.photo2,targetPhotoSlotId:ids.slot2,slotKey:'bathroom',label:'욕실',displayOrder:1,required:true,photoVersion:1}],reviewContext:{cleaningTargetId:ids.target,cleaningKind:'checkout',roomNumber:'211',serviceDate:date,maidProfileId:ids.maid}};}
const singleSlot=(slotId,slotKey,displayOrder)=>({slotId,slotKey,required:true,displayOrder,maxPhotos:1,currentRevision:0,collectionRevision:null,photoCount:0,uploadStatus:'missing',photoId:null,photos:[]});
const collectionSlot=()=>({slotId:ids.slot3,slotKey:'extra-proof',required:false,displayOrder:2,maxPhotos:10,currentRevision:0,collectionRevision:0,photoCount:0,uploadStatus:'missing',photoId:null,photos:[]});
let currentRole='admin',assignments=[assignmentFixture()],attempt=attemptFixture(),photoSlots=[singleSlot(ids.slot1,'entry-storage',0),singleSlot(ids.slot2,'bath-wide',1),collectionSlot()],submissions=[],inspectionDecisions=[],changeRequests=[{requestId:ids.request,cleaningTargetId:ids.target,assignmentId:ids.assignment,maidProfileId:ids.maid,requestType:'cancel_assignment',reasonCode:'PERSONAL_REASON',reasonDetail:null,status:'pending',sourceAssignmentRevision:2,sourceTargetAssignmentVersion:3,requestedAt:`${date}T08:30:00+09:00`,decision:null,decisionReasonCode:null,decidedAt:null}],notifications=[{id:ids.notification,category:'assignment',title:'청소 배정 변경',body:'211호 최신 배정을 확인하세요.',roomId:ids.room,cleaningTargetId:ids.target,deepLink:{kind:'cleaningTarget',entityId:ids.target},groupId:null,requiresAction:true,readAt:null,resolvedAt:null,occurredAt:`${date}T09:00:00+09:00`}];
const historyItems=[{submissionId:ids.submission,attemptId:ids.attempt,cleaningTargetId:ids.target,roomId:ids.room,roomNumber:'211',roomTypeCode:'standard',roomTypeName:'스탠다드',performerProfileId:ids.maid,performerDisplayName:'QA 메이드 1',cleaningKind:'checkout',originalServiceDate:date,serviceDate:date,startedAt:`${date}T10:00:00+09:00`,fieldCompletedAt:`${date}T10:37:00+09:00`,submittedAt:`${date}T10:50:00+09:00`,inspectionStatus:'approved',decidedAt:`${date}T11:10:00+09:00`,photoCount:2,mediaAvailability:'available',expiresAt:`${tomorrowDate}T11:10:00+09:00`,baseFeeSnapshot:16000,earningTotalAmount:16000}];
const workWeek=(()=>{const d=new Date(`${date}T00:00:00Z`),day=d.getUTCDay(),offset=day===0?-6:1-day;d.setUTCDate(d.getUTCDate()+offset);return d.toISOString().slice(0,10);})();
const workHistoryItems=[{maidProfileId:ids.maid,maidDisplayName:'QA 메이드 1',maidDisplayNameSource:'current_profile',availabilitySubmittedAt:`${date}T09:00:00+09:00`,availabilityCurrentVersion:2,availabilityVersionCount:2,days:Array.from({length:7},(_,index)=>({date:new Date(new Date(`${workWeek}T00:00:00Z`).getTime()+index*86400000).toISOString().slice(0,10),availableSubmitted:index<5,assignmentNotified:index===0,fieldCompleted:index===0}))},{maidProfileId:ids.maid2,maidDisplayName:'QA 메이드 2',maidDisplayNameSource:'current_profile',availabilitySubmittedAt:null,availabilityCurrentVersion:null,availabilityVersionCount:0,days:Array.from({length:7},(_,index)=>({date:new Date(new Date(`${workWeek}T00:00:00Z`).getTime()+index*86400000).toISOString().slice(0,10),availableSubmitted:false,assignmentNotified:false,fieldCompleted:false}))}];
let forceNext=null,loseOncePath=null,failCollectionAfter=null,invalidCompletion=false,roomCandleCount=0,roomCandleVersion=1;
function resetMaid(){assignments=[assignmentFixture()];attempt=attemptFixture();photoSlots=[singleSlot(ids.slot1,'entry-storage',0),singleSlot(ids.slot2,'bath-wide',1),collectionSlot()];submissions=[];receipts.clear();forceNext=null;loseOncePath=null;invalidCompletion=false;roomCandleCount=0;roomCandleVersion=1;}
function json(route,value,status=200,headers={}){return route.fulfill({status,contentType:'application/json',headers:{'x-request-id':'qa-request-001',...headers},body:JSON.stringify(value)});}
await page.route('**/favicon.ico',route=>route.fulfill({status:204,body:''}));
await page.route('**/index.html*',route=>route.fulfill({status:200,contentType:'text/html',body:htmlWithReservationCalendar}));
let reasonContract='legacy';
await page.route(`${api}/**`,async route=>{
  const fixedMemoFixture=emptyRoomFixedMemoFixture(route,api);if(fixedMemoFixture)return fixedMemoFixture;

  const request=route.request(),url=new URL(request.url()),path=url.pathname.replace('/functions/v1/api',''),method=request.method(),key=request.headers()['idempotency-key']||null,buffer=request.postDataBuffer(),contentType=request.headers()['content-type']||'',payload=contentType.includes('application/json')&&buffer?.length?JSON.parse(buffer.toString()):buffer?.toString('base64')||null;
  requests.push({path,method,key,payload,url:request.url(),authorization:request.headers().authorization||''});
  if(method==='GET'&&path==='/openapi.json'){
    assert(!request.headers().authorization);
    if(reasonContract==='offline')return json(route,{},503);
    const type={properties:reasonContract==='written'?{reasonText:{type:'string',maxLength:500}}:{reasonCode:{type:'string'}}};
    return json(route,{paths:{'/v1/inspections/{submissionId}/reject':{post:{requestBody:{content:{'application/json':{schema:{$ref:'#/components/schemas/InspectionDecisionRequest'}}}}}}},components:{schemas:{InspectionDecisionRequest:type}}});
  }
  if(forceNext&&path===forceNext.path&&method===forceNext.method){const forced=forceNext;forceNext=null;return json(route,{error:{code:forced.code,message:'SAFE CONTRACT MESSAGE'},requestId:'qa-request-forced'},forced.status);}
  if(method==='POST'&&key&&receipts.has(key)){const receipt=receipts.get(key);assert.equal(receipt.path,path);assert.deepEqual(receipt.payload,payload);return json(route,receipt.value,receipt.status,{'idempotency-replayed':'true'});}
  const sendMutation=(value,status=200)=>{assert(key,`Missing Idempotency-Key for ${method} ${path}`);receipts.set(key,{path,payload,value,status});if(loseOncePath===path){loseOncePath=null;return route.abort('failed');}return json(route,value,status);};
  if(process.env.RMS_QA_SCOPE==='multi-room'){
    if(path==='/v1/assignments/commit-impact')return json(route,{impact:{serviceDate:date,impactFingerprint:'d'.repeat(64),committableDrafts:[],blockedDrafts:[],remainingUnassignedTargets:[]}});
    if(path==='/v1/reservations/cleaning-requests'&&method==='POST')return sendMutation({cleaningRequest:{...payload,id:payload.roomId,version:1,status:'created'}},201);
  }
  if(method==='POST'&&path==='/v1/assignments/'+ids.target+'/cancellation-requests'){
    assert.equal(currentRole,'maid');
    assert.deepEqual(payload,{expectedCurrentAssignmentId:ids.assignment,expectedAssignmentVersion:assignments[0].targetAssignmentVersion});
    const request={requestId:ids.request,assignmentId:ids.assignment,cleaningTargetId:ids.target,maidProfileId:ids.maid,
      requestType:'cancel_assignment',status:'pending',reasonCode:'OPERATIONAL_CHANGE',requestedAt:new Date().toISOString()};
    changeRequests=[request];return sendMutation(request);
  }
  if(method==='POST'&&path==='/v1/assignments/'+ids.target+'/cancel-no-show'){
    assert.equal(currentRole,'admin');
    assert.equal(payload.expectedCurrentAssignmentId,ids.assignment);assert.equal(payload.expectedAttemptId,ids.attempt);
    assert.equal(payload.reasonCode,'GUEST_NO_SHOW');assert.equal(payload.confirmed,true);
    assert.equal(payload.expectedAssignmentVersion,assignments[0].targetAssignmentVersion);
    assert.equal(payload.expectedExecutionVersion,attempt.executionVersion);
    assignments=assignments.filter(a=>a.cleaningTargetId!==ids.target);
    return sendMutation({status:'cancelled',assignmentId:ids.assignment,cleaningTargetId:ids.target,attemptId:ids.attempt,reasonCode:'GUEST_NO_SHOW'});
  }
  if(method==='GET'&&path.endsWith('/force-recall'))return json(route,{candidate:null});
  if(method==='POST'&&path==='/v1/attempts/current/batch'){
    const items=assignments.filter(a=>payload.assignmentIds.includes(a.assignmentId)).map(a=>{
      const current=a.assignmentId===ids.assignment2&&queueSlots.length?{...attempt,attemptId:queueAttemptId,assignmentId:ids.assignment2}:attempt;
      return {assignmentId:a.assignmentId,assignmentRevision:a.revision,attempt:current?.assignmentId===a.assignmentId?current:null};
    });
    return json(route,{items});
  }
  if(method==='GET'&&path==='/v1/assignments')return json(route,{assignments:currentRole==='maid'?assignments.filter(item=>item.maidProfileId===ids.maid&&item.notifiedAt&&item.isCurrent):assignments});
  if(method==='GET'&&path==='/v1/checkout-incidents')return json(route,{items:[],nextCursor:null});
  if(method==='GET'&&path===`/v1/rooms/${ids.room}`)return json(route,{room:{id:ids.room,roomNumber:'211',roomTypeCode:'standard',roomTypeName:'스탠다드',elevatorZone:'A',dataStatus:'verified',stateVersion:2,occupied:true,cleaningRequired:false,candleCount:0,pinSyncStatus:'verified',allocationBlocked:true,allocationReady:false,reasonCodes:['OCCUPIED']}});
  if(method==='GET'&&path===`/v1/rooms/${ids.room2}`)return json(route,{room:{id:ids.room2,roomNumber:'350',roomTypeCode:'standard',roomTypeName:'스탠다드',elevatorZone:'C',dataStatus:'verified',stateVersion:3,occupied:false,cleaningRequired:true,candleCount:0,pinSyncStatus:'verified',allocationBlocked:true,allocationReady:false,reasonCodes:['CLEANING_REQUIRED']}});
  if(method==='GET'&&path==='/v1/reservations/f0000000-0000-4000-8000-000000000001')return json(route,{reservation:{id:'f0000000-0000-4000-8000-000000000001',roomId:ids.room,checkInAt:`${date}T15:00:00+09:00`,checkOutAt:`${tomorrowDate}T11:00:00+09:00`,guestCount:2,guestName:guestSentinel,status:'active',version:1,actualCheckInAt:null,actualCheckoutAt:null}});
  if(method==='GET'&&path==='/v1/assignment-change-requests')return json(route,{requests:changeRequests.filter(item=>currentRole==='admin'||item.maidProfileId===ids.maid),nextCursor:null});
  if(method==='GET'&&path==='/v1/inspections')return json(route,{submissions:submissions.filter(item=>item.status==='submitted'&&item.current)});
  if(method==='GET'&&/^\/v1\/cleaning-history\/[^/]+$/.test(path))return json(route,{submission:submissions[0]||submissionFixture({status:'approved'})});
  if(method==='GET'&&path.startsWith('/v1/inspections/'))return submissions[0]?json(route,{submission:submissions[0]}):json(route,{error:{code:'ATTEMPT_NOT_FOUND',message:'없음'},requestId:'qa-request-001'},404);
  if(method==='POST'&&path.endsWith('/bomb-room-decision')){submissions[0].bombDecision=payload.decision;return sendMutation({decision:{decision:payload.decision}});}
  if(method==='GET'&&path==='/v1/attempts/current')return json(route,{attempt:url.searchParams.get('assignmentId')===ids.assignment2&&queueSlots.length?{...attempt,attemptId:queueAttemptId,assignmentId:ids.assignment2}:attempt});
  if(method==='GET'&&path===`/v1/attempts/${queueAttemptId}/photo-slots`)return json(route,{attemptId:queueAttemptId,assignmentId:ids.assignment2,assignmentRevision:2,slots:queueSlots});
  if(method==='GET'&&path===`/v1/attempts/${queueAttemptId}/submissions`)return json(route,{submissions:[]});
  if(method==='GET'&&path===`/v1/attempts/${ids.attemptOther}/photo-slots`)return json(route,{error:{code:'ATTEMPT_ACCESS_REQUIRED',message:'권한 없음'},requestId:'qa-request-403'},403);
  if(method==='GET'&&path===`/v1/attempts/${ids.attempt}/photo-slots`)return json(route,{attemptId:ids.attempt,assignmentId:ids.assignment,assignmentRevision:2,slots:photoSlots});
  if(method==='GET'&&path===`/v1/attempts/${ids.attempt}/submissions`)return json(route,{submissions});
        if(method==='POST'&&path.endsWith('/room-issues'))return sendMutation({roomIssue:{id:ids.room,attemptId:ids.attempt,evidenceCount:payload.evidencePhotoIds.length}});
  if(method==='POST'&&path.endsWith('/supplemental-room-issues/drafts'))return sendMutation({draft:{sourceSubmissionId:path.split('/')[4],clientReportId:payload.clientReportId,draftRevision:1,evidenceRevision:0}});
  if(method==='POST'&&path.endsWith('/supplemental-room-issues'))return sendMutation({report:{sourceSubmissionId:path.split('/')[4],clientReportId:payload.clientReportId}});
  if(method==='GET'&&path.includes('/supplemental-room-issues/drafts/')){
    const draft=[...receipts.values()].find(r=>r.path.endsWith('/supplemental-room-issues/drafts'));
    return json(route,{draft:{...draft.value.draft,memo:draft.payload.memo},evidence:[]});
  }
  if(method==='GET'&&path.endsWith('/supplemental-room-issues'))return json(route,{source:{sourceSubmissionId:path.split('/')[4],originalPerformerProfileId:ids.maid,sourceStatus:'submitted',ownership:currentRole==='admin'?'admin':'original_performer'},reports:[]});
  if(method==='GET'&&path==='/v1/rooms/candles')return json(route,{items:[{roomId:ids.room,roomNumber:'211',count:roomCandleCount,roomStateVersion:roomCandleVersion}],nextCursor:null});
  if(method==='POST'&&path===`/v1/rooms/${ids.room}/candles`){assert.equal(payload.expectedRoomVersion,roomCandleVersion);roomCandleCount=payload.count;roomCandleVersion++;return sendMutation({room:{id:ids.room,candleCount:roomCandleCount,stateVersion:roomCandleVersion}});}
  if(method==='GET'&&path.endsWith('/reports'))return json(route,{roomId:ids.room,items:[],nextCursor:null});
  if(method==='GET'&&path.startsWith('/v1/assignments/')&&path.endsWith('/history'))return json(route,{assignments});
  if(method==='GET'&&path==='/v1/cleaning-history')return json(route,{date,fromDate:new Date(new Date(`${date}T00:00:00Z`).getTime()-6*86400000).toISOString().slice(0,10),toDate:date,items:currentRole==='maid'?historyItems.filter(item=>item.performerProfileId===ids.maid):historyItems,nextCursor:null});
  if(method==='GET'&&path==='/v1/work-history'){const visible=currentRole==='maid'?workHistoryItems.filter(item=>item.maidProfileId===ids.maid):workHistoryItems,summary={maidCount:visible.length,availabilityMaidCount:visible.filter(item=>item.days.some(day=>day.availableSubmitted)).length,availabilityDayCount:visible.reduce((sum,item)=>sum+item.days.filter(day=>day.availableSubmitted).length,0),notifiedMaidCount:visible.filter(item=>item.days.some(day=>day.assignmentNotified)).length,notifiedDayCount:visible.reduce((sum,item)=>sum+item.days.filter(day=>day.assignmentNotified).length,0),fieldCompletedMaidCount:visible.filter(item=>item.days.some(day=>day.fieldCompleted)).length,fieldCompletedDayCount:visible.reduce((sum,item)=>sum+item.days.filter(day=>day.fieldCompleted).length,0)};return json(route,{weekStart:workWeek,weekEnd:new Date(new Date(`${workWeek}T00:00:00Z`).getTime()+6*86400000).toISOString().slice(0,10),timezone:'Asia/Seoul',summary,items:visible,nextCursor:null});}
  if(method==='POST'&&path===`/v1/rooms/${ids.room}/pin/reveal`){assert.deepEqual(payload,currentRole==='maid'?{assignmentId:ids.assignment}:{});if(pinDelay)await pinDelay;return json(route,{pin:{roomId:ids.room,credential:`211-${pinSentinel}`,pinVersion,clearAfterSeconds:30,expiresAt:new Date(Date.now()+30000).toISOString()}});}
  if(method==='POST'&&path===`/v1/rooms/${ids.room4}/pin-changes/prepare`)return sendMutation({change:{leaseId:'b0000000-0000-4000-8000-000000000004',roomId:ids.room4,currentPinVersion:0,proposedPinVersion:1,status:'prepared',expiresAt:new Date(Date.now()+300000).toISOString()}},201);
  if(method==='POST'&&path===`/v1/rooms/${ids.room4}/pin-changes/b0000000-0000-4000-8000-000000000004/confirm`)return sendMutation({change:{leaseId:'b0000000-0000-4000-8000-000000000004',roomId:ids.room4,pinVersion:1,status:'confirmed',confirmedAt:new Date().toISOString()}});
  if(method==='GET'&&path==='/v1/assignments/commit-impact'){
    const drafts=assignments.filter(item=>!item.notifiedAt);return json(route,{impact:{serviceDate:date,impactFingerprint:'a'.repeat(64),committableDrafts:drafts.map(item=>({...item,roomId:item.roomId,roomNumber:item.roomNumber,expectedAvailabilityVersion:5})),blockedDrafts:[],remainingUnassignedTargets:assignments.some(item=>item.cleaningTargetId===ids.target2)?[]:[{cleaningTargetId:ids.target2,roomId:ids.room2,roomNumber:'350',targetAssignmentVersion:1,serviceDate:date}]}});
  }
  if(method==='GET'&&path==='/v1/attempts/lifecycle-impact')return json(route,{attempt,capability:null,profileStatus:'active',profileVersion:4,targetAssignmentVersion:3});
  if(method==='GET'&&path==='/v1/notifications')return json(route,{notifications,nextCursor:null});
  if(method==='GET'&&path.startsWith('/v1/photos/'))return route.fulfill({status:200,contentType:'image/png',headers:{'x-request-id':'qa-photo-001'},body:fixtureImage});
  if(method==='GET'&&path==='/v1/room-types')return json(route,{items:[
    {id:'11000000-0000-4000-8000-000000000001',code:'standard',displayName:'스탠다드',baseCleaningFee:16000,baseOccupancy:2,maxOccupancy:3,active:true,version:1,roomCount:2},
    {id:'11000000-0000-4000-8000-000000000002',code:'oceanPremium',displayName:'파셜 오션뷰 프리미어',baseCleaningFee:20000,baseOccupancy:2,maxOccupancy:3,active:true,version:1,roomCount:1},
    {id:'11000000-0000-4000-8000-000000000003',code:'oceanFamily',displayName:'파셜 오션뷰 패밀리 투룸',baseCleaningFee:24000,baseOccupancy:4,maxOccupancy:6,active:true,version:1,roomCount:1},
  ]});
  if(method==='GET'&&path==='/v1/rooms')return json(route,{rooms:roomFixtures()});
  if(method==='GET'&&path==='/v1/reservations'){
    const roomId=url.searchParams.get('roomId'),roomReservations=roomId===ids.room?[{id:'f0000000-0000-4000-8000-000000000001',roomId:ids.room,checkInAt:`${date}T15:00:00+09:00`,checkOutAt:`${tomorrowDate}T11:00:00+09:00`,guestCount:2,status:'active',version:1,actualCheckInAt:null,actualCheckoutAt:null},{id:'f0000000-0000-4000-8000-000000000002',roomId:ids.room,checkInAt:`${afterTomorrowDate}T16:00:00+09:00`,checkOutAt:`${new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(Date.now()+259200000))}T11:00:00+09:00`,guestCount:1,status:'active',version:1,actualCheckInAt:null,actualCheckoutAt:null}]:[];
    return json(route,{reservations:roomReservations});
  }
  if(method==='POST'&&path==='/v1/reservations/bookability/preview'){assert(payload.guestCount==null||(Number.isInteger(payload.guestCount)&&payload.guestCount>=1));return json(route,{preview:{reservationType:payload.reservationType,checkInAt:payload.checkInAt,checkOutAt:payload.checkOutAt,guestCount:payload.guestCount,excludeReservationId:payload.excludeReservationId,evaluatedAt:`${date}T10:00:00+09:00`,candidates:roomFixtures().map(room=>({roomId:room.id,roomNumber:room.roomNumber,roomTypeId:'11000000-0000-4000-8000-000000000001',roomStateVersion:room.stateVersion,intervalBookable:true,checkInReady:room.allocationReady,reasonCodes:room.reasonCodes,evaluatedAt:`${date}T10:00:00+09:00`})),commitAuthority:'CREATE_OR_CHANGE_REVALIDATES'}});}
  if(method==='GET'&&path==='/v1/accounts')return json(route,{accounts:[{profileId:ids.maid,displayName:'QA 메이드 1',role:'maid',status:'active'},{profileId:ids.maid2,displayName:'QA 메이드 2',role:'maid',status:'active'}]});
  if(method==='GET'&&path==='/v1/availability/candidates')return json(route,{candidates:[{workDate:url.searchParams.get('workDate'),weekStart:workWeek,availabilityVersion:1,maidProfileId:ids.maid2,displayName:'QA 메이드 2'}]});
  if(method==='GET'&&path.startsWith('/v1/availability'))return json(route,{availability:[],changeRequests:[]});
  if(method==='POST'&&path==='/v1/assignments/preview')return json(route,{serviceDate:date,previewSeed:'qa-seed',durationPolicy:{},decisionReady:true,inputFingerprint:'b'.repeat(64),fixedAssignments:[],proposedAssignments:[{cleaningTargetId:ids.target2,roomId:ids.room2,roomNumber:'212',roomTypeCode:'standard',elevatorZone:'A',maidProfileId:ids.maid2,maidDisplayName:'QA 메이드 2',proposedSequenceNumber:1,serviceDate:date,expectedAssignmentVersion:1,expectedAvailabilityVersion:5,feeSnapshot:20000,durationMinutes:null,availableFrom:`${date}T11:00:00+09:00`,dueAt:null}],remainingUnassignedTargets:[],blockedTargets:[],maidSummaries:[],objectiveScore:{completedTargetCount:1,feeSpread:0,feeDeviation:'0',routeScore:{zoneChanges:0,roomDistance:0}}});
  if(method==='POST'&&path==='/v1/assignments/drafts'){assert.equal(payload.expectedAssignmentVersion,1);const draft=assignmentFixture({id:ids.assignment2,target:ids.target2,roomId:ids.room2,room:'212',maid:ids.maid2,maidName:'QA 메이드 2',version:2,notified:false});assignments.push(draft);return sendMutation({assignment:process.env.RMS_QA_SCOPE==='notice-stale'?{...draft,targetAssignmentVersion:1}:draft},201);}
  if(method==='POST'&&path==='/v1/assignments/commit'){assert.equal(payload.expectedImpactFingerprint,'a'.repeat(64));assert.equal(payload.items[0].expectedAvailabilityVersion,5);assignments=assignments.map(item=>item.assignmentId===ids.assignment2?{...item,notifiedAt:`${date}T09:30:00+09:00`}:item);return sendMutation({result:{serviceDate:date,impactFingerprint:'a'.repeat(64),notifiedAssignments:[assignments.find(item=>item.assignmentId===ids.assignment2)],remainingDrafts:[],blockedDrafts:[],unassignedTargets:[]}});}
  if(method==='POST'&&path.endsWith('/change')){const index=assignments.findIndex(item=>item.cleaningTargetId===ids.target);assert.equal(payload.expectedAssignmentVersion,assignments[index].targetAssignmentVersion);assignments[index]={...assignments[index],maidProfileId:payload.maidProfileId,maidDisplayName:'QA 메이드 2',sequenceNumber:payload.sequenceNumber,targetAssignmentVersion:assignments[index].targetAssignmentVersion+1};return sendMutation(assignments[index]);}
  if(method==='POST'&&path.endsWith('/unassign')){const found=assignments.find(item=>item.cleaningTargetId===ids.target2);assignments=assignments.filter(item=>item.cleaningTargetId!==ids.target2);return sendMutation(found);}
  if(method==='POST'&&path.includes('/assignment-change-requests/')&&path.endsWith('/decision')){changeRequests=changeRequests.map(item=>item.requestId===ids.request?{...item,status:payload.decision,decision:payload.decision,decisionReasonCode:payload.reasonCode,decidedAt:`${date}T10:00:00+09:00`}:item);return sendMutation(changeRequests[0]);}
  if(method==='POST'&&path.endsWith('/start-with-lease')){
    assert.equal(payload.expectedExecutionVersion,attempt.executionVersion);
    if(assignments[0]?.noShowCancellation){
      const row=assignments[0];
      row.targetStatus=row.attemptStatus='in_progress';
      row.targetAssignmentVersion++;
      row.noShowCancellation.executionVersion=attempt.executionVersion+1;
    }
    attempt={...attempt,status:'in_progress',executionVersion:attempt.executionVersion+1,startedAt:`${date}T11:00:00+09:00`};return sendMutation({attempt,lease:{leaseId:'b0000000-0000-4000-8000-000000000001',version:1,attemptId:ids.attempt,assignmentId:ids.assignment,assignmentRevision:2,issuedAt:`${date}T11:00:00+09:00`,expiresAt:`${date}T13:00:00+09:00`,metadataExpiresAt:`${date}T13:00:00+09:00`,allowedActions:['complete_field_work']},serverTime:`${date}T11:00:00+09:00`});}
  if(method==='POST'&&path.endsWith('/complete-field-work')){assert.equal(attempt.status,'in_progress');assert.deepEqual(payload,{expectedExecutionVersion:attempt.executionVersion,expectedAssignmentId:ids.assignment,expectedAssignmentRevision:attempt.assignmentRevision});if(invalidCompletion)return sendMutation({attempt:null});attempt={...attempt,status:'field_completed',executionVersion:attempt.executionVersion+1,fieldCompletedAt:`${date}T11:37:00+09:00`};return sendMutation({attempt});}
  if(method==='POST'&&path==='/v1/offline-events'){assert(payload.leaseId);assert(Number.isInteger(payload.serverOffsetMs));attempt={...attempt,status:'field_completed',executionVersion:attempt.executionVersion+1,fieldCompletedAt:`${date}T11:37:00+09:00`};return sendMutation({outcome:'applied',eventId:payload.eventId,attempt,receivedAt:new Date().toISOString(),metadataExpiresAt:new Date().toISOString()});}
  if(method==='POST'&&path.includes('/photo-slots/')&&path.includes('/photos/')&&path.endsWith('/upload')){if(uploadDelay){uploadsActive++;maxUploadsActive=Math.max(maxUploadsActive,uploadsActive);await new Promise(resolve=>setTimeout(resolve,uploadDelay));uploadsActive--;}if(failCollectionAfter!==null){if(failCollectionAfter===0){failCollectionAfter=null;return json(route,{error:{code:'UPLOAD_STORAGE_FAILED',message:'SAFE UPLOAD FAILURE'},requestId:'qa-upload-failure'},503);}failCollectionAfter--;}const parts=path.split('/'),slotId=parts[parts.indexOf('photo-slots')+1],photoItemId=parts.at(-2),slot=(path.includes(queueAttemptId)?queueSlots:photoSlots).find(item=>item.slotId===slotId);assert(slot);assert.equal(url.searchParams.get('expectedCollectionRevision'),String(slot.collectionRevision));assert.equal(url.searchParams.get('expectedItemRevision'),'0');const position=slot.photos.length,photoId=slot.slotKey==='extra-proof'?(position===0?ids.photo3:position===1?ids.photo4:`70000000-0000-4000-8000-${String(position+3).padStart(12,'0')}`):`71000000-0000-4000-8000-${String((path.includes(queueAttemptId)?10:photoSlots.indexOf(slot))*100+position+1).padStart(12,'0')}`;slot.collectionRevision+=1;slot.photoCount+=1;slot.uploadStatus='verified';slot.photos.push({photoItemId,itemRevision:1,displayOrder:position,photoId,photoVersion:1,uploadStatus:'verified',retentionPolicy:'cleaning_submission',retentionStartsAt:null,expiresAt:null,purgedAt:null,mediaAvailability:'available'});return sendMutation({operationId:crypto.randomUUID(),objectId:crypto.randomUUID(),attemptId:ids.attempt,targetSlotId:slotId,photoItemId,status:'accepted',leaseVersion:1,leaseExpiresAt:null,photoId,photoVersion:1,collectionRevision:slot.collectionRevision,itemRevision:1,uploadedAt:`${date}T11:45:00+09:00`,purgeAfter:null,expiresAt:null,retentionPolicy:'cleaning_submission',retentionStartsAt:null,purgedAt:null,compensationAllowed:false,quotaWarning:false});}
  if(method==='DELETE'&&path.includes('/photo-slots/')&&path.includes('/photos/')){const parts=path.split('/'),slotId=parts[parts.indexOf('photo-slots')+1],photoItemId=parts.at(-1),slot=photoSlots.find(item=>item.slotId===slotId),item=slot?.photos.find(photo=>photo.photoItemId===photoItemId);assert(slot&&item);assert.equal(url.searchParams.get('expectedCollectionRevision'),String(slot.collectionRevision));assert.equal(url.searchParams.get('expectedItemRevision'),String(item.itemRevision));slot.photos=slot.photos.filter(photo=>photo.photoItemId!==photoItemId).map((photo,index)=>({...photo,displayOrder:index}));slot.collectionRevision+=1;slot.photoCount=slot.photos.length;slot.uploadStatus=slot.photoCount?'verified':'missing';return sendMutation({attemptId:ids.attempt,targetSlotId:slotId,photoItemId,collectionRevision:slot.collectionRevision,itemRevision:item.itemRevision+1,deleted:true});}
  if(method==='POST'&&path.includes('/photo-slots/')&&!path.includes('/photos/')&&path.endsWith('/upload')){const slotId=path.split('/').at(-2),slot=photoSlots.find(item=>item.slotId===slotId),photoId=slotId===ids.slot1?ids.photo1:ids.photo2;assert.equal(url.searchParams.get('expectedPhotoRevision'),String(slot.currentRevision));Object.assign(slot,{currentRevision:slot.currentRevision+1,photoCount:1,uploadStatus:'verified',photoId});return sendMutation({operationId:'c0000000-0000-4000-8000-000000000001',objectId:'d0000000-0000-4000-8000-000000000001',attemptId:ids.attempt,targetSlotId:slotId,photoItemId:null,status:'accepted',leaseVersion:1,leaseExpiresAt:null,photoId,photoVersion:slot.currentRevision,collectionRevision:null,itemRevision:null,uploadedAt:`${date}T11:45:00+09:00`,purgeAfter:`${date}T11:45:00+09:00`,expiresAt:`${date}T11:45:00+09:00`,retentionPolicy:'cleaning_submission',retentionStartsAt:null,purgedAt:null,compensationAllowed:false,quotaWarning:false});}
  if(method==='POST'&&path.endsWith('/submissions')){assert(attempt.fieldCompletedAt,'submission must follow confirmed field completion');assert(['field_completed','upload_pending','rejected','submitted'].includes(attempt.status));assert.equal(payload.expectedRevision,submissions[0]?.currentRevision||0);assert(payload.clientSubmissionId);submissions=[{...submissionFixture({version:(submissions[0]?.version||0)+1}),candleCount:payload.candleCount}];attempt={...attempt,status:'submitted',executionVersion:attempt.executionVersion+1};return sendMutation({submission:submissions[0]},201);}
  if(method==='POST'&&path.endsWith('/approve')){inspectionDecisions.push('approved');submissions=[{...submissions[0],status:'approved',inspectionDecision:'approved'}];return sendMutation({inspection:{submissionId:ids.submission,decisionId:'e0000000-0000-4000-8000-000000000001',decision:'approved',reasonCode:payload.reasonCode,decidedAt:`${date}T12:10:00+09:00`,earningId:null,recleanTargetId:null,recleanAssignmentId:null}});}
  if(method==='POST'&&path.endsWith('/reject')){inspectionDecisions.push('rejected');submissions=[{...submissions[0],status:'rejected',inspectionDecision:'rejected',inspectionReasonCode:payload.reasonCode,inspectionReasonText:payload.reasonText??null}];return sendMutation({inspection:{submissionId:ids.submission,decisionId:'e0000000-0000-4000-8000-000000000002',decision:'rejected',reasonCode:payload.reasonCode,decidedAt:`${date}T12:10:00+09:00`,earningId:null,recleanTargetId:ids.target2,recleanAssignmentId:null}});}
  if(method==='POST'&&path.endsWith('/read')){notifications=notifications.map(item=>item.id===ids.notification?{...item,readAt:`${date}T10:00:00+09:00`}:item);return sendMutation({notification:notifications[0]});}
  if(method==='POST')return sendMutation({});
  return json(route,{});
});

const click=action=>page.locator(`[data-action="${action}"]:visible`).first().click();
async function settled(){await page.waitForFunction(()=>!window.__cleaningQA.get().busy);}
async function setup(role,{expand=true}={}){currentRole=role;await page.goto(`${origin}/index.html`);await page.evaluate(role=>window.__cleaningQA.setup(role),role);await page.waitForFunction(()=>window.__cleaningQA.get().status==='ready');if(role==='maid'&&expand){for(const toggle of await page.locator('[data-action="cleaning-maid-room-toggle"]').all())await toggle.click();await page.locator('[data-cleaning-assignment]').first().waitFor();}}
const passed=[];
console.log('[qa] cleaning API browser regression');
try{
  if(process.env.RMS_QA_SCOPE==='board-layout'){
    changeRequests=[];assignments=[];
    await page.route('**/assignments/commit-impact?*',route=>json(route,{impact:{serviceDate:date,impactFingerprint:'a'.repeat(64),committableDrafts:[],blockedDrafts:[],remainingUnassignedTargets:[]}}));
    await setup('admin');
    const widths=[320,360,375,390,412,768,1024,1440];
    const checkBoard=async(label)=>{
      for(const width of widths){
        await page.setViewportSize({width,height:860});
        await page.locator('.cl-board').waitFor();
        await page.evaluate(async()=>{await document.fonts.ready;await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));});
        const result=await page.locator('.cl-board').evaluate(b=>{
          const buttons=[...b.querySelectorAll('.cl-actions > button')];
          const wide=[...b.querySelectorAll('.cl-tools button,.cl-actions button,.cl-counts button,.assignment-type-filter,.assignment-type-filters')].filter(e=>e.scrollWidth>e.clientWidth+1||e.getBoundingClientRect().right>innerWidth+1).map(e=>e.innerText);
          return {wide,row:new Set(buttons.map(e=>e.offsetTop)).size,small:buttons.filter(e=>e.offsetHeight<44).length,actions:buttons.map(e=>e.dataset.action),overflow:document.documentElement.scrollWidth>innerWidth};
        });
        console.log(label,width,JSON.stringify(result));
        assert.deepEqual(result,{wide:[],row:1,small:0,actions:['cleaning-add-review','cleaning-preview','cleaning-save-notify'],overflow:false});
        if([360,390,1440].includes(width))await page.screenshot({path:'WIREFRAME/QA/screenshots/layout-'+label+'-'+width+'.png'});
      }
    };
    await page.locator('.cl-empty').waitFor();await checkBoard('empty');
    assert.equal(await page.locator('.cl-types').count(),0);
    assert(await page.locator('.cl-empty').evaluate(e=>e.offsetWidth>e.closest('tr').offsetWidth*.95));
    await page.locator('[data-tab="assignment-tomorrow"]').click();await settled();
    await page.locator('[data-tab="assignment-tomorrow"][aria-selected="true"]').waitFor();await checkBoard('tomorrow');
    await page.unroute('**/assignments/commit-impact?*');
    assignments=[assignmentFixture()];await setup('admin');await checkBoard('rows');
    await page.locator('.cl-types [data-type="premium"]').click();await page.locator('[data-cl-reset]').click();
    await page.locator('[data-assignment-target]').first().waitFor();
    await click('cleaning-preview');await settled();await page.locator('[data-action="cleaning-preview-clear"]').waitFor();await checkBoard('preview');
    await click('cleaning-preview-clear');await settled();
    assert.deepEqual(pageErrors,[]);assert.deepEqual(consoleProblems,[]);
    console.log('PASS board layout, empty, next day, filters, preview');await browser.close();process.exit(0);
  }
  if(process.env.RMS_QA_SCOPE==='maid-receipt39'){
    const completion={revision:1,canEdit:true,editableUntil:tomorrowDate+'T00:00:00+09:00'};
    Object.assign(historyItems[0],{completion});
    Object.assign(assignments[0],{attemptStatus:'approved',submissionStatus:'approved'});
    Object.assign(attempt,{status:'approved',fieldCompletedAt:historyItems[0].fieldCompletedAt});
    submissions=[{...submissionFixture({status:'approved'}),inspectionReasonCode:'FINAL_SUBMISSION',performerProfileId:ids.maid,roomIssues:[{memo:'[시설] 창문을 열어 두었어요. 입실 전 확인 부탁드려요.',evidencePhotoIds:[]}],completion}];
    const shot=async key=>{for(const width of [360,390,768,1440]){
      await page.setViewportSize({width,height:900});
      await page.waitForTimeout(120);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
      if([390,1440].includes(width))await page.screenshot({path:resolve('WIREFRAME/QA/screenshots/'+key+'-'+width+'.png')});
    }};
    await setup('maid',{expand:false});await page.locator('[data-revise-attempt]').waitFor();
    await shot('maid-short');
    await click('cleaning-maid-room-toggle');
    await page.locator('.maid-receipt-card .maid-issue-note').waitFor();
    await shot('maid-receipt');
    await page.locator('[data-revise-attempt]').click();await page.locator('#history-edit').waitFor();
    assert.equal(await page.locator('[data-revision-tag="시설"]').getAttribute('aria-pressed'),'true');
    await page.locator('[data-revision-tag="분실물"]').click();
    assert.equal(await page.locator('[data-revision-tag="분실물"]').getAttribute('aria-pressed'),'true');
    await shot('maid-editor');
    await page.keyboard.press('Escape');await shot('maid-proof');
    await setup('maid',{expand:false});await page.locator('[data-revise-attempt]').waitFor();
    submissions[0].completion={...completion,canEdit:false};
    await page.locator('[data-revise-attempt]').click();await page.locator('.maid-receipt-head').waitFor();
    await settled();assert.equal(await page.locator('#history-edit').count(),0);
    historyItems[0].completion={...completion,canEdit:false};
    await setup('maid',{expand:false});await page.locator('.maid-receipt-card').waitFor();
    assert.equal(await page.locator('[data-revise-attempt]').count(),0);
    assert.deepEqual(pageErrors,[]);console.log('PASS maid receipt own submission, denied revision, memo and shortcut 360 390 768 1440');process.exitCode=0;await browser.close();process.exit();
  }
  if(['maid-layout','admin-ledger'].includes(process.env.RMS_QA_SCOPE)){
    // 합성 자료만 사용한다. 금액과 호실, 사진은 데모 값이다.
    const cycle={maidProfileId:ids.maid,maidDisplayName:'QA 메이드 1',totalAmount:67000,payableAmount:67000,itemCount:1,adjustmentCount:1,adjustmentAmount:3000,carryInAmount:0,lateEarningAmount:0,status:'open',baseAmount:52000,bombAmount:12000};
    await page.route(api+'/v1/payroll?*',r=>json(r,{payroll:[{...cycle,items:[{earnedOn:date}],weekStart:new URL(r.request().url()).searchParams.get('weekStart')},...(currentRole==='admin'?[{...cycle,maidProfileId:ids.maid2,weekStart:new URL(r.request().url()).searchParams.get('weekStart'),itemCount:0,items:[],totalAmount:-5000,payableAmount:-5000,adjustmentAmount:-5000}]:[])],nextCursor:null}));
    Object.assign(cycle,{accrualAmount:67000,expectedAmount:67000,pendingAmount:0,pendingCount:0});
    await page.route(api+'/v1/payroll/remittance-markers?*',r=>{const weekStart=new URL(r.request().url()).searchParams.get('weekStart');return json(r,{weekStart,markers:new URL(r.request().url()).searchParams.get('maidProfileIds').split(',').map(maidProfileId=>({weekStart,maidProfileId,version:1,marked:false,canSet:false,canClear:false,canReconfirm:false,needsReconfirmation:false,basisFingerprint:'a'.repeat(64)}))})});
    await page.route(api+'/v1/payroll/entries?*',r=>json(r,{entries:new URL(r.request().url()).searchParams.get('kind')==='adjustments'?[{id:'1',amount:3000,reasonCode:'MANUAL_PAYROLL_ADDITION',reason:'QA-HIDDEN-REASON',createdAt:date+'T11:00:00+09:00'}]:[],nextCursor:null}));
    await page.route(api+'/v1/payroll/work-details?*',r=>{const q=new URL(r.request().url()).searchParams,kind=q.get('kind');return json(r,{weekStart:q.get('weekStart'),maidProfileId:ids.maid,kind,summary:cycle,entries:kind==='earnings'?[{earningId:'earning',roomNumber:'211',cleaningKind:'checkout',roomTypeName:'스탠다드',entryDate:date,baseAmount:52000,bombRoomBonus:12000,totalAmount:64000}]:[],nextCursor:null})});
    await page.route(api+'/v1/complaints?*',r=>json(r,{complaints:[{id:'complaint',maidProfileId:ids.maid,status:'closed',currentDecision:{penaltyScore:4}}],nextCursor:null}));
    const nav=async view=>page.locator('[data-action="nav"][data-view="'+view+'"]:visible').first().click();
    const shot=async name=>{
      for(const width of [360,390,768,1440]){
        await page.setViewportSize({width,height:900});
        await page.evaluate(()=>document.getElementById('toast-region').replaceChildren());
        await page.waitForTimeout(90);
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+width);
        if(name==='pay')assert(await page.locator('[data-action="refresh-live-payroll"]').isVisible());
        if(width===390)await page.screenshot({path:'WIREFRAME/QA/screenshots/v32-maid-'+name+'.png'});
      }
      await page.setViewportSize({width:390,height:900});
    };
    if(process.env.RMS_QA_SCOPE==='admin-ledger'){

    const manual=[];
    await page.route(api+'/v1/complaints/manual-penalties',r=>{
      const body=r.request().postDataJSON();manual.push(body);
      return json(r,{complaint:{id:'review',category:'manual_penalty',maidProfileId:body.maidProfileId,reason:body.reason,currentDecision:{penaltyScore:body.penaltyScore}}});
    });
    const adminHtml=htmlWithReservationCalendar
      .replace('featureFlags:{optionalCleaningWorkflow:true','featureFlags:{manualPenalties:true,optionalCleaningWorkflow:true')
      .replace("user:{profileId:'"+ids.maid+"',displayName:'QA 계정'","user:{profileId:'10000000-0000-4000-8000-000000000099',displayName:'QA 관리자'");
    await page.route('**/index.html*',route=>route.fulfill({status:200,contentType:'text/html',body:adminHtml}));
    await setup('admin');
    await nav('more');await page.locator('.settings-grid').first().waitFor();
    assert.equal(await page.locator('[data-action="live-room-export"]:visible,[data-action="bomb-archive"]:visible').count(),0);
    await nav('maids');
    const week=page.locator('[data-admin-week]');
    await week.waitFor();
    await week.fill('2026-11-15');await week.press('Tab');
    await page.waitForFunction(()=>document.querySelector('[data-admin-week]')?.value==='2026-11-09');
    for(const width of [360,390,768,1440]){
      await page.setViewportSize({width,height:900});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'week'+width);
    }

    const inspectOps=async name=>{
      for(const width of [360,390,768,1440]){
        await page.setViewportSize({width,height:900});
        await settled();
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+width);
        const dialog=page.getByRole('dialog').first();
        if(await dialog.isVisible())assert(await dialog.evaluate(el=>el.scrollWidth<=el.clientWidth+1),name+' modal '+width);
        if(width===390||width===1440)await page.screenshot({path:'WIREFRAME/QA/screenshots/v39-'+name+'-'+width+'.png'});
      }
    };
    await page.locator('[data-action="live-maid-detail"][data-id="'+ids.maid+'"]').click();
    await page.locator('[data-action="profile-cleanings"]').waitFor();
    assert.equal(await page.getByText('근무 기록 보기').count(),0);
    await inspectOps('personal');
    await click('profile-cleanings');
    await page.locator('[data-jr-room]').first().waitFor();
    assert.equal(await page.locator('#archive-filters [name=maidProfileId]').inputValue(),ids.maid);
    const filters=new URL(requests.filter(r=>r.path==='/v1/cleaning-history').at(-1).url).searchParams;
    assert.equal(filters.get('maidProfileId'),ids.maid);
    assert.equal(Date.parse(filters.get('toDate'))-Date.parse(filters.get('fromDate')),6*86400000);
    await click('live-cleaning-history-detail');await click('submission-week-pay');
    await page.locator('.slip-math').waitFor();
    assert.match(await page.locator('.slip-math').innerText(),/52,000/);
    assert.match(await page.locator('.slip-math').innerText(),/12,000/);
    assert.match(await page.locator('.slip-math').innerText(),/3,000/);
    await inspectOps('paydetail');
    await nav('maids');
    await page.locator('[data-tab="workforce"]').first().click();
    await page.locator('[data-action="live-maid-detail"][data-id="'+ids.maid+'"]').click();
    await click('profile-feedback');
    await page.route(api+'/v1/complaints/sources?*',r=>json(r,{items:[{workDate:new URL(r.request().url()).searchParams.get('workDate'),inspectionDecisionId:'inspection-1',roomNumber:'211',maidProfileId:ids.maid,sourceKind:'original',inspectionOutcome:'approved'}],nextAfterDecisionId:null}));
    const feedbackRow=page.locator('[data-feedback-person="'+ids.maid+'"]');
    await feedbackRow.waitFor();
    assert.match(await feedbackRow.innerText(),/벌점 4점/);await inspectOps('feedback');
    await click('live-manual-penalty-open');
    assert.equal(await page.locator('#manual-penalty-score').inputValue(),'0');
    await inspectOps('new-feedback');
    await page.locator('#manual-penalty-reason').fill('메모 유지');
    await page.locator('#ops-feedback-kind').selectOption('complaint');
    await page.locator('#live-complaint-earning:not(:disabled)').waitFor();
    assert.equal(await page.locator('#live-complaint-earning').inputValue(),'inspection-1');
    await inspectOps('complaint');
    await page.locator('#ops-feedback-kind').selectOption('manual');
    assert.equal(await page.locator('#manual-penalty-reason').inputValue(),'메모 유지');
    await page.locator('#manual-penalty-maid').selectOption(ids.maid);
    await page.locator('[data-action="live-manual-penalty-save"]').evaluate(e=>{e.click();e.click();});
    await page.locator('#ops-feedback-popup').waitFor({state:'hidden'});
    assert.deepEqual(manual,[{maidProfileId:ids.maid,penaltyScore:0,reason:'메모 유지',expectedVersion:0}]);
    await page.locator('[data-tab="pay"]').first().click();
    await page.locator('[data-action="live-payroll-addition-open"]').waitFor();
    for(const width of [360,390,768,1440]){
      await page.setViewportSize({width,height:900});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'pay'+width);
    }
    await page.route(api+'/v1/payroll/adjustment-book?*',r=>json(r,{adjustmentBook:{maidProfileId:ids.maid,weekStart:new URL(r.request().url()).searchParams.get('weekStart'),currentBookVersion:4}}));
    const deductions=[];
    await page.route(api+'/v1/payroll/adjustments/corrections',async r=>{
      const body=r.request().postDataJSON();deductions.push(body);
      return json(r,{adjustment:{adjustmentId:'correction',maidProfileId:ids.maid,amount:body.amount,correctionOfEarningId:body.sourceEarningId,bookVersion:5}});
    });
    await page.setViewportSize({width:390,height:900});
    assert.equal(await page.locator('.w-total strong').innerText(),'67,000원');
    assert.match(await page.locator('.w-list').innerText(),/정산 잔액/);
    await page.locator('.w-panel').screenshot({path:'WIREFRAME/QA/screenshots/v38-pay-390.png'});
    await click('live-payroll-addition-open');
    await page.locator('#pay-add-maid').selectOption(ids.maid);
    await page.locator('#pay-add-amount').fill('2000');
    assert.match(await page.locator('.pay-preview').innerText(),/69,000/);
    await page.locator('#pay-add-choice').selectOption('correction');
    await page.locator('#pay-source option').nth(1).waitFor({state:'attached'});
    assert.equal(await page.locator('#pay-add-amount').inputValue(),'');
    await page.locator('#pay-add-amount').fill('1000');
    assert.match(await page.locator('.pay-preview').innerText(),/66,000/);
    for(const width of [360,390,768,1440]){
      await page.setViewportSize({width,height:880});
      assert(await page.getByRole('dialog').evaluate(e=>e.scrollWidth<=e.clientWidth+1));
      if(width===390)await page.getByRole('dialog').screenshot({path:'WIREFRAME/QA/screenshots/v38-adjust-390.png'});
    }
    await page.locator('#pay-add-amount').fill('0');
    await click('live-payroll-addition-save');assert.equal(deductions.length,0);
    await page.locator('#pay-add-amount').fill('1000');
    await page.locator('[data-action="live-payroll-addition-save"]').evaluate(e=>{e.click();e.click()});
    await page.locator('#pay-add-amount').waitFor({state:'hidden'});await settled();
    assert.deepEqual(deductions,[{sourceEarningId:'earning',amount:-1000,expectedVersion:4}]);
    await click('live-payroll-detail');
    await page.locator('[data-action="live-payroll-correction-review"]').first().waitFor();
    await click('live-payroll-correction-review');
    await page.locator('#pay-change-sign').selectOption('minus');
    await page.locator('#live-payroll-correction-amount').fill('1000');
    await page.keyboard.press('Escape');
    await click('live-payroll-addition-open');
    assert.equal(await page.locator('#pay-add-maid').inputValue(),ids.maid);
    assert(await page.locator('#pay-add-maid').isDisabled());
    assert.deepEqual(pageErrors,[]);console.log('PASS admin schedule, feedback, payroll, adjustment');
    await browser.close();process.exit(0);
    }
    resetMaid();changeRequests=[];attempt.status='in_progress';
    Object.assign(assignments[0],{attemptStatus:'in_progress',dueAt:date+'T16:00:00+09:00',scheduleSnapshot:{plannedCheckoutAt:date+'T11:00:00+09:00'},instructionMemo:'수건 2장 추가'});
    photoSlots=['issue-proof','bomb-proof','cleaning-proof'].map((slotKey,i)=>({...collectionSlot(),slotId:[ids.slot3,ids.slot2,ids.slot1][i],slotKey,displayOrder:i,required:i===2,maxPhotos:i===2?20:10}));
    await setup('maid');
    await page.locator('[data-issue-type]').first().waitFor();
    assert.equal(await page.locator('[data-issue-type]').count(),4);
    assert.equal(await page.locator('textarea:visible').count(),1);
    assert.equal(await page.locator('[id^=cleaning-candles]').count(),0);
    assert.equal(await page.locator('.maid-problems[open]').count(),0);
    assert.equal(await page.locator('[data-slot-kind="bomb-proof"]').isVisible(),false);
    await page.locator('[data-issue-type]').first().click();
    await page.locator('[data-control="cleaning-issue-memo"]').fill('환기 후 창문 확인');
    await page.locator('textarea').first().blur();
    await page.evaluate(()=>{window.scrollTo(0,0);document.querySelector('#main-content').scrollTop=0;});
    await shot('submit');
    await nav('schedule');await page.locator('[data-week="current"]').first().click();
    await page.getByRole('button',{name:'변경 요청',exact:true}).waitFor();
    assert.equal(await page.locator('#availability-reason').count(),0);
    await page.locator('[data-control="live-availability-date"]:enabled').last().check({force:true});
    await click('submit-live-availability');await page.waitForTimeout(350);
    const request=requests.find(row=>row.method==='POST'&&row.path==='/v1/availability/change-requests');
    assert(request&&!('reasonCode' in request.payload));
    await nav('done');await page.locator('.past-range').waitFor();await shot('history');
    await page.locator('.past-week button').first().click();
    await page.locator('.past-range').waitFor();
    assert(requests.some(row=>row.path==='/v1/cleaning-history'&&row.url.includes('fromDate=')&&row.url.includes('toDate=')));
    await nav('pay');await page.getByText('폭탄방 추가금',{exact:true}).waitFor();await shot('pay');
    assert((await page.locator('.staff-slip').innerText()).includes('67,000원'));
          await click('open-pay-calendar');
          const calendar=page.locator('.calendar-dialog');
          await calendar.waitFor();
          assert.equal(await calendar.locator('.calendar-day[aria-pressed=true]').count(),7);
          await calendar.locator('[data-action="calendar-today"]').click();
          await calendar.waitFor({state:'hidden'});
          await page.locator('.w-range').waitFor();
    await click('live-payroll-detail');await page.getByText('급여 정정 내역',{exact:true}).waitFor();
    assert(!(await page.locator('body').innerText()).includes('QA-HIDDEN-REASON'));
    await click('back');await page.locator('.w-range').waitFor();
    await nav('more');await click('go-complaints');await page.locator('.complaint-row').waitFor();
    assert(!(await page.locator('body').innerText()).includes('벌점'));
    assert.deepEqual(pageErrors,[]);assert.deepEqual(consoleProblems,[]);
    console.log('PASS maid layout, report controls, availability payload, dates, payroll, feedback, four widths');
    await browser.close();process.exit(0);
  }
        if(process.env.RMS_QA_SCOPE==='history38'){
          resetMaid();assignments[0].instructionMemo='수건 2장 추가';submissions=[{...submissionFixture({status:'approved'}),performerDisplayName:'QA 메이드 1',roomIssues:[{memo:'[시설] 전등 점검',evidencePhotoIds:[]}]}];
          await setup('admin');await page.locator('[data-action="cleaning-tab"][data-tab="done"]').click();
          await page.locator('[data-jr-room]').first().waitFor();
          for(const width of [360,390,768,1440]){
            await page.setViewportSize({width,height:880});await settled();
            assert(await page.locator('.jr-panel').evaluate(e=>e.scrollWidth<=e.clientWidth+1),String(width));
            if(width===390||width===1440)await page.screenshot({path:'WIREFRAME/QA/screenshots/clean-log-'+width+'.png'});
          }
          await page.locator('[data-jr-room]').click();
          await page.locator('[data-jr-event="notice"]').waitFor();
          assert.match(await page.locator('.jr-table').innerText(),/수건 2장/);
          assert.match(await page.locator('.jr-table').innerText(),/전등 점검/);
          assert.equal(await page.locator('[name=roomNumber]').inputValue(),'211');
          await page.locator('[name=eventKind]').selectOption('memo');await settled();
          const search=page.locator('#archive-filters [name=query]');
          await search.fill('전등');await search.press('Enter');
          await page.locator('[data-jr-event="memo"]').waitFor();
          assert.equal(await page.locator('.jr-table tbody tr').count(),1);
          assert(!requests.some(r=>r.path==='/v1/cleaning-history'&&r.url.includes('query=')));
          await click('history-reset');await page.locator('[data-jr-room]').first().waitFor();
          await click('live-cleaning-history-detail');await page.locator('.jr-proof').waitFor();await settled();
          for(const width of [360,390,768,1440]){
            await page.setViewportSize({width,height:880});await settled();
            assert(await page.locator('.jr-proof').evaluate(e=>e.scrollWidth<=e.clientWidth+1),String(width));
            if(width===390)await page.screenshot({path:'WIREFRAME/QA/screenshots/clean-proof-390.png'});
          }
          await page.keyboard.press('Escape');await page.locator('[data-jr-room]').first().waitFor();
          assert.deepEqual(pageErrors,[]);assert.deepEqual(consoleProblems,[]);
          console.log('PASS cleaning journal, room history, memo, submission, 4 widths');await browser.close();process.exit(0);
        }
        if(process.env.RMS_QA_SCOPE==='multi-room'){
          page.setDefaultTimeout(5500);
          const path='/v1/reservations/cleaning-requests',form=page.locator('#cleaning-batch');
          const submit=page.locator('[data-action="cleaning-add-room"]'),choose=id=>page.locator('.add-cleaning-pool [data-add-id="'+id+'"]').click();
          const writes=()=>requests.filter(r=>r.path===path);
          resetMaid();assignments=[];changeRequests=[];await setup('admin');await click('cleaning-add-review');
          await choose(ids.room3);await page.locator('#cleaning-add-room-search').fill('스탠');await choose(ids.room2);
          await page.locator('#cleaning-add-room-search').fill('');
          assert.equal(await submit.innerText(),'2실 추가');
          for(const width of [360,390,768,1440]){
            await page.setViewportSize({width,height:844});
            assert(await form.evaluate(e=>e.scrollWidth<=e.clientWidth+1));
            if(width===390)await page.getByRole('dialog').screenshot({path:'WIREFRAME/QA/screenshots/v38-batch-390.png'});
          }
          await page.locator('#cleaning-batch-due').fill('10:30');await submit.click();
          assert.equal(writes().length,0);
          await page.locator('#cleaning-batch-due').fill('15:00');
          forceNext={path,method:'POST',status:409,code:'VERSION_CONFLICT'};
          await submit.evaluate(e=>{e.click();e.click();});
          await page.getByText('1실 다시 시도').waitFor();
          assert.deepEqual(writes().map(r=>r.payload.roomId),[ids.room3,ids.room2]);
          assert(writes().every(r=>r.payload.reservationId===null&&r.payload.cleaningKind==='additional'));
          await submit.click();await form.waitFor({state:'hidden'});
          assert.deepEqual(writes().map(r=>r.payload.roomId),[ids.room3,ids.room2,ids.room3]);
          await setup('admin');await click('cleaning-add-review');await choose(ids.room);
          await page.locator('#cleaning-batch-kind').selectOption('stayover');
          await page.locator('[data-add-reservation] option').nth(2).waitFor({state:'attached'});
          assert(await submit.isDisabled());
          await page.locator('[data-add-reservation]').selectOption({index:1});
          loseOncePath=path;await submit.click();await page.waitForFunction(()=>document.querySelector('[data-action="cleaning-add-room"]')?.textContent==='처리 결과 확인');
          await submit.click();await form.waitFor({state:'hidden'});
          assert.equal(writes().length,5);assert.equal(writes().at(-1).key,writes().at(-2).key);
          assert.equal(writes().at(-1).payload.reservationId,'f0000000-0000-4000-8000-000000000001');
          await setup('admin');await click('cleaning-add-review');await choose(ids.room3);
          await submit.evaluate(el=>{el.click();window.__cleaningQA.setup('maid');});
          await page.waitForFunction(()=>window.__cleaningQA.get().status==='ready');
          assert.equal(writes().length,5);
          assert.deepEqual(pageErrors,[]);console.log('PASS batch selection, 4 sizes, time validation, duplicate click, partial retry, stayover reservation, lost response, session switch');await browser.close();process.exit(0);
        }
  if(process.env.RMS_QA_SCOPE==='notice-stale'){
          resetMaid();changeRequests=[];
          await setup('admin');await click('cleaning-preview');await settled();
          await click('cleaning-save-notify');await page.locator('[data-notice-confirm]').click();
          await page.getByRole('dialog').getByText(/다시 확인해 주세요/).waitFor();
          assert.equal(requests.filter(r=>r.path==='/v1/assignments/commit').length,0);
          assert.deepEqual(pageErrors,[]);
          console.log('PASS prevent notice after draft version changed');await browser.close();process.exit(0);
        }
        if(process.env.RMS_QA_SCOPE==='admin-notice'){
    resetMaid();changeRequests=[];
    await setup('admin');await click('cleaning-preview');await settled();
    const writes=()=>requests.filter(item=>item.method==='POST'&&item.path.startsWith('/v1/assignments/')&&!item.path.endsWith('/preview'));
    const confirm=page.locator('[data-notice-confirm]'),open=()=>click('cleaning-save-notify');
    await open();await confirm.waitFor();
    const dialog=page.getByRole('dialog');
    assert.match(await dialog.innerText(),/212호/);
    for(const width of [360,390,768,1440]){
      await page.setViewportSize({width,height:880});
      assert(await dialog.evaluate(e=>e.scrollWidth<=e.clientWidth+1));
      assert((await confirm.boundingBox()).height>=44);
      if(width===390)await dialog.screenshot({path:'WIREFRAME/QA/screenshots/ops37-notice-390.png'});
    }
    await page.keyboard.press('Escape');await confirm.waitFor({state:'hidden'});assert.equal(writes().length,0);
    await open();await confirm.waitFor();
    await confirm.evaluate(el=>{el.review.slice.commitImpact.impactFingerprint='c'.repeat(64);});
    await confirm.click();await dialog.getByText(/다시 확인해 주세요/).waitFor();assert.equal(writes().length,0);
    await confirm.click();await confirm.waitFor({state:'hidden'});
    await page.waitForFunction(()=>window.__cleaningQA.get().assignments.some(row=>row.roomNumber==='212'&&row.notifiedAt));
    assert.deepEqual(writes().map(row=>row.path),['/v1/assignments/drafts','/v1/assignments/commit']);
    assert.deepEqual(pageErrors,[]);
    console.log('PASS notice cancel, changed snapshot, one draft + commit, four widths');
    await browser.close();process.exit(0);
  }
  if(process.env.RMS_QA_SCOPE==='board-change'){
          resetMaid();changeRequests=[];
          await setup('admin');
          const picker=page.locator('[data-control="live-assignment-maid"][data-target="'+ids.target+'"]');
          const posts=()=>requests.filter(item=>item.method==='POST'&&item.path.endsWith('/change'));
          await picker.selectOption(ids.maid2);
          await page.locator('[data-cl-change]').waitFor();
          await page.evaluate(()=>window.__cleaningQA.get().assignments[0].targetAssignmentVersion++);
          await page.locator('[data-cl-change]').click();await settled();
          assert.equal(posts().length,0);
          await page.evaluate(()=>window.__cleaningQA.get().assignments[0].targetAssignmentVersion--);
          await picker.selectOption(ids.maid2);
          await page.locator('[data-cl-change]').evaluate(el=>{el.click();el.click()});
          await settled();
          assert.equal(posts().length,1);
          assert.equal(posts()[0].payload.maidProfileId,ids.maid2);
          assert.equal(posts()[0].payload.expectedCurrentAssignmentId,ids.assignment);
          assert.deepEqual(pageErrors,[]);
          console.log('PASS notified change, stale version, double click');await browser.close();process.exit(0);
        }
        if(process.env.RMS_QA_SCOPE==='admin-board'){
    changeRequests=[];
    const maid='김민영',maid2='박지혜';
    assignments=Array.from({length:6},(_,i)=>({...assignmentFixture(),assignmentId:ids.assignment.slice(0,-1)+(i+1),roomId:ids.room.slice(0,-1)+(i+1),cleaningTargetId:ids.target.slice(0,-1)+(i+1),
      roomNumber:['211','350','516','629','823','917'][i],maidProfileId:i%2?ids.maid2:ids.maid,maidDisplayName:i%2?maid2:maid,
      attemptStatus:!i?'approved':i===1?'in_progress':'scheduled',submissionStatus:i?null:'approved',instructionMemo:i===2?'욕실 바닥 물기 확인 후 수건 2장 추가':'',
      dueAt:date+'T15:00:00+09:00',scheduleSnapshot:{plannedCheckoutAt:date+'T11:00:00+09:00',nextCheckInAt:date+'T15:00:00+09:00',isEarlyCheckIn:i===2},rolloverCount:i===2?1:0}));
    await setup('admin');
    await page.locator('.cl-board').waitFor();
    assert.equal(await page.locator('.bottom-nav [data-action="alerts"]').count(),0);
    assert.equal(await page.locator('.topbar [data-action="alerts"]').count(),1);
    assert.equal(await page.locator('[data-tab="progress"]').count(),0);
    for(const width of [1440,768,360,390]){
      await page.setViewportSize({width,height:860});
      await page.waitForTimeout(220);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth && document.querySelector('.cl-table').getBoundingClientRect().right<=innerWidth));
      if([1440,390].includes(width))await page.screenshot({path:'WIREFRAME/QA/screenshots/v38-cleaning-'+width+'.png'});
    }
    for(const [key,count] of [['work',1],['done',1],['open',0],['all',6]]){
      await page.locator('[data-cl-filter="'+key+'"]').click();
      assert.equal(await page.locator('[data-assignment-target]').count(),count);
    }
    await page.locator('[data-cl-week]').click();await page.getByRole('dialog').locator('.cl-week').waitFor();
    await page.keyboard.press('Escape');await page.locator('.cl-week').waitFor({state:'hidden'});
          await page.locator('[data-cl-room]').first().click();
          await page.locator('.cl-room-brief').waitFor();
          assert.match(await page.getByRole('dialog').innerText(),/준비 마감/);
          await page.keyboard.press('Escape');await page.locator('.cl-room-brief').waitFor({state:'hidden'});
          const picker=page.locator('.cl-table [data-control="live-assignment-maid"]:enabled').first();
          await picker.selectOption(ids.maid2);
          await page.locator('[data-cl-change]').waitFor();
          assert.match(await page.getByRole('dialog').innerText(),/김민영 →/);
          await page.keyboard.press('Escape');await page.locator('[data-cl-change]').waitFor({state:'hidden'});
          assert.equal(await picker.inputValue(),ids.maid);
          assert.equal(requests.filter(item=>item.method==='POST'&&item.path.endsWith('/change')).length,0);
    const memo=page.locator('.cl-table details.memo-fold').first();
    await memo.locator('summary').click();await memo.locator('textarea').waitFor();
    await memo.locator('summary').click();
    await page.route('**/checkout-incidents?*',async route=>{
      await new Promise(resolve=>setTimeout(resolve,100));
      await json(route,{items:[{incidentId:ids.target,roomNumber:'350',reportedAt:date+'T12:00:00+09:00',status:'open'}],nextCursor:null});
    });
    await page.evaluate(()=>window.__cleaningQA.reloadIncidents());
    await page.locator('[data-checkout-incidents] [data-action="cleaning-incident-open"]').waitFor();
    await page.locator('[data-cl-receipt]').click();
    await page.locator('[data-inspection-photo-status]').waitFor();
    assert(requests.some(r=>r.path==='/v1/cleaning-history/'+ids.submission));
    assert.deepEqual(pageErrors,[]);
    console.log('PASS board filters, 4 widths, notification, schedule, memo, receipt');process.exit(0);
  }
  if(process.env.RMS_QA_SCOPE==='maid-pin-guard'){
    const scope=action=>page.evaluate(action=>__cleaningQA.pinScope(action),action);
    const masked=async()=>{
      assert.equal(await page.locator('[data-cleaning-pin],.sensitive-value').count(),0);
      assert.equal(await page.evaluate(value=>[document.body.innerText,location.href,JSON.stringify([sessionStorage,localStorage,history.state])].some(v=>v.includes(value)),pinSentinel),false);
    };
    for(const width of [360,390,768,1440]){
      await page.setViewportSize({width,height:860});
      await readyToSubmit();await scope('report');
      await click('live-pin-show');await page.locator('.sensitive-value').waitFor();
      await click('cleaning-submit');await settled();
      assert.equal(attempt.status,'submitted');await masked();
      const count=()=>requests.filter(r=>r.path.endsWith('/pin/reveal')).length;const before=count();await scope('refresh');assert.equal(count(),before);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    }
    for(const action of ['pending','done','switch','logout']){
      resetMaid();await setup('maid',{expand:false});
      let release;pinDelay=new Promise(resolve=>{release=resolve});
      const response=page.waitForResponse(res=>res.url().endsWith('/pin/reveal'));
      const started=page.waitForRequest(req=>req.url().endsWith('/pin/reveal'));
      await click('live-pin-show');await started;await scope(action);release();await response;pinDelay=null;await settled();await masked();
    }
    resetMaid();await setup('maid',{expand:false});await click('live-pin-show');await page.locator('.sensitive-value').waitFor();
    await click('live-pin-hide');pinVersion++;await click('live-pin-show');await settled();await masked();
    assert.deepEqual(pageErrors,[]);assert.deepEqual(consoleProblems,[]);
    console.log('PASS maid PIN completion, pending review, late responses, account switch, logout, changed version, four widths');await browser.close();process.exit(0);
  }
  if(process.env.RMS_QA_SCOPE==='assignment-list'){
    changeRequests=[];assignments[0].instructionMemo='욕실 바닥 물기 확인 후 수건 2장 추가';
    assignments[0].dueAt=date+'T15:00:00+09:00';
    await setup('maid',{expand:false});
    const row=page.locator('[data-maid-room-task]').first();
    await row.locator('[data-action="cleaning-start"]').waitFor();
    for(const width of [1440,360,390]){
      await page.setViewportSize({width,height:860});
      assert(await row.evaluate(el=>el.scrollWidth<=el.clientWidth));
      assert.equal(await row.locator('[data-action="live-pin-show"]:visible').count(),1);
      assert.match(await row.innerText(),/준비 마감 15:00/);
    }
    await page.screenshot({path:'WIREFRAME/QA/screenshots/v27-assignment-390.png'});
    assert(!requests.some(x=>x.path.endsWith('/pin/reveal')));
    await click('live-pin-show');await row.locator('.sensitive-value').waitFor();
    assert.equal(requests.filter(x=>x.path.endsWith('/pin/reveal')).length,1);
    await click('live-pin-hide');await row.locator('.sensitive-value').waitFor({state:'detached'});
    await click('cleaning-start');await settled();await row.locator('[data-stage="in_progress"]').waitFor();
    assert.equal(requests.filter(x=>x.path.endsWith('/start-with-lease')).length,1);
    await click('cleaning-maid-room-open');await row.locator('[data-cleaning-submission]').waitFor();
    assert.equal(attempt.status,'in_progress');assert.deepEqual(pageErrors,[]);
    console.log('PASS collapsed assignment, explicit PIN, start once and open submission');process.exit(0);
  }
  if(process.env.RMS_QA_SCOPE==='no-show'){
    const review=page.locator('[data-assignment-management], .maid-report-actions').getByRole('button',{name:'노쇼로 청소 취소',exact:true});
    const confirm=page.getByRole('button',{name:'노쇼로 취소',exact:true});
    const writes=()=>requests.filter(r=>r.method==='POST'&&r.path!=='/v1/attempts/current/batch');
    await mkdir('WIREFRAME/QA/screenshots',{recursive:true});
    for(const role of ['maid','admin']){
      for(const enabled of [false,true]){
        resetMaid();requests.length=0;
        changeRequests=[];
        const startHere=role==='maid'&&enabled;
        if(!startHere){
          attempt.status='in_progress';
          Object.assign(assignments[0],{attemptStatus:'in_progress',targetStatus:'in_progress'});
        }
        if(enabled)assignments[0].noShowCancellation={attemptId:attempt.attemptId,executionVersion:attempt.executionVersion};
        await setup(role);
        if(role==='maid'){
      if(!startHere)await page.locator('.maid-problems > summary').first().click();
          const request=page.getByRole('button',{name:'담당 취소 요청',exact:true});
          await request.waitFor();assert.equal(await review.count(),0);
          if(startHere){await click('cleaning-start');await settled();assert.equal(attempt.status,'in_progress');if(await page.locator('.maid-problems:not([open])').count())await page.locator('.maid-problems>summary').first().click();}
          await request.waitFor();assert.equal(await review.count(),0);
          for(const width of [360,390,768,1440]){
            await page.setViewportSize({width,height:900});
            assert(await request.isEnabled());assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
          }
          await request.press('Enter');await page.locator('#cleaning-cancel-request-form').waitFor();
          assert.equal(await page.locator('#cleaning-cancel-reason').inputValue(),'');
              assert.equal(await page.locator('#cleaning-cancel-reason').isVisible(),false);
              assert.equal(await page.locator('#cleaning-cancel-detail').isVisible(),false);
          await click('cleaning-cancel-request-save');await settled();
          assert.equal(writes().filter(w=>w.path.endsWith('/cancellation-requests')).length,1);
          assert.equal(writes().filter(w=>w.path.endsWith('/cancel-no-show')).length,0);
          assert.equal(assignments[0].assignmentId,ids.assignment);assert.equal(changeRequests[0].status,'pending');
          console.log('PASS maid request only',attempt.status);continue;
        }

        if(role==='admin'){
          await page.locator('.cl-board').waitFor();
          await page.getByRole('button',{name:'배정 관리',exact:true}).click();
        }
        const area=page.locator(role==='admin'?'[data-assignment-management]':'.maid-report-actions');
        await area.waitFor();
        assert(page.url().startsWith(origin+'/index.html'));
        assert((await page.title()).length>0);assert((await page.locator('#main-content').innerText()).trim());
        assert.equal(await page.locator('nextjs-portal,vite-error-overlay').count(),0);
        assert.equal(await review.count(),Number(enabled));
        await page.setViewportSize({width:390,height:900});
        await area.screenshot({path:'WIREFRAME/QA/screenshots/no-show-'+role+(enabled?'-actions':'-before')+'.png'});
        if(!enabled)continue;
        const initial=writes().length;
        for(const width of [360,390,768,1440]){
          await page.setViewportSize({width,height:900});
          await review.waitFor();
          const box=await review.boundingBox();assert(box.width>=44&&box.height>=44);
          assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
        }
        await review.press('Enter');await confirm.waitFor();
        assert.match(await page.getByRole('dialog').innerText(),/청소비는 새로 적립되지 않습니다/);
        assert(await page.locator('.modal-backdrop').evaluate(el=>
          Number(getComputedStyle(el).zIndex)>Number(getComputedStyle(document.getElementById('toast-region')).zIndex)));
        await page.keyboard.press('Tab');assert(await page.locator('.modal').evaluate(el=>el.contains(document.activeElement)));
        for(const width of [360,390,768,1440]){
          await page.setViewportSize({width,height:900});
          const box=await confirm.boundingBox();assert(box.width>=44&&box.height>=44&&box.x+box.width<=width);
          assert(await page.locator('.modal').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
          if(width===390)await page.getByRole('dialog').screenshot({path:'WIREFRAME/QA/screenshots/no-show-'+role+'-confirm.png'});
        }
        await page.goBack();
        await confirm.waitFor({state:'hidden'});
        const focus='cleaning-assignment-manage';
        await page.waitForFunction(a=>document.activeElement?.dataset.action===a,focus);
        assert.equal(writes().length,initial);
        if(role==='admin')await click('cleaning-assignment-manage');
        await review.click();await confirm.click();await settled();
        await confirm.waitFor({state:'hidden'});
        assert.equal(writes().length,initial+1);
        assert.equal(writes().at(-1).path,'/v1/assignments/'+ids.target+'/cancel-no-show');
        assert.equal(await page.locator('[data-cleaning-assignment="'+ids.assignment+'"]').count(),0);
        console.log('PASS',role,'cancellation, 4 widths, keyboard and dismissal, single confirmed request');
      }
    }
    assert.deepEqual(consoleProblems,[]);assert.deepEqual(pageErrors,[]);
    console.log('PASS browser',await browser.version(),'no page or console issues');
    await browser.close();process.exit(0);
  }
        if(process.env.RMS_QA_SCOPE==='maid-issue-photo'){
          await readyToSubmit();
          const initial=requests.length;
          await click('cleaning-submit');await settled();
          assert.equal(requests.slice(initial).filter(r=>r.method==='POST').length,0);
          await page.getByText(/특이사항 사진이 있습니다/).first().waitFor();
          for(const lost of [false,true]){
            await readyToSubmit();
            await page.locator('[data-issue-type]').nth(1).click();
            await page.locator('[data-control="cleaning-issue-memo"]').fill('합성 자료');
            const mark=requests.length,report='/v1/attempts/'+ids.attempt+'/room-issues';
            if(lost)loseOncePath=report;
            await click('cleaning-submit');await settled();
            if(lost){
              await page.locator('[data-action="confirm-uncertain-live-mutation"]').waitFor();
              assert.equal(requests.slice(mark).filter(r=>r.path.endsWith('/complete-field-work')).length,0);
              await click('confirm-uncertain-live-mutation');
              await page.locator('[data-action="cleaning-submit"]:enabled').waitFor();
              await page.waitForFunction(()=>document.querySelector('[data-control="cleaning-issue-memo"]')?.value==='');
              await click('cleaning-submit');await settled();
            }
            await page.waitForFunction(()=>document.querySelector('[data-action="cleaning-submit"]')===null);
            const posts=requests.slice(mark).filter(r=>r.method==='POST'),issues=posts.filter(r=>r.path===report);
            assert.equal(issues.length,lost?2:1);
            assert.equal(new Set(issues.map(x=>x.key)).size,1);
            assert.deepEqual(issues[0].payload,{memo:'[분실물] 합성 자료',evidencePhotoIds:[ids.photo2]});
            assert.equal(posts.filter(r=>r.path.endsWith('/complete-field-work')).length,1);
            assert.equal(posts.filter(r=>r.path.endsWith('/submissions')).length,1);
            assert.equal(posts.filter(r=>r.path.endsWith('/supplemental-room-issues')).length,0);
          }
          assert.deepEqual(pageErrors,[]);assert.deepEqual(consoleProblems,[]);
          console.log('PASS evidence and memo before completion, single submission, lost report response');await browser.close();process.exit(0);
        }
  if(process.env.RMS_QA_SCOPE==='issue-types'){
    await readyToSubmit();
    roomCandleCount=3;
    const buttons=page.locator('[data-issue-type]');
    assert.equal(await buttons.count(),4);
    for(const i of [0,1,1,2])await buttons.nth(i).click();
    const memo=page.locator('[data-control="cleaning-issue-memo"]');
    await memo.fill('창문을 열어 두었습니다.');
    await page.setViewportSize({width:390,height:844});
    await memo.evaluate(el=>el.blur());await page.mouse.move(1,1);
    await page.locator('[data-slot-kind="issue-proof"]').evaluate(el=>el.scrollIntoView({block:'center'}));
    await page.waitForTimeout(320);
    await page.locator('[data-slot-kind="issue-proof"]').screenshot({path:'WIREFRAME/QA/screenshots/v26-issues-390.png'});
    const mark=requests.length;
    const report='/v1/cleaning-history/submissions/'+ids.submission+'/supplemental-room-issues';
    const lost=({submission:'/v1/attempts/'+ids.attempt+'/submissions',draft:report+'/drafts',report})[process.env.RMS_LOST];
    if(lost)loseOncePath=lost;
    await click('cleaning-submit');
    if(lost){
      await page.locator('[data-action="confirm-uncertain-live-mutation"]').waitFor();
      await click('confirm-uncertain-live-mutation');
    }
    await page.waitForFunction(()=>!!/특이사항 등록 완료|특이사항 등록을 확인했습니다|새 특이사항을 등록했습니다/.test(document.body.innerText));
    const writes=requests.slice(mark).filter(r=>r.method==='POST');
    assert.equal(writes.find(r=>r.path.endsWith('/submissions')).payload.candleCount,3);
    assert(!writes.find(r=>r.path.endsWith('/candles')));
    const posts=writes.filter(r=>r.path===report);
    assert.equal(posts.length,lost===report?2:1);
    assert.deepEqual([...new Set(posts.map(r=>r.payload.memo))],['[촛불/환기] [시설] 창문을 열어 두었습니다.']);
    if(lost){const retries=writes.filter(r=>r.path===lost);assert.equal(retries.length,2);assert.equal(retries[0].key,retries[1].key);}
    assert.deepEqual(pageErrors,[]);console.log('PASS issue types, one text, retained inventory');process.exit(0);
  }
  if(process.env.RMS_QA_SCOPE==='work-order'){
    resetMaid();
    changeRequests=[];Object.assign(assignments[0],{attemptStatus:'in_progress',targetStatus:'in_progress'});
    attempt.status='in_progress';
    photoSlots=['issue-proof','bomb-proof','cleaning-proof'].map((slotKey,i)=>({...collectionSlot(),slotId:[ids.slot3,ids.slot2,ids.slot1][i],slotKey,displayOrder:i,required:i===2,maxPhotos:i===2?20:10}));
    await setup('maid');
      await page.locator('.maid-problems > summary').first().click();
    const task=page.locator('[data-maid-room-task]').first();
    const overview=task.locator('.maid-work-form');
    const report=task.locator('.maid-report-actions');
    const submit=task.getByRole('button',{name:'청소 제출'});
    const send=report.getByRole('button',{name:'폭탄방 신고',exact:true});
    assert(await report.getByRole('button',{name:'고객 미퇴실 신고'}).isVisible());
    assert(await report.getByRole('button',{name:'담당 취소 요청'}).isEnabled());
    assert(await submit.isDisabled());
    for(const width of [360,390,768,1440]){
      await page.setViewportSize({width,height:900});
      assert(await overview.isVisible());
      for(const slot of ['cleaning-proof','issue-proof','bomb-proof'])assert(await task.locator('[data-slot-kind="'+slot+'"]').isVisible());
      assert(await overview.evaluate(el=>el.compareDocumentPosition(document.querySelector('[data-flat-cleaning-photos]'))&Node.DOCUMENT_POSITION_FOLLOWING));
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      if(width===390){
        await overview.evaluate(el=>window.scrollBy(0,el.getBoundingClientRect().top-76));
        await page.screenshot({path:'WIREFRAME/QA/screenshots/work-maid-submit-390.png'});
      }
    }
    assert(await send.isDisabled());
    await task.locator('[data-slot-kind="bomb-proof"] [data-upload-source="gallery"]').setInputFiles({name:'proof.png',mimeType:'image/jpeg',buffer:fixtureImage});
    await page.waitForFunction(()=>!document.querySelector('[data-action="cleaning-bomb-review"]').disabled);
    assert(await send.isVisible());
    await send.click();await page.getByRole('dialog').waitFor();await page.keyboard.press('Escape');
    assert(await submit.isDisabled(),'Optional evidence cannot satisfy the required cleaning photo');
    assert.deepEqual(pageErrors,[]);assert.deepEqual(consoleProblems,[]);
    console.log('PASS: restored work overview, report actions and all photo slots visible, evidence enables report only, four widths');
    await browser.close();process.exit(0);
  }
  if(process.env.RMS_QA_SCOPE==='rejected-rounds'){
    const room='139';
    const original={...assignmentFixture({room}),targetStatus:'rejected',attemptStatus:'rejected',submissionStatus:'rejected'};
    const firstRetry={...original,assignmentId:queueAttemptId,cleaningTargetId:queueSlotId,cleaningKind:'reclean',feeSnapshot:0};
    const nextRetry={...assignmentFixture({room,id:ids.assignment2,target:ids.target2}),cleaningKind:'reclean',sourceKind:'inspection_reclean',feeSnapshot:0};
    assignments=[original,firstRetry,nextRetry];
    const historyBase=historyItems[0];
    historyItems.splice(0,1,...[original,firstRetry].map((row,index)=>({
      ...historyBase,inspectionStatus:'rejected',roomNumber:room,cleaningTargetId:row.cleaningTargetId,
      cleaningKind:row.cleaningKind,attemptId:index?ids.attemptOther:ids.attempt,submissionId:index?ids.photo2:ids.submission
    })));
    await setup('admin');
    const tab=id=>page.locator('[data-action="cleaning-tab"][data-tab="'+id+'"]');
    await tab('assignment-today').click();
    const row=page.locator('[data-assignment-target="'+nextRetry.cleaningTargetId+'"]');
    await row.waitFor();
    assert.equal(await page.locator('tr[data-assignment-target]').count(),1);
    assert.match(await row.innerText(),/139호/);
    assert.match(await row.innerText(),/재청소/);
    assert.equal((await tab('assignment-today').innerText()).trim(),'오늘 배정');
    assert.equal(await tab('progress').count(),0);
    for(const width of [360,390,768,1440]){
      await page.setViewportSize({width,height:900});
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      if(width===1440){
        await row.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
        await row.screenshot({path:resolve('WIREFRAME/QA/screenshots/active-reclean-board-1440.png')});
      }
    }
    assert.equal(await page.locator('tr[data-assignment-target]').count(),1);
    assert.equal(await row.getAttribute('data-assignment-target'),nextRetry.cleaningTargetId);

    historyItems.push({...historyBase,roomNumber:room,cleaningKind:'reclean',inspectionStatus:'approved',
      cleaningTargetId:nextRetry.cleaningTargetId,attemptId:queueAttemptId,submissionId:ids.photo3});
    await tab('done').click();
    const search=page.locator('#archive-filters input[name=query]');
    await search.fill(room);await search.press('Enter');
    const cards=page.locator('[data-live-cleaning-history]');
    await cards.first().waitFor();
    assert.equal(await cards.count(),3);
    assert.equal(await cards.filter({hasText:'검수 반려'}).count(),2);
    assert.equal(await cards.filter({hasText:'검수 승인'}).count(),1);
    assert.equal(await cards.getByRole('heading',{name:'139호 · 퇴실 청소'}).count(),1);
    assert.equal(await cards.getByRole('heading',{name:'139호 · 재청소'}).count(),2);
    assert.deepEqual(pageErrors,[]);assert.deepEqual(consoleProblems,[]);
    console.log('PASS: one actionable reclean on the combined board, two rejected rounds and final approval in room history, four widths');
    await browser.close();process.exit(0);
  }
  if(process.env.RMS_QA_SCOPE==='checkout-report'){
    const report=page.getByRole('button',{name:'고객 미퇴실 신고',exact:true});
    const confirm=page.getByRole('dialog').getByRole('button',{name:'미퇴실 신고',exact:true});
    const posts=()=>requests.filter(item=>item.method==='POST'&&item.path.endsWith('/checkout-not-completed'));
    for(const kind of ['reclean','stayover','additional']){
      resetMaid();assignments[0].cleaningKind=kind;
      await setup('maid');
      await page.locator('.maid-report-actions.is-ready').waitFor();
      assert.equal(await page.getByRole('button',{name:'폭탄방 신고',exact:true}).count(),0);
      assert.equal(await report.count(),0);
      if(kind==='reclean'){
        for(const width of [360,390,768,1440]){
          await page.setViewportSize({width,height:900});
          assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
          if(width===390)await page.locator('.maid-report-actions').screenshot({path:resolve('WIREFRAME/QA/screenshots/maid-reclean-report-actions-390.png')});
        }
      }
    }
    await page.setViewportSize({width:390,height:900});
    for(const status of ['scheduled','in_progress']){
      resetMaid();attempt.status=status;
      await setup('maid');
      if(status==='in_progress')await page.locator('.maid-problems > summary').first().click();
      await report.press('Enter');
      await confirm.waitFor();
      await page.keyboard.press('Escape');
      await page.waitForFunction(()=>document.activeElement?.dataset.action==='cleaning-report-review');
      await report.click();
      const before=posts().length;
      await confirm.click();
      await page.getByRole('dialog').waitFor({state:'hidden'});
      await settled();
      assert.equal(posts().length,before+1);
      assert(posts().at(-1).key);
      assert.deepEqual(posts().at(-1).payload,{expectedAssignmentId:ids.assignment,expectedAssignmentRevision:2,expectedExecutionVersion:3});
      await page.getByText('고객 미퇴실 신고 완료',{exact:true}).first().waitFor();
    }
    resetMaid();await setup('maid');await report.click();await confirm.waitFor();
    const before=posts().length;
    attempt.executionVersion++;
    await page.evaluate(()=>__cleaningQA.refresh());
    await confirm.click();
    await page.getByRole('dialog').waitFor({state:'hidden'});
    await page.getByText('배정이나 청소 상태가 바뀌었습니다. 현재 업무를 확인한 뒤 다시 신고해 주세요.',{exact:true}).first().waitFor();
    assert.equal(posts().length,before);
    assert.deepEqual(pageErrors,[]);assert.deepEqual(consoleProblems,[]);
    console.log('PASS checkout report: eligible work, hidden for three other kinds, stale confirmation, four widths');
    await browser.close();process.exit(0);
  }
  if(process.env.RMS_QA_SCOPE==='pin-recovery'){
    const roomId=ids.room4,root=api+'/v1/rooms/'+roomId;
    let version=2,phase='sheet_pending',allowed=['confirm_sheet'],mode='wrong';
    const attempts=[];
    await page.route(root+'/pin-recovery',r=>json(r,{recovery:{roomId,pinVersion:version,pinSyncStatus:phase==='verified'?'verified':'mismatch',recoveryState:phase,allowedActions:allowed}}));
    await page.route(root+'/pin-recovery/confirm-sheet',r=>{
      const body=r.request().postDataJSON(),key=r.request().headers()['idempotency-key'];
      assert(key);attempts.push({key,body});assert.equal(body.observedPin,'0019');
      if(mode==='wrong')return json(r,{error:{code:'SHEET_PIN_NOT_MATCHED'},requestId:'qa-pin'},409);
      if(mode==='throttle')return json(r,{error:{code:'SHEET_PIN_CONFIRMATION_RATE_LIMITED'}},429,{'Retry-After':'1','access-control-expose-headers':'Retry-After'});
      if(mode==='stale'){version++;return json(r,{error:{code:'STALE_PIN_VERSION'}},409);}
      if(mode==='lost'){mode='success';return r.abort('failed');}
      assert.equal(body.expectedPinVersion,version);phase='verified';allowed=[];
      return json(r,{confirmation:{roomId,pinVersion:version,pinSyncStatus:'verified'}});
    });
    await setup('admin');
    await page.evaluate(()=>__cleaningQA.view('rooms'));
    await click('live-recovery-open');
    const input=page.locator('#recovery-observed-pin'),submit=page.locator('[data-action="live-recovery-submit"]');
    for(const width of [360,390,768,1440]){
      await page.setViewportSize({width,height:900});await input.waitFor();
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      if(width===390)await page.getByRole('dialog').screenshot({path:resolve('WIREFRAME/QA/screenshots/pin-recovery-390.png')});
    }
    const send=async()=>{await input.fill('0019');await submit.click();};
    await send();await page.getByText(/입력한 비밀번호가 일치하지/).waitFor();
    mode='throttle';await send();await page.getByText(/요청 제한 중/).waitFor();assert(await submit.isDisabled());
    await page.waitForFunction(()=>!document.querySelector('[data-action="live-recovery-submit"]').disabled);
    mode='stale';await send();await page.getByText(/최신 버전을 확인/).waitFor();assert.equal(await input.inputValue(),'');
    mode='lost';await send();await page.getByText(/같은 현장 값을 다시/).waitFor();
    await send();await page.getByText(/도어락 확인 완료/).waitFor();
    assert.equal(attempts.at(-1).key,attempts.at(-2).key);assert.equal(attempts.at(-1).body.expectedPinVersion,3);
    assert.equal(await input.count(),0);assert.equal(await submit.count(),0);
    phase='generated_pending';allowed=['confirm_generated'];
    await page.route(root+'/pin/generated/confirm',r=>{assert.deepEqual(r.request().postDataJSON(),{expectedPinVersion:version});phase='verified';allowed=[];return json(r,{confirmation:{roomId,pinVersion:version,status:'verified'}});});
    await click('live-recovery-read');await page.locator('#recovery-physical-check').check();await submit.click();
    await page.getByText(/도어락 확인 완료/).waitFor();
    const stored=await page.evaluate(()=>[location.href,JSON.stringify(history.state),JSON.stringify(localStorage),JSON.stringify(sessionStorage)]);
    assert(stored.every(value=>!value.includes('0019')));assert.deepEqual(pageErrors,[]);
    console.log('PASS synthetic PIN recovery, leading zero, mismatch, version race, cooldown, same-key replay, generated confirmation and four widths');await browser.close();process.exit(0);
  }
  if(process.env.RMS_QA_SCOPE==='balanced'){
    await setup('admin');
    await page.locator('[data-action="cleaning-tab"][data-tab="assignment-today"]').click();
    const card=page.getByRole('region',{name:'청소 자동 배정'});
    await card.waitFor();
    assert.equal(await card.getByRole('combobox').count(),0);
    for(const width of [360,390,768,1440]){
      await page.setViewportSize({width,height:900});
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      if(width===390){
        await card.evaluate(element=>element.scrollIntoView({block:'center',behavior:'instant'}));
        await card.screenshot({path:resolve('WIREFRAME/QA/screenshots/balanced-preview-390.png')});
      }
    }
    const preview=card.getByRole('button',{name:'배정하기',exact:true});
    await preview.focus();
    await preview.press('Enter');
    await card.getByRole('button',{name:'다시 추천받기'}).click();
    await settled();
    const manual=page.locator('[data-control="live-assignment-maid"]:enabled').filter({has:page.locator('option[value="'+ids.maid2+'"]')}).first();
    assert(await manual.isEnabled());
    await manual.selectOption('');
    await manual.selectOption(ids.maid2);
    const writes=requests.filter(r=>r.method==='POST');
    assert.deepEqual(writes.map(r=>r.payload.strategy),['balanced_zone_fee','balanced_zone_fee']);
    assert(writes.every(r=>r.path==='/v1/assignments/preview'&&r.payload.serviceDate===date));
    assert.deepEqual(pageErrors,[]);assert.deepEqual(consoleProblems,[]);
    console.log('PASS balanced previews, keyboard activation, manual assignment, preview-only requests, four widths');await browser.close();process.exit(0);
  }
  if(process.env.RMS_QA_SCOPE==='reclean'){
    const path='/v1/inspections/'+ids.submission+'/reject';
    const openReview=async()=>{
      submissions=[submissionFixture()];
      await setup('admin');
      await page.locator('[data-action="cleaning-tab"][data-tab="inspection"]').click();
      await click('cleaning-inspection-open');
      await click('cleaning-inspection-reject-review');
    };
    await openReview();
    const reason=page.locator('#cleaning-inspection-reason');
    await reason.selectOption('EVIDENCE_INCOMPLETE');
    await click('cleaning-inspection-reject');
    await page.getByText('반려 사유 · 증빙 불충분',{exact:true}).waitFor();
    assert.deepEqual(requests.filter(r=>r.path===path).at(-1).payload,{reasonCode:'EVIDENCE_INCOMPLETE'});
    reasonContract='offline';
    await openReview();
    await page.getByText(/추가 설명 입력란을 불러오지 못했습니다/).waitFor();
    assert.equal(await reason.inputValue(),'QUALITY_REWORK');
    reasonContract='written';
    const message='욕실 거울 아래를 닦아 주세요.\n수건 <두 장>을 교체해 주세요.';
    await openReview();
    await page.getByLabel('반려 유형',{exact:true}).selectOption('CLEANING_INCOMPLETE');
    await reason.fill('   ');
    await click('cleaning-inspection-reject');
    await page.getByText('반려 사유 · 청소 미완료',{exact:true}).waitFor();
    assert.deepEqual(requests.filter(r=>r.path===path).at(-1).payload,{reasonCode:'CLEANING_INCOMPLETE'});
    await openReview();
    await reason.evaluate(el=>{el.value='가'.repeat(501);el.dispatchEvent(new Event('input',{bubbles:true}));});
    const before=requests.filter(r=>r.path===path).length;
    await click('cleaning-inspection-reject');
    assert.equal(await reason.evaluate(el=>el.validity.valid),false);
    assert.equal(requests.filter(r=>r.path===path).length,before);
    await reason.fill(message);
    assert.equal(await reason.evaluate(el=>el.validity.valid),true);
    await page.goBack();
    await page.getByRole('dialog').waitFor({state:'hidden'});
    await click('cleaning-inspection-reject-review');
    await reason.fill(message);
    assert.equal(await reason.getAttribute('maxlength'),'500');
    for(const width of [360,390,768,1440]){
      await page.setViewportSize({width,height:900});
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      if(width===390)await page.getByRole('dialog').screenshot({path:resolve('WIREFRAME/QA/screenshots/inspection-written-reason-390.png')});
    }
    // The fixture server stores one decision and drops its response.
    loseOncePath=path;
    await page.locator('[data-action="cleaning-inspection-reject"]').evaluate(el=>{el.click();el.click();});
    await click('confirm-uncertain-live-mutation');
    await page.getByText('211호 청소 이력',{exact:true}).waitFor();
    assert.equal(await page.locator('[data-action="cleaning-inspection-reject-review"]').count(),0);
    const writes=requests.filter(r=>r.path===path&&r.method==='POST').slice(before);
    assert.equal(writes.length,2);
    assert.equal(writes[0].key,writes[1].key);
    assert.deepEqual(writes.map(r=>r.payload),Array(2).fill({reasonCode:'QUALITY_REWORK',reasonText:message}));
    const storedReason=page.locator('.inspection-reason-copy');
    assert.equal(await storedReason.innerText(),'반려 사유 · '+message);
    assert.equal(await storedReason.locator('*').count(),0);
    assert.deepEqual(inspectionDecisions,['rejected','rejected','rejected']);
    assert(!requests.some(r=>r.method==='POST'&&r.path.startsWith('/v1/assignments')));
    await openReview();
    const checkpoint=requests.length;
    await reason.fill(message);
    submissions[0].status='approved';
    const freshDetail=page.waitForResponse(r=>r.url().endsWith('/v1/inspections/'+ids.submission));
    forceNext={path,method:'POST',status:409,code:'STALE_VERSION'};
    await click('cleaning-inspection-reject');
    await freshDetail;
    await page.getByText('211호 청소 이력',{exact:true}).waitFor();
    assert.equal(await page.locator('[data-action="cleaning-inspection-reject-review"]').count(),0);
    assert(requests.slice(checkpoint).some(r=>r.method==='GET'&&r.path==='/v1/inspections'));
    assert(requests.slice(checkpoint).some(r=>r.method==='GET'&&r.path==='/v1/inspections/'+ids.submission));
    assignments=[{...assignmentFixture(),cleaningKind:'reclean',feeSnapshot:0,
      instructionMemo:'배정 메모 예시',recleanInstructions:'청소 지시 <i>예시</i>'}];
    await setup('maid',{expand:false});
    const card=page.locator('[data-maid-room-task]');
    assert.equal(await card.count(),1);
    await card.getByText('청소 지시 <i>예시</i>',{exact:true}).waitFor();
    assert(await card.getByText('배정 메모 예시',{exact:true}).isVisible());
    for(const width of [360,390,768,1440]){
      await page.setViewportSize({width,height:900});
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      if(width===390)await card.screenshot({path:resolve('WIREFRAME/QA/screenshots/reclean-instructions-390.png')});
    }
    for(const text of ['',undefined]){
      assignments[0].recleanInstructions=text;
      await setup('maid',{expand:false});
      assert.equal(await card.getByText('재청소 지시',{exact:true}).count(),0);
      assert(await card.getByText('배정 메모 예시',{exact:true}).isVisible());
    }
    assert.deepEqual(pageErrors,[]);assert.deepEqual(consoleProblems,[]);
    console.log('PASS reclean UI, four widths, escaped instructions, independent memo, same-key replay, stale list/detail');
    await browser.close();
    process.exit(0);
  }
  if(process.env.RMS_QA_SCOPE!=='maid-actions'){
  await setup('admin');
  await page.evaluate(()=>__cleaningQA.view('quickReservation'));await page.locator('.quick-booking-page').waitFor();assert(await page.getByRole('heading',{name:'간편 예약',exact:true}).first().isVisible());assert.equal(await page.locator('.live-reservation-grid').count(),0);assert(await page.locator('.quick-grid').first().isVisible());assert(await page.locator('.quick-date-cell.is-reserved').first().isVisible());
  for(const width of [360,390,768,1440]){await page.setViewportSize({width,height:900});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`quick reservation horizontal overflow at ${width}`);}
  await page.setViewportSize({width:390,height:900});await page.screenshot({path:resolve('WIREFRAME/QA/screenshots/live-wireframe-quick-booking-390.png'),fullPage:true});await page.setViewportSize({width:1440,height:1000});await page.screenshot({path:resolve('WIREFRAME/QA/screenshots/live-wireframe-quick-booking-1440.png'),fullPage:true});
  const startCell=page.locator(`[data-quick-cell][data-room="516"][data-date="${tomorrowDate}"]`),endCell=page.locator(`[data-quick-cell][data-room="516"][data-date="${afterTomorrowDate}"]`),startBox=await startCell.boundingBox(),endBox=await endCell.boundingBox();assert(startBox&&endBox);await page.mouse.move(startBox.x+startBox.width/2,startBox.y+startBox.height/2);await page.mouse.down();await page.mouse.move(endBox.x+endBox.width/2,endBox.y+endBox.height/2,{steps:4});await page.mouse.up();await page.getByText('516호 · 예약 등록',{exact:true}).waitFor();assert.equal(await page.locator('#live-reservation-checkin').inputValue(),`${tomorrowDate}T16:00`);assert.equal(await page.locator('#live-reservation-checkout').inputValue(),`${new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(Date.now()+259200000))}T11:00`);assert.equal(requests.filter(item=>item.path==='/v1/reservations'&&item.method==='POST').length,0);await page.keyboard.press('Escape');await page.waitForFunction(()=>!document.body.classList.contains('modal-open'));passed.push('간편 예약 그리드 · 가로 드래그 → 운영 예약 폼');
  await page.evaluate(()=>__cleaningQA.view('cleaning'));await page.locator('[data-action="cleaning-tab"][data-tab="assignment-today"]').click();await page.waitForFunction(()=>__cleaningQA.get().status==='ready');assert(!(await page.locator('body').innerText()).includes('배정 Preview·확정 영향'));
  assert.equal(await page.locator('#assignment-random-title').count(),1,'random assignment card');
  assert.equal(await page.locator('#cleaning-section-assignees h3').count(),1,'assignment table heading');
  assert.equal(await page.locator('#maid-order-board-title').count(),1,'maid order board');
  const assignmentCount=assignments.length;await click('cleaning-preview');await settled();assert.equal(assignments.length,assignmentCount);assert(await page.locator('[data-cleaning-preview]').isVisible());
  await click('cleaning-save-notify');await page.locator('[data-notice-confirm]').click();await settled();const draftRequest=requests.filter(item=>item.path==='/v1/assignments/drafts').at(-1);assert.equal(draftRequest.payload.expectedAssignmentVersion,1);assert(draftRequest.key);passed.push('관리자 배정 조회 · Preview 비영속 · CAS 초안 저장');
  assert(requests.some(item=>item.method==='GET'&&item.path==='/v1/assignments/commit-impact'));assert(await page.locator('#cleaning-section-summary').isVisible());assert(assignments.find(item=>item.assignmentId===ids.assignment2).notifiedAt);assert(requests.filter(item=>item.path==='/v1/assignments').length>=3);passed.push('진입 시 Commit impact 확인 · commit 직전 version/fingerprint 재확인 · 성공 후 재조회');
  await click('cleaning-assignment-manage');await click('cleaning-history');await page.getByRole('heading',{name:'배정 이력',exact:true}).waitFor();await page.keyboard.press('Escape');
  const progressCard=page.locator(`[data-cleaning-assignment="${ids.assignment}"]`),manageButton=progressCard.getByRole('button',{name:'배정 관리',exact:true});
  assert.deepEqual(await progressCard.locator('.live-operation-grid button').allTextContents(),['배정 이력','배정 관리']);
  await page.locator('#toast-region .toast').waitFor({state:'detached'});
  for(const width of [360,390,768,1440]){
    await page.setViewportSize({width,height:1000});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
    assert(await progressCard.locator('button').evaluateAll(buttons=>buttons.every(b=>b.getBoundingClientRect().width>=44&&b.getBoundingClientRect().height>=44)));
    await progressCard.screenshot({path:resolve(`WIREFRAME/QA/screenshots/cleaning-progress-actions-${width}.png`)});
  }
  await page.setViewportSize({width:390,height:900});const beforeManage=requests.length;
  await manageButton.press('Enter');const management=page.getByRole('dialog');await management.getByRole('heading',{name:'211호 배정 관리',exact:true}).waitFor();
  assert.deepEqual(await management.locator('[data-assignment-management] button').allTextContents(),['담당 변경','배정 해제','담당 불가','진행 중 청소 관리']);
  assert(requests.slice(beforeManage).every(request=>request.method==='GET'&&request.path.endsWith('/force-recall')),'management can only read the force-recall candidate');
  for(const width of [360,390,768,1440]){await page.setViewportSize({width,height:900});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);await page.screenshot({path:resolve(`WIREFRAME/QA/screenshots/cleaning-assignment-management-${width}.png`)});}
  await page.keyboard.press('Tab');assert(await page.locator('.modal').evaluate(m=>m.contains(document.activeElement)));await page.keyboard.press('Escape');
  await page.waitForFunction(()=>document.activeElement?.dataset.action==='cleaning-assignment-manage');
  for(const [action,heading] of [['cleaning-unassign-review','211호 배정을 해제할까요?'],['cleaning-unavailable-review','담당자가 청소할 수 없나요?'],['cleaning-lifecycle-review','진행 중 청소 관리']]){
    await manageButton.click();await page.getByRole('dialog').locator(`[data-action="${action}"]`).click();await page.getByRole('heading',{name:heading,exact:true}).waitFor();
    await page.keyboard.press('Escape');await page.waitForFunction(()=>document.activeElement?.dataset.action==='cleaning-assignment-manage');
  }
  await manageButton.click();await page.goBack();await page.waitForFunction(()=>!document.querySelector('.modal'));
  await page.waitForFunction(()=>document.activeElement?.dataset.action==='cleaning-assignment-manage');
  await manageButton.click();await page.getByRole('dialog').locator('[data-action="cleaning-change-review"]').click();await page.locator('#cleaning-change-maid').selectOption(ids.maid2);assert.equal(await page.locator('#cleaning-change-sequence').count(),0);await click('cleaning-change-save');await settled();assert.equal(assignments[0].maidProfileId,ids.maid2);
  await page.locator('[data-action="cleaning-tab"][data-tab="assignment-today"]').click();await click('cleaning-change-request-reject');await settled();assert.equal(changeRequests[0].status,'rejected');passed.push('진행중 두 버튼 · 관리 4개 목적지 · 키보드/모달/Back/포커스 · 담당 변경 CAS·취소 요청 결정');
  }

  resetMaid();await setup('maid',{expand:false});const beforeDenied=requests.length;await page.evaluate(id=>__cleaningQA.manage(id),ids.assignment);assert.equal(await page.getByRole('dialog').count(),0);assert.equal(requests.length,beforeDenied);assert.equal((await page.evaluate(()=>__cleaningQA.get().assignments.length)),1);assert(!(await page.locator('body').innerText()).includes('212호'));
  const roomToggle=page.locator(`[data-action="cleaning-maid-room-toggle"][data-id="${ids.assignment}"]`),roomBody=page.locator(`#maid-room-task-${ids.assignment}`);assert.equal(await roomToggle.getAttribute('aria-expanded'),'false');assert.equal(await roomBody.isHidden(),true);await roomToggle.press('Enter');assert.equal(await roomToggle.getAttribute('aria-expanded'),'true');assert.equal(await roomBody.isVisible(),true);await page.locator('[data-cleaning-assignment]').waitFor();assert.equal(await page.locator('[data-cleaning-upload]').count(),0);passed.push('객실 업무 접기·펼치기 · 키보드 · 시작 전 업로드 없음');
  await page.locator(`[data-cleaning-assignment="${ids.assignment}"] [data-action="live-pin-show"]`).click();await page.getByText(`211-${pinSentinel}`,{exact:true}).waitFor();const maidPinRequest=requests.filter(item=>item.path===`/v1/rooms/${ids.room}/pin/reveal`).at(-1);assert.deepEqual(maidPinRequest.payload,{assignmentId:ids.assignment});assert.equal('attemptId' in maidPinRequest.payload||'accessLeaseId' in maidPinRequest.payload,false);
  await page.locator('[data-action="nav"][data-view="done"]:visible').click();await page.getByText('내 청소 내역 1건',{exact:true}).waitFor();assert(!(await page.locator('body').innerText()).includes(pinSentinel));assert.equal(await page.locator('[data-action="live-cleaning-history-detail"]').isDisabled(),false);assert.equal(await page.evaluate(secret=>Object.values(localStorage).join('\n').includes(secret)||Object.values(sessionStorage).join('\n').includes(secret),pinSentinel),false);for(const width of [360,390,768,1440]){await page.setViewportSize({width,height:900});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`maid history horizontal overflow at ${width}`);}assert.equal(await page.locator('button:visible').evaluateAll(buttons=>buttons.filter(button=>!(button.getAttribute('aria-label')||button.textContent.trim())).length),0);assert(await page.locator('button:visible').evaluateAll(buttons=>buttons.every(button=>button.getBoundingClientRect().height>=44&&button.getBoundingClientRect().width>=44)));await page.setViewportSize({width:390,height:900});await page.evaluate(()=>{window.scrollTo(0,0);document.getElementById('toast-region').innerHTML='';});await page.screenshot({path:resolve('WIREFRAME/QA/screenshots/live-maid-cleaning-history-390.png'),fullPage:true});await page.locator('[data-action="nav"][data-view="my"]:visible').click();await settled();passed.push('메이드 exact assignment PIN 조회 · 이동 즉시 원문 제거 · 최근 7일 청소 내역');
  const forbidden=await page.evaluate(async attemptId=>{try{await __cleaningQA.api(`/v1/attempts/${attemptId}/photo-slots`,{retryAuth:false});return 'accepted';}catch(error){return `${error.status}:${error.code}`;}},ids.attemptOther);assert.equal(forbidden,'403:ATTEMPT_ACCESS_REQUIRED');passed.push('메이드 본인 통보 업무만 표시 · 다른 메이드 attempt 403');
  assert.equal(await page.locator('[data-action="cleaning-start"]').count(),1);assert.equal(await page.locator('[data-action="cleaning-start-lease"]').count(),0);assert.equal(await page.locator('[data-action="cleaning-complete"]').count(),0);assert.equal(await page.locator('[data-action="cleaning-submit"]').count(),0);
  for(const width of [360,390,768,1440]){await page.setViewportSize({width,height:1000});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);assert.equal(await page.locator('.maid-room-task button:visible').evaluateAll(items=>items.filter(item=>!(item.getAttribute('aria-label')||item.textContent.trim())).length),0);assert(await page.locator('.maid-room-task .btn:visible').evaluateAll(items=>items.every(item=>item.getBoundingClientRect().width>=44&&item.getBoundingClientRect().height>=44)));if([390,1440].includes(width)){await page.setViewportSize({width,height:1400});await page.locator('[data-cleaning-assignment]').screenshot({path:resolve(`WIREFRAME/QA/screenshots/maid-actions-after-${width}.png`)});}}
      await page.locator('.maid-report-actions.is-ready').waitFor();
  await page.setViewportSize({width:390,height:900});await page.locator('.maid-offline-help summary').press('Enter');assert(await page.getByText('사진 전송과 청소 제출에는 인터넷 연결이 필요합니다.',{exact:false}).isVisible());await page.locator('.maid-offline-help summary').press('Enter');
  await click('cleaning-report-review');await page.getByRole('dialog').waitFor();await page.keyboard.press('Escape');await page.waitForFunction(()=>document.activeElement?.dataset.action==='cleaning-report-review');
  passed.push('단일 시작 · 단계별 주 동작 · 통신 안내 키보드 · 신고 모달/포커스 · 4개 폭');
  loseOncePath=`/v1/attempts/${ids.attempt}/start-with-lease`;await click('cleaning-start');await settled();await page.locator('[data-action="confirm-uncertain-live-mutation"]:visible').waitFor();const lost=requests.filter(item=>item.path.endsWith('/start-with-lease')).at(-1);await click('confirm-uncertain-live-mutation');await page.waitForFunction(()=>!document.querySelector('[data-action="confirm-uncertain-live-mutation"]'));const replay=requests.filter(item=>item.path.endsWith('/start-with-lease')).at(-1);assert.equal(replay.key,lost.key);assert.deepEqual(replay.payload,lost.payload);assert.equal(await page.evaluate(()=>__cleaningQA.get().leases.length),1);passed.push('단일 시작 응답 유실 · 동일 key/payload replay · 통신 대비 복구');
  resetMaid();await setup('maid');forceNext={path:`/v1/attempts/${ids.attempt}/start-with-lease`,method:'POST',status:409,code:'ATTEMPT_VERSION_CONFLICT'};await click('cleaning-start');await settled();assert.equal((await page.evaluate(()=>__cleaningQA.get().errorCode)),'ATTEMPT_VERSION_CONFLICT');assert.equal(attempt.status,'scheduled');passed.push('409 version conflict에서 로컬 성공 전이 금지');
  await click('cleaning-start');await settled();assert.equal(await page.locator('[data-action="cleaning-start"]').count(),0);assert.equal(await page.locator('[data-action="cleaning-complete"]').count(),0);assert.equal(await page.locator('[id^=cleaning-candles]').count(),0);assert.equal(attempt.status,'in_progress');passed.push('시작 후 완료 버튼 없음 · 수량 입력 없이 사진 등록');
  const cameraInput=page.locator('[data-upload-source=camera]').first(),galleryInput=page.locator('[data-upload-source=gallery]').first();assert.equal(await cameraInput.getAttribute('capture'),'environment');assert.equal(await galleryInput.getAttribute('capture'),null);assert.equal(await cameraInput.getAttribute('accept'),'image/jpeg,image/webp,image/heic,image/heif');
  await mkdir(resolve('WIREFRAME/QA/screenshots'),{recursive:true});for(const width of [360,390,768,1440]){await page.setViewportSize({width,height:900});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`maid room task horizontal overflow at ${width}`);assert(await page.locator('.maid-room-task .btn:visible, .maid-room-task-toggle:visible').evaluateAll(buttons=>buttons.every(button=>button.getBoundingClientRect().height>=44&&button.getBoundingClientRect().width>=44)));}await page.setViewportSize({width:390,height:900});await page.evaluate(()=>{window.scrollTo(0,0);document.getElementById('toast-region').innerHTML='';});await page.screenshot({path:resolve('WIREFRAME/QA/screenshots/maid-room-collapse-camera-390.png'),fullPage:true});await page.setViewportSize({width:1440,height:1000});await page.evaluate(()=>window.scrollTo(0,0));await page.screenshot({path:resolve('WIREFRAME/QA/screenshots/maid-room-collapse-camera-1440.png'),fullPage:true});await page.setViewportSize({width:390,height:900});
  assert(await page.locator('[data-action="cleaning-submit"]').isDisabled());
  const uploadCountBefore=requests.filter(item=>item.path.includes('/photo-slots/')&&item.path.endsWith('/upload')).length;await page.locator(`[data-slot="${ids.slot1}"][data-upload-source="camera"]`).setInputFiles({name:'oversized.jpg',mimeType:'image/jpeg',buffer:Buffer.alloc(5*1024*1024+1)});await settled();assert.equal(requests.filter(item=>item.path.includes('/photo-slots/')&&item.path.endsWith('/upload')).length,uploadCountBefore);assert(await page.locator(`[data-photo-slot="${ids.slot1}"] [role="alert"]`).isVisible());
  forceNext={path:`/v1/attempts/${ids.attempt}/photo-slots/${ids.slot1}/upload`,method:'POST',status:415,code:'VALIDATION_ERROR'};await page.locator(`[data-slot="${ids.slot1}"][data-upload-source="camera"]`).setInputFiles({name:'entrance.jpg',mimeType:'image/jpeg',buffer:Buffer.alloc(307201)});await settled();assert.equal(photoSlots[0].uploadStatus,'missing');assert((await page.locator(`[data-photo-slot="${ids.slot1}"] .photo-state`).innerText()).includes('업로드 실패'));
  await page.locator(`[data-slot="${ids.slot1}"][data-upload-source="camera"]`).setInputFiles({name:'entrance.jpg',mimeType:'image/jpeg',buffer:Buffer.alloc(307201)});await settled();assert.equal(photoSlots[0].uploadStatus,'verified');assert(await page.locator('[data-action="cleaning-submit"]').isDisabled());
  await page.locator(`[data-slot="${ids.slot2}"][data-upload-source="gallery"]`).setInputFiles({name:'bathroom.heic',mimeType:'image/heic',buffer:Buffer.from('synthetic-heic-fixture')});await page.locator('[data-action="cleaning-submit"]:enabled').waitFor();await settled();assert.equal(await page.locator('[data-action="cleaning-submit"]').isDisabled(),false);passed.push('5MiB 입력 상한 · 300KiB 초과 JPEG/HEIC 즉시 업로드 · 실패 재선택 · 서버 verified 충족');
  assert.equal(await page.getByText('사진 1장 · 교체 가능',{exact:true}).count(),2);const collectionInput=page.locator(`[data-slot="${ids.slot3}"][data-upload-source="gallery"]`);assert.equal(await collectionInput.getAttribute('multiple'),'');const collectionPostsBefore=requests.filter(item=>item.path.includes(`/photo-slots/${ids.slot3}/photos/`)&&item.method==='POST').length;await collectionInput.setInputFiles(Array.from({length:4},(_,index)=>({name:`extra-${index+1}.jpg`,mimeType:'image/jpeg',buffer:Buffer.from(`extra-${index+1}`)})));await page.waitForFunction(slotId=>window.__cleaningQA.get().slots[0].slots.find(slot=>slot.slotId===slotId)?.photoCount===3,ids.slot3);await settled();assert.equal(requests.filter(item=>item.path.includes(`/photo-slots/${ids.slot3}/photos/`)&&item.method==='POST').length,collectionPostsBefore+3);assert.equal(await page.locator('[data-cleaning-zone="기타"]').getAttribute('data-zone-photo-count'),'3');assert.equal(await page.locator('[data-cleaning-zone="기타"]').getAttribute('data-zone-photo-limit'),'3');assert.equal(await page.locator(`[data-photo-slot="${ids.slot3}"] [data-cleaning-photo-item]`).count(),3);assert.equal(await page.locator(`[data-slot="${ids.slot3}"][data-upload-source="gallery"]`).isDisabled(),true);await page.setViewportSize({width:390,height:900});await page.screenshot({path:resolve('WIREFRAME/QA/screenshots/live-maid-section-photos-390.png'),fullPage:true});const firstDelete=page.locator(`[data-photo-slot="${ids.slot3}"] [data-action="cleaning-photo-delete"]`).first();await firstDelete.click();await page.waitForFunction(slotId=>window.__cleaningQA.get().slots[0].slots.find(slot=>slot.slotId===slotId)?.photoCount===2,ids.slot3);await settled();assert.equal(await page.locator(`[data-photo-slot="${ids.slot3}"] [data-cleaning-photo-item]`).count(),2);assert.equal(await page.locator(`[data-slot="${ids.slot3}"][data-upload-source="gallery"]`).isDisabled(),false);assert(requests.some(item=>item.method==='DELETE'&&item.path.includes(`/photo-slots/${ids.slot3}/photos/`)));await page.locator(`[data-slot="${ids.slot3}"][data-upload-source="camera"]`).setInputFiles({name:'extra-replacement.webp',mimeType:'image/webp',buffer:Buffer.from('extra-replacement')});await page.waitForFunction(slotId=>window.__cleaningQA.get().slots[0].slots.find(slot=>slot.slotId===slotId)?.photoCount===3,ids.slot3);await settled();const photoContentReadsBeforeModal=requests.filter(item=>item.method==='GET'&&item.path.startsWith('/v1/photos/')).length;await page.locator('[data-action="alerts"]:visible').first().click();await page.waitForFunction(()=>document.body.classList.contains('modal-open'));await page.keyboard.press('Escape');await page.waitForFunction(()=>!document.body.classList.contains('modal-open'));await page.evaluate(()=>__cleaningQA.rerender());await page.waitForFunction(slotId=>document.querySelectorAll(`[data-photo-slot="${slotId}"] [data-cleaning-photo-item] img`).length===3,ids.slot3);assert.equal(requests.filter(item=>item.method==='GET'&&item.path.startsWith('/v1/photos/')).length,photoContentReadsBeforeModal);passed.push('운영 구역별 3장 상한 · 4장 선택 시 3장만 업로드 · 썸네일 · 개별 삭제 · 재추가 · 모달 복귀');
  const completePostsBefore=requests.filter(item=>item.path.endsWith('/complete-field-work')).length;
  const submissionPostsBefore=requests.filter(item=>item.path.endsWith('/submissions')&&item.method==='POST').length;await page.evaluate(()=>{const button=document.querySelector('[data-action="cleaning-submit"]');button.click();button.click();});await settled();assert.equal(requests.filter(item=>item.path.endsWith('/submissions')&&item.method==='POST').length,submissionPostsBefore+1);assert.equal(attempt.status,'submitted');assert(await page.locator('[data-post-submission-operations]').isVisible());await page.waitForFunction(()=>!document.querySelector('[data-action="live-post-new"]')?.disabled);assert(await page.getByText('관리자 검수 대기',{exact:true}).first().isVisible());assert.equal(requests.filter(item=>item.path.endsWith('/complete-field-work')).length,completePostsBefore+1);assert.equal(await page.evaluate(()=>__cleaningQA.get().leases.length),0);passed.push('검수 요청 한 번으로 완료→제출 · 연속 클릭에도 완료/제출 각 1회');
  await page.screenshot({path:resolve('WIREFRAME/QA/screenshots/cleaning-api-maid-390.png'),fullPage:true});

  const completePath=`/v1/attempts/${ids.attempt}/complete-field-work`,submitPath=`/v1/attempts/${ids.attempt}/submissions`;
  const postsSince=index=>requests.slice(index).filter(item=>item.method==='POST'&&item.path!=='/v1/attempts/current/batch');
  async function readyToSubmit(status='in_progress'){
    resetMaid();attempt={...attempt,status,executionVersion:4,startedAt:`${date}T11:00:00+09:00`,fieldCompletedAt:status==='in_progress'?null:`${date}T11:37:00+09:00`};
    if(process.env.RMS_QA_SCOPE==='issue-types'){photoSlots[0].slotKey='cleaning-proof';photoSlots[2].slotKey='issue-proof';}
          if(process.env.RMS_QA_SCOPE==='maid-issue-photo'){photoSlots[0].slotKey='cleaning-proof';photoSlots[1].slotKey='issue-proof';photoSlots[1].required=false;}
    photoSlots.slice(0,2).forEach((slot,index)=>Object.assign(slot,{currentRevision:1,photoCount:1,uploadStatus:'verified',photoId:index?ids.photo2:ids.photo1}));
    await setup('maid');await page.locator('[data-action="cleaning-submit"]:enabled').waitFor();
  }
  await readyToSubmit();roomCandleCount=2;let checkpoint=requests.length;assert.equal(await page.locator('[id^=cleaning-candles]').count(),0);
  await context.setOffline(true);checkpoint=requests.length;await click('cleaning-submit');await settled();assert.equal(postsSince(checkpoint).length,0);assert.equal(attempt.status,'in_progress');assert.equal(roomCandleCount,2);assert.equal(await page.evaluate(()=>__cleaningQA.get().offline),0);await context.setOffline(false);await settled();await click('cleaning-submit');await settled();assert.equal(attempt.status,'submitted');assert.equal(submissions[0].candleCount,2);passed.push('오프라인에서 완료·제출 0회 · 재고 보존 · 재연결 후 제출');
  await readyToSubmit();roomCandleCount=3;checkpoint=requests.length;await click('cleaning-submit');await settled();assert.equal(attempt.status,'submitted');assert.equal(roomCandleCount,3);assert.equal(submissions[0].candleCount,3);assert(!postsSince(checkpoint).some(row=>row.path.endsWith('/candles')));
  await readyToSubmit();forceNext={path:'/v1/rooms/candles',method:'GET',status:409,code:'STALE_VERSION'};checkpoint=requests.length;await click('cleaning-submit');await settled();assert.equal(postsSince(checkpoint).length,0);assert.equal(attempt.status,'in_progress');passed.push('재고 조회 실패 시 완료·제출 차단');
  for(const [status,code] of [[409,'ATTEMPT_VERSION_CONFLICT'],[403,'ATTEMPT_ACCESS_REQUIRED']]){
    await readyToSubmit();forceNext={path:completePath,method:'POST',status,code};checkpoint=requests.length;await click('cleaning-submit');await settled();assert.equal(attempt.status,'in_progress');assert.equal(postsSince(checkpoint).filter(item=>item.path===submitPath).length,0);
  }
  await readyToSubmit();invalidCompletion=true;checkpoint=requests.length;await click('cleaning-submit');await settled();assert.equal(attempt.status,'in_progress');assert.equal(postsSince(checkpoint).filter(item=>item.path===submitPath).length,0);assert.equal(await page.evaluate(()=>__cleaningQA.get().errorCode),'INVALID_RESPONSE');passed.push('완료 403/409/잘못된 응답에서 검수 제출과 거짓 성공 차단');
  for(const path of [completePath,submitPath]){
    await readyToSubmit();loseOncePath=path;checkpoint=requests.length;await click('cleaning-submit');await settled();await page.locator('[data-action="confirm-uncertain-live-mutation"]').waitFor();const lost=requests.filter(item=>item.path===path&&item.method==='POST').at(-1);if(path===completePath)assert.equal(postsSince(checkpoint).filter(item=>item.path===submitPath).length,0);
    await click('confirm-uncertain-live-mutation');await page.waitForFunction(()=>!document.querySelector('[data-action="confirm-uncertain-live-mutation"]'));await settled();const replay=requests.filter(item=>item.path===path&&item.method==='POST').at(-1);assert.equal(replay.key,lost.key);assert.deepEqual(replay.payload,lost.payload);
    if(path===completePath){const beforeResume=requests.length;await click('cleaning-submit');await settled();assert.equal(postsSince(beforeResume).filter(item=>item.path===completePath).length,0);}
    assert.equal(attempt.status,'submitted');assert.equal(submissions.length,1);
  }
  passed.push('완료/제출 응답 유실 동일 키 복구 · 이미 완료된 단계 재실행 없이 제출 재개');
  await readyToSubmit();forceNext={path:submitPath,method:'POST',status:409,code:'STALE_VERSION'};roomCandleCount=2;await click('cleaning-submit');await settled();assert.equal(attempt.status,'field_completed');assert.equal(roomCandleCount,2);checkpoint=requests.length;await click('cleaning-submit');await settled();assert.equal(attempt.status,'submitted');assert.equal(postsSince(checkpoint).filter(item=>item.path===completePath).length,0);passed.push('완료 성공 후 제출 실패 · 촛불 보존 · 제출만 재시도');
  for(const status of ['field_completed','upload_pending','rejected']){await readyToSubmit(status);checkpoint=requests.length;await click('cleaning-submit');await settled();assert.equal(attempt.status,'submitted');assert.equal(postsSince(checkpoint).filter(item=>item.path===completePath).length,0);}
  passed.push('기존 현장 완료·업로드 대기·반려 작업은 완료 재호출 없이 제출');
  await readyToSubmit();
  for(const width of [360,390,768,1440]){
    await page.setViewportSize({width,height:1000});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);assert.equal(await page.getByRole('button',{name:'현장 청소 완료',exact:true}).count(),0);assert.equal(await page.getByRole('button',{name:'청소 제출',exact:true}).count(),1);
    if([390,1440].includes(width)){await page.setViewportSize({width,height:1600});await page.evaluate(()=>document.getElementById('toast-region').replaceChildren());await page.locator('[data-cleaning-assignment]').screenshot({path:resolve(`WIREFRAME/QA/screenshots/maid-submit-overview-${width}.png`)});await page.locator('[data-cleaning-submission]').screenshot({path:resolve(`WIREFRAME/QA/screenshots/maid-submit-ready-${width}.png`)});}
  }
  await page.getByRole('button',{name:'청소 제출',exact:true}).press('Enter');await settled();assert.equal(attempt.status,'submitted');assert(await page.getByText('관리자 검수 대기',{exact:true}).first().isVisible());passed.push('4개 폭 완료 버튼 0개/제출 버튼 1개 · Enter 제출 → 관리자 검수 대기');
  assert.deepEqual(pageErrors,[]);assert.deepEqual(consoleProblems,[]);
  checkpoint=requests.length;
  await page.getByRole('button',{name:'제출 수정',exact:true}).click();
  roomCandleCount=5;assert.equal(await page.locator('[id^=cleaning-candles]').count(),0);
  assert.equal(await page.locator('[data-cleaning-upload]').first().isEnabled(),true);
  await page.getByRole('button',{name:'수정 저장',exact:true}).click();
  await settled();
  assert.equal(submissions[0].version,2);assert.equal(submissions[0].candleCount,0);assert.equal(roomCandleCount,5);
  assert.deepEqual(postsSince(checkpoint).map(item=>item.path),[submitPath]);
  for(const change of [{submittedBy:ids.maid2},{bombReportId:ids.target},{submittedAt:'2020-01-01T23:59:59+09:00'}]){
    submissions=[{...submissionFixture(),...change}];
    await setup('maid');
    await page.locator('[data-cleaning-submission]').waitFor();
    assert.equal(await page.locator('[data-action="cleaning-edit-submission"]').count(),0);
  }
  submissions=[submissionFixture()];
  passed.push('당일 본인 일반 제출만 수정 · 이전 버전 확인 · 현장 완료/객실 수량/승인 재호출 없음 · 타인/폭탄방/과거 차단');
  if(process.env.RMS_QA_SCOPE!=='maid-actions'){
  await setup('admin');await page.locator('[data-action="cleaning-tab"][data-tab="done"]').click();await page.getByText('최근 7일 청소 내역',{exact:true}).waitFor();assert.equal(await page.locator('[data-live-cleaning-history]').count(),1);assert.equal(await page.locator('[data-action="live-cleaning-history-detail"]').isDisabled(),false);passed.push('관리자 최근 7일 청소 완료 이력 · 제출 상세 연결');await page.locator('[data-action="cleaning-tab"][data-tab="inspection"]').click();await settled();await click('cleaning-inspection-open');await page.getByText('211호 전체 제출 검수',{exact:true}).waitFor();await page.waitForFunction(()=>{const images=[...document.querySelectorAll('.inspection-gallery img')];return images.length===2&&images.every(image=>image.complete&&image.naturalWidth>0&&image.naturalHeight>0);});assert.equal(await page.locator('.inspection-gallery img').count(),2);assert.deepEqual(await page.evaluate(()=>__cleaningQA.get().inspectionPhotoUrlCount),2);const inspectionReads=requests.filter(item=>item.method==='GET'&&item.path.startsWith('/v1/photos/')).length;await page.locator('[data-action="alerts"]:visible').first().click();await page.waitForFunction(()=>document.body.classList.contains('modal-open'));await page.keyboard.press('Escape');await page.waitForFunction(()=>!document.body.classList.contains('modal-open'));assert.equal(await page.evaluate(()=>__cleaningQA.get().inspectionPhotoUrlCount),2);assert.equal(requests.filter(item=>item.method==='GET'&&item.path.startsWith('/v1/photos/')).length,inspectionReads);assert(await page.locator('.inspection-gallery img').evaluateAll(images=>images.every(image=>image.complete&&image.naturalWidth>0&&image.naturalHeight>0)));for(const width of [360,390,768,1440]){await page.setViewportSize({width,height:1000});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`inspection detail overflow at ${width}`);}await page.setViewportSize({width:390,height:900});await page.screenshot({path:resolve('WIREFRAME/QA/screenshots/live-wireframe-inspection-detail-390.png'),fullPage:true});await page.setViewportSize({width:1440,height:1000});await page.screenshot({path:resolve('WIREFRAME/QA/screenshots/live-wireframe-inspection-detail-1440.png'),fullPage:true});await click('cleaning-inspection-approve');await settled();assert.deepEqual(inspectionDecisions,['approved']);
  submissions=[submissionFixture({version:2})];await page.evaluate(()=>__cleaningQA.refresh());await click('cleaning-inspection-open');await page.getByText('211호 전체 제출 검수',{exact:true}).waitFor();await click('cleaning-inspection-reject-review');await page.locator('#cleaning-inspection-reason').selectOption('QUALITY_REWORK');await click('cleaning-inspection-reject');await settled();assert.deepEqual(inspectionDecisions,['approved','rejected']);passed.push('관리자 와이어프레임형 사진 상세 · 승인 · 반려/재청소 결정');await click('back');
  submissions=[submissionFixture({version:3})];await page.evaluate(()=>__cleaningQA.refresh());await click('cleaning-inspection-open');await page.getByText('211호 전체 제출 검수',{exact:true}).waitFor();forceNext={path:`/v1/inspections/${ids.submission}/approve`,method:'POST',status:409,code:'CONFLICT'};await click('cleaning-inspection-approve');await settled();assert.equal((await page.evaluate(()=>__cleaningQA.get().errorCode)),'CONFLICT');assert.equal(submissions[0].status,'submitted');passed.push('stale submission 검수 409 차단 · 최신 목록 재조회');

  await page.evaluate(()=>__cleaningQA.view('maids'));await page.locator('[data-action="admin-maid-tab"][data-tab="history"]').click();await page.getByText('주간 근무 기록',{exact:true}).waitFor();assert(await page.getByText('근무 가능일 제출',{exact:true}).isVisible());assert(await page.getByText('1명',{exact:true}).first().isVisible());assert.equal(await page.locator('.work-history-person').count(),2);for(const width of [360,390,768,1440]){await page.setViewportSize({width,height:900});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`work history horizontal overflow at ${width}`);}assert.equal(await page.locator('button:visible').evaluateAll(buttons=>buttons.filter(button=>!(button.getAttribute('aria-label')||button.textContent.trim())).length),0);assert(await page.locator('button:visible').evaluateAll(buttons=>buttons.every(button=>button.getBoundingClientRect().height>=44&&button.getBoundingClientRect().width>=44)));await page.setViewportSize({width:1440,height:1000});await page.evaluate(()=>{document.activeElement?.blur();window.scrollTo(0,0);document.getElementById('toast-region').innerHTML='';});await page.waitForTimeout(200);await page.evaluate(()=>window.scrollTo({top:0,left:0,behavior:'instant'}));await page.screenshot({path:resolve('WIREFRAME/QA/screenshots/live-admin-work-history-1440.png')});passed.push('관리자 주간 근무 기록 API · 가능/통보/실완료 독립 표시');

  await page.locator('[data-action="alerts"]:visible').click();await page.getByText('관리자 운영 알림',{exact:true}).waitFor();await page.locator(`[data-notification-id="${ids.notification}"]`).click();await page.waitForFunction(()=>window.__cleaningQA.get().notifications[0].readAt!==null);assert(requests.some(item=>item.path===`/v1/notifications/${ids.notification}/read`));assert.equal(notifications[0].readAt!==null,true);passed.push('실제 알림 목록 · 읽음 처리 · allowlist 이동 전 서버 재조회');
  forceNext={path:'/v1/notifications',method:'GET',status:401,code:'INVALID_ACCESS_TOKEN'};const unauthorized=await page.evaluate(async()=>{try{await __cleaningQA.api('/v1/notifications',{retryAuth:false});return 'accepted';}catch(error){return `${error.status}:${error.code}`;}});assert.equal(unauthorized,'401:INVALID_ACCESS_TOKEN');passed.push('401 세션 만료와 403 역할 오류 구분');

  await setup('admin');await page.locator('[data-action="cleaning-tab"][data-tab="assignment-today"]').click();await settled();for(const width of [360,390,768,1440]){await page.setViewportSize({width,height:900});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`horizontal overflow at ${width}`);assert(await page.locator('.cleaning-workflow-row .btn:visible').evaluateAll(buttons=>buttons.every(button=>button.getBoundingClientRect().height>=44&&button.getBoundingClientRect().width>=44)));}
  await page.setViewportSize({width:390,height:900});await page.screenshot({path:resolve('WIREFRAME/QA/screenshots/live-wireframe-cleaning-390.png'),fullPage:true});await page.setViewportSize({width:1440,height:1000});await page.screenshot({path:resolve('WIREFRAME/QA/screenshots/live-wireframe-cleaning-1440.png'),fullPage:true});passed.push('배정 API 전용 패널 제거 · 와이어프레임 흐름 복원 · 360/390/768/1440 반응형');
  await page.evaluate(()=>__cleaningQA.view('today'));
  for(const [filter,count] of [['occupied',1],['cleaning',1],['vacant',3],['blocked',1]]){await page.locator(`[data-action="filter-rooms"][data-filter="${filter}"]`).click();assert.equal(await page.locator('[data-live-room]').count(),count,`${filter} summary destination count`);await page.evaluate(()=>__cleaningQA.view('today'));}
  await page.evaluate(()=>__cleaningQA.view('rooms'));assert(await page.locator('.room-list-header').isVisible());assert.equal(await page.getByText('파셜 오션뷰',{exact:true}).count(),2);assert.equal(await page.getByText('패밀리 투룸',{exact:true}).count(),2);assert.equal(await page.getByText('객실 비밀번호',{exact:true}).count(),4);assert.equal(await page.locator('[data-live-room] .room-list-actions .btn').count(),16);assert(await page.locator('.room-list-pin-copy').evaluateAll(nodes=>nodes.every(node=>!node.textContent.includes('PIN 동기화'))));
  const reservationStatusButton=page.locator(`[data-live-room="211"] [data-action="open-live-room-reservation-status"]`);assert.equal(await reservationStatusButton.getAttribute('aria-label'),'211호 예약 현황');await reservationStatusButton.click();await page.getByText('211호 · 예약 현황',{exact:true}).waitFor();assert.equal(await page.locator('[data-live-room-reservation-status] .compact-booking').count(),2);assert(await page.getByRole('button',{name:'+ 예약 등록',exact:true}).isVisible());assert(requests.some(item=>item.path==='/v1/reservations'&&new URL(item.url).searchParams.get('roomId')===ids.room));for(const width of [360,390,768,1440]){await page.setViewportSize({width,height:1000});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`room reservation status overflow at ${width}`);}await page.setViewportSize({width:390,height:900});await page.screenshot({path:resolve('WIREFRAME/QA/screenshots/live-room-reservation-status-390.png')});await page.setViewportSize({width:1440,height:1000});await page.screenshot({path:resolve('WIREFRAME/QA/screenshots/live-room-reservation-status-1440.png')});await page.locator('[data-live-room-reservation-status] [data-action="open-live-reservation-detail"]').first().click();await page.getByText('211호 · 예약 수정',{exact:true}).waitFor();assert.equal(await page.getByText('체크인부터 체크아웃까지 한 고객의 일정을 입력합니다.',{exact:true}).count(),0);assert(await page.getByLabel('체크인 일시',{exact:true}).isVisible());assert(await page.getByLabel('체크아웃 일시',{exact:true}).isVisible());for(const width of [360,390,768,1440]){await page.setViewportSize({width,height:1000});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`reservation modal overflow at ${width}`);}await page.setViewportSize({width:390,height:900});await page.screenshot({path:resolve('WIREFRAME/QA/screenshots/live-wireframe-reservation-modal-390.png')});await page.setViewportSize({width:1440,height:1000});await page.screenshot({path:resolve('WIREFRAME/QA/screenshots/live-wireframe-reservation-modal-1440.png')});await page.keyboard.press('Escape');await page.waitForFunction(()=>!document.body.classList.contains('modal-open'));passed.push('객실 예약 현황 → roomId 조회 · 복수 예약 목록 · 예약 상세');
  await page.locator(`[data-live-room="516"] [data-action="open-live-room-reservation-status"]`).click();await page.getByText('516호 · 예약 현황',{exact:true}).waitFor();assert(await page.getByText('예약 없음',{exact:true}).isVisible());await page.getByRole('button',{name:'+ 예약 등록',exact:true}).click();await page.getByText('516호 · 예약 등록',{exact:true}).waitFor();assert.equal(await page.locator('#live-reservation-room').inputValue(),ids.room3);await page.keyboard.press('Escape');await page.waitForFunction(()=>!document.body.classList.contains('modal-open'));passed.push('예약 없는 객실 현황 → 객실 고정 새 예약 등록');
  await page.locator(`[data-live-room="211"] [data-action="live-pin-show"]`).click();await page.getByText(`211-${pinSentinel}`,{exact:true}).waitFor();await click('live-pin-hide');assert(!(await page.locator('body').innerText()).includes(pinSentinel));
  await page.locator(`[data-live-room="211"] [data-action="live-room-operations"]`).click();await page.getByText('211호 운영 상태',{exact:true}).waitFor();assert(await page.getByText('예약을 다른 객실로 옮기기',{exact:true}).isVisible());for(const width of [360,390,768,1440]){await page.setViewportSize({width,height:1000});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`operation modal overflow at ${width}`);}await page.setViewportSize({width:390,height:900});await page.screenshot({path:resolve('WIREFRAME/QA/screenshots/live-wireframe-operation-modal-390.png')});await page.setViewportSize({width:1440,height:1000});await page.screenshot({path:resolve('WIREFRAME/QA/screenshots/live-wireframe-operation-modal-1440.png')});await page.keyboard.press('Escape');await page.waitForFunction(()=>!document.body.classList.contains('modal-open'));
  await page.locator(`[data-live-room="350"] [data-action="live-room-cleaning"]`).click();await page.getByText('350호 청소 상태',{exact:true}).waitFor();assert(await page.getByText('청소·제출 요약',{exact:true}).isVisible());assert(await page.getByText('폭탄방·현장 특이사항',{exact:true}).isVisible());await page.setViewportSize({width:1440,height:1000});await page.waitForTimeout(100);await page.evaluate(()=>{document.activeElement?.blur();window.scrollTo(0,0);});await page.screenshot({path:resolve('WIREFRAME/QA/screenshots/live-wireframe-room-cleaning-detail-1440.png'),fullPage:true});await click('back');await page.locator('[data-live-room="350"]').waitFor();
  await page.locator(`[data-live-room="350"] [data-action="open-live-room-detail"]`).click();await page.locator('.room-detail-page[data-room-number="350"]').waitFor();assert.equal(await page.locator('#modal-root .modal').count(),0);for(const heading of ['객실 기본정보','예약·입퇴실','객실 상태 수정','촛불 현황','객실 특이사항','청소 작업','운영 상태','객실 변경 이력'])assert(await page.getByText(heading,{exact:true}).isVisible());assert(await page.locator('.sticky-command').getByRole('button',{name:'청소 진행 보기',exact:true}).isVisible());for(const width of [360,390,768,1440]){await page.setViewportSize({width,height:1000});await page.evaluate(()=>window.scrollTo(0,0));assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`room detail overflow at ${width}`);}await page.setViewportSize({width:390,height:900});await page.screenshot({path:resolve('WIREFRAME/QA/screenshots/live-wireframe-room-detail-390.png'),fullPage:true});await page.setViewportSize({width:1440,height:1000});await page.evaluate(()=>window.scrollTo(0,0));await page.screenshot({path:resolve('WIREFRAME/QA/screenshots/live-wireframe-room-detail-1440.png'),fullPage:true});await click('back');await page.locator('[data-live-room="350"]').waitFor();passed.push('객실 카드 4개 버튼 → 예약 현황·운영 상태·청소 상세·객실 전체 상세 와이어프레임 구조');
  for(const width of [360,390,768,1440]){await page.setViewportSize({width,height:900});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`room horizontal overflow at ${width}`);}
  await page.evaluate(()=>window.scrollTo(0,0));await page.setViewportSize({width:390,height:900});await page.screenshot({path:resolve('WIREFRAME/QA/screenshots/live-wireframe-rooms-390.png'),fullPage:true});await page.evaluate(()=>window.scrollTo(0,0));await page.setViewportSize({width:1440,height:1000});await page.screenshot({path:resolve('WIREFRAME/QA/screenshots/live-wireframe-rooms-1440.png'),fullPage:true});passed.push('오늘 요약 4개 버튼 → 기존 객실 목록 필터 · 카드/PIN/4개 액션 와이어프레임 유지');
  await page.locator(`[data-live-room="629"] [data-action="live-pin-edit"]`).click();await page.getByText('629호 객실 비밀번호 수정',{exact:true}).waitFor();await page.setViewportSize({width:390,height:900});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);await page.screenshot({path:resolve('WIREFRAME/QA/screenshots/live-wireframe-pin-sheet-390.png')});await page.locator('#live-room-pin-digits').fill(pinSentinel);await click('live-pin-prepare');await page.getByText('629호 변경 내용 확인',{exact:true}).waitFor();await click('live-pin-confirm');await page.locator('#toast-region').getByText('객실 PIN 변경을 저장했습니다.',{exact:true}).waitFor();const pinWrites=requests.filter(item=>item.path.includes('/pin-changes/'));assert.equal(pinWrites.length,2);assert(pinWrites.every(item=>item.key));assert.equal(pinWrites[0].payload.expectedPinVersion,0);assert.equal(pinWrites[1].payload.expectedPinVersion,0);passed.push('객실 카드 PIN 수정 → 와이어프레임형 확인 시트 · 물리 변경 · version/idempotency 계약');
  const allConsole=[...consoleProblems,...pageErrors].join('\n'),allUrls=requests.map(item=>item.url).join('\n');assert(!allConsole.includes(tokenSentinel)&&!allConsole.includes(pinSentinel)&&!allConsole.includes(guestSentinel));assert(!allUrls.includes(tokenSentinel)&&!allUrls.includes(pinSentinel)&&!allUrls.includes(guestSentinel));assert(requests.filter(item=>item.authorization).every(item=>item.authorization===`Bearer ${tokenSentinel}`));assert.deepEqual(pageErrors,[]);assert.deepEqual(consoleProblems,[]);passed.push('token/PIN/guest PII가 console·URL에 없음');
  resetMaid();attempt={...attempt,status:'field_completed',startedAt:`${date}T10:00:00+09:00`,fieldCompletedAt:`${date}T10:30:00+09:00`};
  photoSlots=['cleaning-proof','bomb-proof','issue-proof'].map((slotKey,index)=>({...collectionSlot(),slotId:[ids.slot1,ids.slot2,ids.slot3][index],slotKey,displayOrder:index,required:index===0,maxPhotos:index===0?20:10}));
  await setup('maid');await page.locator('[data-flat-cleaning-photos]').waitFor();
  assert(await page.locator('[data-action="cleaning-submit"]').isDisabled());
  assert.equal(await page.locator('[data-cleaning-zone]').count(),0);
  const files=count=>Array.from({length:count},(_,index)=>({name:`qa-photo-${index}.jpg`,mimeType:'image/jpeg',buffer:Buffer.from('synthetic-test-image')}));
  const general=()=>page.locator(`[data-slot="${ids.slot1}"][data-upload-source="gallery"]`);
  await page.setViewportSize({width:390,height:900});
  assert.equal(await general().evaluate(input=>input.multiple),true,'mobile gallery supports one multi-image selection');
  assert.equal(await general().getAttribute('capture'),null,'gallery is not forced into single-shot camera mode');
  const issueMemo=()=>page.locator(`#cleaning-issue-memo-${ids.attempt}`);
  await issueMemo().fill('QA draft survives photo selection');
  failCollectionAfter=1;
  await general().setInputFiles(files(3));await settled();
  assert.equal(photoSlots[0].photos.length,1);
  assert.equal(await page.locator(`[data-photo-slot="${ids.slot1}"] [data-cleaning-photo-item]`).count(),1,'partial batch reload shows confirmed server photos');
  assert.equal(await issueMemo().inputValue(),'QA draft survives photo selection');
  const interruptedUpload=requests.filter(item=>item.path.includes('/photos/')&&item.method==='POST').at(-1);
  await click('live-photo-retry');await settled();
  assert.equal(photoSlots[0].photos.length,3);
  await page.waitForFunction(slotId=>__cleaningQA.get().slots[0].slots.find(slot=>slot.slotId===slotId)?.photoCount===3,ids.slot1);
  assert.equal(requests.filter(item=>item.path===interruptedUpload.path&&item.method==='POST').at(-1).key,interruptedUpload.key,'ambiguous upload retries with the same idempotency key');
  await page.locator(`[data-photo-slot="${ids.slot1}"] [data-action="cleaning-photo-delete"]`).first().click();await settled();
  await page.locator(`[data-photo-slot="${ids.slot1}"] [data-action="cleaning-photo-delete"]`).first().click();await settled();
  await page.locator(`[data-photo-slot="${ids.slot1}"] [data-action="cleaning-photo-delete"]`).first().click();await settled();
  await general().setInputFiles(files(21));await settled();assert.equal(photoSlots[0].photos.length,0,'21-image selection is rejected without partial upload');
  await general().setInputFiles(files(1));await settled();assert.equal(photoSlots[0].photos.length,1);assert.equal(await page.locator('[data-action="cleaning-submit"]').isDisabled(),false);
  await page.locator(`[data-photo-slot="${ids.slot1}"] [data-action="cleaning-photo-delete"]`).first().click();await settled();assert.equal(photoSlots[0].photos.length,0);
  await general().setInputFiles(files(20));await settled();assert.equal(photoSlots[0].photos.length,20,'twenty photos upload from one gallery selection');assert(await general().isDisabled());
  for(let removed=0;removed<13;removed++){await page.locator(`[data-photo-slot="${ids.slot1}"] [data-action="cleaning-photo-delete"]`).first().click();await settled();}
  assert.equal(photoSlots[0].photos.length,7);
  await general().setInputFiles(files(14));await settled();assert.equal(photoSlots[0].photos.length,7,'additional selection cannot exceed the remaining capacity');
  await general().setInputFiles(files(13));await settled();assert.equal(photoSlots[0].photos.length,20,'existing seven plus one selection of thirteen is allowed');
  assert.equal(await issueMemo().inputValue(),'QA draft survives photo selection');
  await page.locator(`[data-photo-slot="${ids.slot1}"] [data-action="cleaning-photo-delete"]`).first().click();await settled();assert.equal(photoSlots[0].photos.length,19);assert.equal(await general().isDisabled(),false);
  await page.locator(`[data-slot="${ids.slot2}"][data-upload-source="gallery"]`).setInputFiles(files(1));await settled();
  await click('cleaning-bomb-review');await page.locator('#cleaning-bomb-memo').fill('QA bomb report');await click('cleaning-bomb-save');await settled();
  assert.deepEqual(requests.filter(item=>item.path.endsWith('/bomb-room-reports')).at(-1).payload.evidencePhotoIds,photoSlots[1].photos.map(photo=>photo.photoId));
  await page.locator(`[data-slot="${ids.slot3}"][data-upload-source="gallery"]`).setInputFiles(files(1));await settled();
  await page.locator(`#cleaning-issue-memo-${ids.attempt}`).fill('QA room issue');await click('cleaning-issue-save');await settled();
  assert.deepEqual(requests.filter(item=>item.path.endsWith('/room-issues')).at(-1).payload.evidencePhotoIds,photoSlots[2].photos.map(photo=>photo.photoId));
  assert.equal(await issueMemo().inputValue(),'','successful issue submission clears only its draft');
  await page.locator('[data-action="live-cleaning-photo"]:not([disabled])').first().click();await page.getByRole('dialog').waitFor();await page.keyboard.press('Escape');
  for(const width of [360,390,768,1440]){await page.setViewportSize({width,height:900});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`flat photos overflow at ${width}`);}
  await page.setViewportSize({width:390,height:900});await page.evaluate(()=>{window.scrollTo(0,0);document.getElementById('toast-region').innerHTML='';});await page.screenshot({path:resolve('WIREFRAME/QA/screenshots/live-flat-cleaning-photos-390.png'),fullPage:true});
  await page.setViewportSize({width:1440,height:1000});await page.evaluate(()=>{window.scrollTo(0,0);document.getElementById('toast-region').innerHTML='';});await page.screenshot({path:resolve('WIREFRAME/QA/screenshots/live-flat-cleaning-photos-1440.png'),fullPage:true});
  submissions=[{...submissionFixture({status:'approved'}),roomIssues:[{memo:'QA room issue'}],photos:photoSlots.flatMap(slot=>slot.photos.map(photo=>({...photo,slotKey:slot.slotKey,label:slot.slotKey}))),bombReport:{memo:'QA bomb report',evidencePhotoIds:photoSlots[1].photos.map(photo=>photo.photoId)}}];
  await page.locator('[data-action="nav"][data-view="done"]:visible').first().click();await click('live-cleaning-history-detail');await page.getByText('211호 청소 이력',{exact:true}).waitFor();
  assert.equal(await page.locator('[data-action="cleaning-inspection-approve"]').count(),0);assert(await page.getByText('QA room issue',{exact:true}).isVisible());
  await page.locator('[data-action="live-inspection-photo"]:not([disabled])').first().click();await page.getByRole('dialog').waitFor();await page.goBack();await page.getByRole('dialog').waitFor({state:'hidden'});assert(await page.getByText('211호 청소 이력',{exact:true}).isVisible());
  await page.evaluate(()=>window.scrollTo(0,0));await page.screenshot({path:resolve('WIREFRAME/QA/screenshots/live-history-photos-1440.png'),fullPage:true});
  submissions=[{...submissionFixture(),bombReportId:'qa-bomb',bombReport:{memo:'QA bomb',evidencePhotoIds:[ids.photo3]},photos:[...submissionFixture().photos,{photoId:ids.photo3,slotKey:'bomb-proof',label:'폭탄방 증빙',photoVersion:1}]}];await setup('admin');await page.locator('[data-action="cleaning-tab"][data-tab="inspection"]').click();await settled();await click('cleaning-inspection-open');await page.locator('[data-action="cleaning-inspection-bomb-reject"]:enabled').waitFor();assert(await page.locator('[data-action="cleaning-inspection-approve"]').isDisabled());assert(await page.locator('[data-action="cleaning-inspection-reject-review"]').isDisabled());await click('cleaning-inspection-bomb-reject');await settled();await page.locator('[data-action="cleaning-inspection-approve"]:enabled').waitFor();assert.equal(submissions[0].bombDecision,'rejected');passed.push('폭탄방 판정 전 전체 검수 차단 · 증빙 로드 후 불인정 가능 · 결정 후 승인 해제');
  assert.deepEqual(pageErrors,[]);assert.deepEqual(consoleProblems,[]);
  passed.push('일반 사진 0/1/20/21장 · 개별 삭제 · 폭탄방/특이사항 분리 · 최근 이력 사진 확대·뒤로가기');
  const optimized=await page.evaluate(async()=>{const canvas=document.createElement('canvas');canvas.width=4000;canvas.height=2400;const ctx=canvas.getContext('2d');ctx.fillStyle='#125b70';ctx.fillRect(0,0,4000,2400);const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.98)),result=await __cleaningQA.optimize(new File([blob],'qa-large.jpg',{type:'image/jpeg'})),bitmap=await createImageBitmap(result);return {before:blob.size,after:result.size,width:bitmap.width,height:bitmap.height,type:result.type};});assert(optimized.after<optimized.before);assert.equal(optimized.width,1920);assert.equal(optimized.height,1152);assert.equal(optimized.type,'image/jpeg');passed.push('디코딩 가능한 모바일 사진 긴 변 1920px · 더 작은 JPEG만 전송');
  queueSlots=[{...collectionSlot(),slotId:queueSlotId,slotKey:'cleaning-proof',required:true,maxPhotos:20}];assignments.push(assignmentFixture({id:ids.assignment2,target:ids.target2,roomId:ids.room2,room:'350'}));photoSlots[0].photos=[];photoSlots[0].photoCount=0;photoSlots[0].uploadStatus='missing';await setup('maid');uploadDelay=150;
  await page.locator(`[data-slot="${ids.slot1}"][data-upload-source="gallery"]`).setInputFiles(files(2));
  const secondGallery=page.locator(`[data-slot="${queueSlotId}"][data-upload-source="gallery"]`);assert.equal(await secondGallery.isDisabled(),false,'another room remains selectable during upload');await secondGallery.setInputFiles(files(2));
  await page.locator('[data-action="nav"][data-view="done"]:visible').first().click();await settled();assert.equal(photoSlots[0].photos.length,2);assert.equal(queueSlots[0].photos.length,2);assert.equal(maxUploadsActive,1);uploadDelay=0;passed.push('다른 객실 사진 추가 · 내부 화면 이동 중 큐 유지 · 앱 전체 동시 업로드 1건');
  assert.deepEqual(pageErrors,[]);assert.deepEqual(consoleProblems,[]);
  }
  passed.forEach(item=>console.log(`[ok] ${item}`));console.log(`Environment: Chromium ${await browser.version()} via Playwright; Browser plugin unavailable. All mutation endpoints were intercepted local fixtures; production writes were not executed.`);
}catch(error){console.error('recent requests',requests.slice(-8));console.error('attempt',attempt,'slots',photoSlots);console.error('queue state',await page.evaluate(()=>__cleaningQA.get().queue));console.error('page errors',pageErrors);console.error('console problems',consoleProblems);await page.screenshot({path:'cleaning-api-qa-failure.png',fullPage:true});throw error;}finally{await browser.close();}
