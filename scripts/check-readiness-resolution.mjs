#!/usr/bin/env node
import assert from 'node:assert/strict';
import { mkdir,readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';

const {chromium}=createRequire(import.meta.url)('playwright');
const origin='http://127.0.0.1:4188',evidence=process.env.RMS_QA_EVIDENCE||'WIREFRAME/QA/screenshots';
const id=n=>'22222222-0000-4000-8000-'+String(n).padStart(12,'0'),day='2026-12-10',now=day+'T18:10:00+09:00';
const roomId=id(1),reservationId=id(2),rooms='/v1/rooms',detail=rooms+'/'+roomId,resolutionPath=detail+'/readiness-resolution',reservationPath='/v1/reservations';
const baseRoom={id:roomId,roomNumber:'888',nextReservationId:null,serviceDate:day,roomTypeCode:'standard',roomTypeName:'합성 객실 · 데모',elevatorZone:'A',
  projectionMode:'LIVE',evaluatedAt:now,serverTime:now,stateVersion:9,initialReadinessStatus:'NOT_APPLICABLE',reservationPhase:'none',displayReservationId:null,
  arrival:{status:'NONE',actualCheckInAt:null,recordedAt:null},occupied:false,cleaningRequired:false,detailConditionCodes:[],blockingReasonCodes:[],readinessReasonCodes:['CLEANING_REQUIRED','PIN_UNCONFIGURED'],
  candleCount:0,allocationBlocked:false,allocationReady:false,pinSyncStatus:'unconfigured',dataStatus:'verified',roomWorkflow:{complete:true,incomplete:false,stages:[]}};
const baseResolution={roomId,roomStateVersion:9,evaluatedAt:now,initialReadinessStatus:'NOT_APPLICABLE',fieldReadinessStatus:'NEEDS_CONFIRMATION',
  readinessReasonCodes:baseRoom.readinessReasonCodes,allowedActions:['CONFIRM_FIELD_READINESS','CREATE_ADDITIONAL_CLEANING_REQUEST'],activeCleaningTargetIds:[]};
const confirmed={...baseResolution,fieldReadinessStatus:'CONFIRMED',roomStateVersion:10,readinessReasonCodes:['PIN_UNCONFIGURED'],allowedActions:['RESOLVE_ROOM_BLOCKS']};
const reservation={id:reservationId,roomId,reservationType:'standard',version:8,status:'active',guestCount:2,checkInAt:day+'T16:00:00+09:00',checkOutAt:'2026-12-11T11:00:00+09:00',actualCheckInAt:day+'T16:32:00+09:00',actualCheckoutAt:null};
const arrival={status:'CHECKED_IN',actualCheckInAt:reservation.actualCheckInAt,actualCheckInSource:'OPERATOR_CONFIRMED',actualCheckInRecordedAt:day+'T17:42:00+09:00',recordedAt:day+'T10:05:00+09:00'};
const guestRoom={...baseRoom,roomNumber:'637',displayReservationId:reservationId,displayCheckInAt:reservation.checkInAt,displayCheckOutAt:reservation.checkOutAt,
  occupied:true,reservationPhase:'current',arrival,readinessReasonCodes:[],pinSyncStatus:'verified',roomWorkflow:{complete:true,incomplete:false,stages:[]}};
const source=await readFile('WIREFRAME/index.html','utf8');
const fixture=`window.qa={setup({room,items,selectedDay}){
  LIVE_RUNTIME.authGeneration++;LIVE_RUNTIME.mode='live';LIVE_RUNTIME.status='ready';
  LIVE_RUNTIME.config={apiBaseUrl:'${origin}/qa-api',featureFlags:{optionalCleaningWorkflow:true,assignmentPlanningDate:true}};
  state.remote=initialRemoteState();state.role='admin';state.liveView='rooms';state.detail=null;rawCloseModal();
  state.remote.auth={...state.remote.auth,status:'authenticated',user:{profileId:'${id(3)}',role:'admin',displayName:'합성 관리자 · 데모',mustChangePassword:false},session:{accessToken:'synthetic-access',expiresAt:Date.now()+3600000}};
  for(const name of ['rooms','accounts','roomTypes','reservations','notifications','availability','complaints'])Object.assign(state.remote[name],{status:'ready',lastSuccessAt:new Date().toISOString()});
  state.remote.operationalDate=selectedDay;state.remote.rooms.items=[room];state.remote.reservations.items=items;
  state.remote.roomTypes.items=[{code:'standard',baseOccupancy:2,maxOccupancy:3,displayName:'합성 객실 · 데모'}];
  state.remote.roomRecords.set(room.id,{status:'ready',events:[],blocks:[],issues:[],reports:[]});
  liveRoomDetail=room;liveRoomDetailSequence++;Object.assign(cleaningState(),{status:'ready',serviceDate:'${day}'});
  syncAuthState(state);render();writePageHistory(historyRouteSnapshot(),'replace');
},rerender:()=>render(),allowed:action=>liveReadinessAllowed(state.remote.roomReadiness,action),
  wrongDay:()=>{state.remote.operationalDate='2026-12-11';},busy:()=>liveConnectionBusy,
  role:role=>{state.remote.auth.user.role=role;},requirePassword:()=>{state.remote.auth.user.mustChangePassword=true;},
  record:liveStayRecordMarkup,detail:()=>openLiveReservationDetail('${reservationId}'),uncertain:()=>!!uncertainLiveMutation};`;
await mkdir(evidence,{recursive:true});
const browser=await chromium.launch({headless:true,...(process.env.RMS_QA_CHROMIUM_EXECUTABLE?{executablePath:process.env.RMS_QA_CHROMIUM_EXECUTABLE}:{})});
const page=await browser.newPage({viewport:{width:390,height:860},locale:'ko-KR',timezoneId:'UTC',serviceWorkers:'block',reducedMotion:'reduce'});
page.setDefaultTimeout(5500);await page.clock.setFixedTime(new Date(now));
let room,resolution,items,mode='',pauseResolution;
const reads=[],writes=[],errors=[];
page.on('pageerror',error=>errors.push(String(error)));
page.on('console',event=>{if(['warning','error'].includes(event.type())&&!event.text().startsWith('Failed to load resource:'))errors.push(event.text());});
await page.route('**/*',async route=>{
  const request=route.request(),url=new URL(request.url()),json=(value,status=200)=>route.fulfill({status,json:value});
  assert.equal(url.origin,origin,'External network prohibited');
  if(url.pathname==='/index.html')return route.fulfill({contentType:'text/html',body:source.replace('      void bootApplication();',fixture)});
  if(!url.pathname.startsWith('/qa-api/'))return route.fulfill({status:204});
  const path=url.pathname.slice(7);
  if(request.method()==='GET'){
    reads.push(path);
    if(path===resolutionPath){
      assert.equal(url.search,'');const snapshot=resolution;
      if(pauseResolution)await pauseResolution;
      return json({resolution:snapshot});
    }
    if(path===rooms)return json({rooms:[room]});
    if(path===detail+'/fixed-memo')return json({fixedMemo:{roomId,version:0,memo:null,updatedAt:null}});
    if(path.startsWith(detail+'/'))return json({roomId,roomStateVersion:room.stateVersion,items:[],nextCursor:null});
    if(path===reservationPath)return json({reservations:items});
    if(path===reservationPath+'/'+reservationId)return json({reservation:{...items[0],guestName:'합성 고객 · 데모'}});
    if(path==='/v1/assignments')return json({assignments:[]});
    if(path==='/v1/assignments/commit-impact')return json({impact:{serviceDate:day,remainingUnassignedTargets:[],committableDrafts:[],blockedDrafts:[]}});
  }else{
    const body=request.postDataJSON(),key=request.headers()['idempotency-key'];writes.push({path,body,key});
    assert.equal(request.method(),'POST');assert.match(key,/^[a-f0-9-]{36}$/i);
    if(path===detail+'/readiness/confirm'){
      assert.deepEqual(body,{confirmed:true,expectedRoomVersion:9});
      room={...room,stateVersion:10,readinessReasonCodes:confirmed.readinessReasonCodes};resolution=confirmed;
      if(mode==='conflict')return json({error:{code:'ROOM_FIELD_READINESS_NOT_ELIGIBLE'}},409);
      return json({confirmation:{roomId,roomStateVersion:mode==='invalid'?11:10,confirmedAt:now}});
    }
    if(path===reservationPath+'/cleaning-requests'){
      assert.deepEqual(body,{roomId,cleaningKind:'additional',serviceDate:day,availableFrom:day+'T18:30:00+09:00',dueAt:null,expectedRoomVersion:9,reasonCode:'ROOM_READINESS_CLEANING_REQUIRED'});
      room={...room,stateVersion:10,cleaningRequired:true};resolution={...baseResolution,roomStateVersion:10,fieldReadinessStatus:'NOT_APPLICABLE',allowedActions:['PROCESS_ACTIVE_CLEANING'],activeCleaningTargetIds:[id(4)]};
      return json({cleaningRequest:{...body,id:id(5),reservationId:null,version:1,status:'requested'}},201);
    }
  }
  errors.push(request.method()+' '+path);return json({},404);
});
const action=name=>page.locator('[data-action="'+name+'"]:visible').first();
const status=page.locator('room-readiness'),field=action('live-field-readiness-review'),save=action('live-connection-confirm');
async function setup(nextRoom=baseRoom,nextResolution=baseResolution,records=[],selectedDay=day){
  room=nextRoom;resolution=nextResolution;items=records;
  await page.evaluate(input=>qa.setup(input),{room,items,selectedDay});
  await expand();
}
async function expand(){
  const summary=page.locator('.room-detail-page .detail-extra:not([open]) > summary');
  if(await summary.count())await summary.first().click();
}
async function readComplete(){await page.waitForFunction(()=>{const el=document.querySelector('room-readiness');return el&&!el.querySelector('[role=status]');});}
async function settled(){await page.waitForFunction(()=>!qa.busy()&&!document.querySelector('#modal-root [role=dialog]'));await readComplete();}
async function widths(capture=''){
  for(const width of [360,390,768,1440]){
    await page.setViewportSize({width,height:860});
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('room-readiness, [role=dialog]')].every(el=>el.scrollWidth<=el.clientWidth+1)),width+'px overflow');
    if(capture&&[390,1440].includes(width))await page.screenshot({path:evidence+'/'+capture+'-'+width+'.png'});
  }
}
try{
  await page.goto(origin+'/index.html');
  const observedRoom={...baseRoom,roomNumber:'142',stateVersion:10,readinessReasonCodes:confirmed.readinessReasonCodes};
  await setup(observedRoom,confirmed);await readComplete();
  assert.match(await status.innerText(),/현장 준비 확인 완료/);
  assert.equal((await page.locator('.room-detail-page').innerText()).match(/PIN 미설정/g)?.length,1);
  assert.equal(await status.locator('button').count(),0);
  await widths('readiness-confirmed-pin');await page.setViewportSize({width:390,height:860});
  const initialReads=reads.filter(path=>path===resolutionPath).length;
  let resume;pauseResolution=new Promise(resolve=>{resume=resolve;});
  await setup();await status.getByRole('status').waitFor();await page.evaluate(()=>qa.rerender());assert(await status.isVisible());assert.equal(await field.count(),0);
  resume();pauseResolution=null;await field.waitFor();assert.equal(reads.filter(path=>path===resolutionPath).length,initialReads+1);
  await widths();await field.focus();await page.keyboard.press('Enter');await save.waitFor();await widths();
  await page.keyboard.press('Escape');await page.waitForFunction(()=>document.activeElement.dataset.action==='live-field-readiness-review');
  assert.equal(writes.length,0);await field.click();await save.evaluate(button=>{button.click();button.click();});await settled();
  assert.equal(writes.length,1);assert(reads.includes(rooms)&&reads.includes(reservationPath));assert.equal(reads.filter(path=>path===resolutionPath).length,initialReads+2);
  assert.match(await status.innerText(),/현장 준비 확인 완료/);assert.match(await page.locator('.room-detail-page').innerText(),/PIN 미설정/);
  assert.match(await page.locator('.room-detail-page').innerText(),/운영 제한/);assert.equal(await field.count(),0);
  await page.setViewportSize({width:390,height:860});
  await setup({...baseRoom,stateVersion:10},{...confirmed,allowedActions:['CONFIRM_FIELD_READINESS']});await readComplete();assert.equal(await field.count(),0);
  for(const [roomPatch,patch] of [
    [{},{allowedActions:[]}],[{candleCount:2},{}],[{allocationBlocked:true},{}],[{cleaningRequired:true},{}],[{arrival,occupied:true},{}],
    [{},{activeCleaningTargetIds:[id(8)]}],[{},{readinessReasonCodes:['OPERATION_BLOCKED']}],[{},{readinessReasonCodes:['ROOM_ISSUE_BLOCKED']}],
    [{},{roomId:id(4)}],[{},{initialReadinessStatus:'NEEDS_CONFIRMATION'}],[{},{evaluatedAt:'2026-12-09T23:59:00+09:00'}],[{},{roomStateVersion:8}]
  ]){
    await setup({...baseRoom,...roomPatch},{...baseResolution,...patch});await readComplete();
    assert.equal(await field.count(),0,JSON.stringify({roomPatch,patch}));assert.equal(await action('live-initial-readiness-review').count(),0);
  }
  resolution=baseResolution;await action('live-readiness-retry').click();await field.waitFor();
  await page.evaluate(()=>qa.role('maid'));assert(!await page.evaluate(()=>qa.allowed('CONFIRM_FIELD_READINESS')));
  await page.evaluate(()=>{qa.role('admin');qa.requirePassword();});assert(!await page.evaluate(()=>qa.allowed('CONFIRM_FIELD_READINESS')));
  const beforeDates=reads.filter(path=>path===resolutionPath).length;
  for(const [patch,date] of [[{projectionMode:'HISTORICAL'},day],[{initialReadinessStatus:null},day],[{dateOnly:true},day],[{},'2026-12-09'],[{},'2026-12-11']]){
    await setup({...baseRoom,...patch},baseResolution,[],date);assert.equal(await status.count(),0);
  }
  assert.equal(reads.filter(path=>path===resolutionPath).length,beforeDates);
  await setup({...baseRoom,initialReadinessStatus:'FIRST_USE_READY',readinessReasonCodes:[],pinSyncStatus:'verified',allocationReady:true,arrival:{status:'SCHEDULED',checkInReady:true,reasonCodes:[]}},
    {...baseResolution,initialReadinessStatus:'FIRST_USE_READY',fieldReadinessStatus:'NOT_APPLICABLE',readinessReasonCodes:[],allowedActions:[]});
  await readComplete();assert.match(await status.innerText(),/미사용 객실/);assert.equal(await status.locator('button').count(),0);
  await setup();await field.click();await page.evaluate(()=>qa.wrongDay());await save.click();await page.waitForFunction(()=>!qa.busy());assert.equal(writes.length,1);
  mode='conflict';await setup();await field.click();await save.click();await settled();assert.equal(await field.count(),0);
  assert.match(await status.innerText(),/현장 준비 확인 완료/);assert.equal(writes.length,2);assert.notEqual(writes[0].key,writes[1].key);
  mode='';await setup(baseRoom,baseResolution,[reservation]);await action('live-readiness-cleaning').click();
  assert(await page.locator('#live-cleaning-kind').isDisabled());assert.equal(await page.locator('#live-cleaning-kind').inputValue(),'additional');
  assert.equal(await page.locator('#live-cleaning-reservation option:checked').innerText(),'예약 없음 · 추가 청소');
  await page.locator('#live-cleaning-from').fill(day+'T18:30');await action('submit-live-cleaning-request').click();await save.click();await settled();
  assert.equal(writes.length,3);assert.match(await status.innerText(),/진행할 청소 1건/);assert.equal(await field.count(),0);
  const noActions={...baseResolution,allowedActions:[],readinessReasonCodes:[],fieldReadinessStatus:'NOT_APPLICABLE'};
  await setup(guestRoom,noActions,[reservation]);await readComplete();
  const info=await page.locator('.room-detail-page').innerText();
  for(const [label,time] of [['실제 입실','16:32'],['입실 근거','관리자 현장 확인'],['입실 기록 시각','17:42'],['예약 등록 시각','10:05'],['예약 체크인','16:00']])assert(info.includes(label)&&info.includes(time),label);
  const helper=(r,room)=>page.evaluate(([r,room])=>qa.record(r,room),[r,room]);
  assert.match(await helper(reservation,guestRoom),/관리자 현장 확인/);
  assert.doesNotMatch(await helper({...reservation,id:id(9)},guestRoom),/관리자 현장 확인|17:42/);
  assert.doesNotMatch(await helper({...reservation,actualCheckInAt:now},guestRoom),/관리자 현장 확인|17:42/);
  for(const [source,label] of [['SCHEDULER_PROCESSING_TIME','실제 도착 시각 미확인'],['LEGACY_UNVERIFIED','이전 기록'],[null,'근거 미제공']]){
    const record=await helper(reservation,{...guestRoom,arrival:{...arrival,actualCheckInSource:source,actualCheckInRecordedAt:null}});
    assert(record.includes(label));assert.doesNotMatch(record,/실제 입실|10:05|17:42/);
  }
  const departed={...reservation,status:'checked_out',checkInAt:'2026-12-09T16:00:00+09:00',actualCheckInAt:'2026-12-09T17:00:00+09:00',checkOutAt:day+'T11:00:00+09:00',actualCheckoutAt:day+'T00:30:00Z'};
  await setup({...baseRoom,roomNumber:'637'},noActions,[departed,{...departed,id:id(10),roomId:id(9),actualCheckoutAt:now}]);
  await readComplete();assert.match(await page.locator('.room-detail-page').innerText(),/최근 실제 퇴실\s+.*09:30/);
  await page.evaluate(()=>qa.detail());const dialog=page.locator('#modal-root [role=dialog]');assert.match(await dialog.innerText(),/실제 퇴실.*09:30/);
  assert.equal(await dialog.locator('input:not(#extend-stay-time):not(#extend-stay-confirm)').count(),0);await page.keyboard.press('Escape');await dialog.waitFor({state:'hidden'});
  mode='invalid';await setup();await field.click();await save.click();await page.waitForFunction(()=>qa.uncertain()&&!qa.busy());
  assert.equal(writes.length,4);assert.deepEqual(errors,[]);
  console.log('PASS: current admin resolution, duplicate prevention, separate PIN, stale/date/role guards, conflict refresh, additional cleaning, receipt, check-in evidence and checkout, 360/390/768/1440px.');
}finally{await browser.close();}
