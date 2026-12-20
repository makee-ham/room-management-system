#!/usr/bin/env node
// Synthetic assignments only. Every request is intercepted. Never record screenshots or PIN values.
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {readFile,mkdir} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {emptyRoomFixedMemoFixture} from './empty-room-fixed-memo-fixture.mjs';

const {chromium}=createRequire(import.meta.url)('playwright');
const source=await readFile('WIREFRAME/index.html','utf8');
const origin='http://127.0.0.1:4177',api='https://aodikrxcczbogjpsjwjt.supabase.co/functions/v1/api';
const date='2026-11-06',now=date+'T03:00:00Z';
const id=n=>'79000000-0000-4000-8000-'+String(n).padStart(12,'0');
const rows=Array.from({length:11},(_,i)=>({
  assignmentId:id(10+i),cleaningTargetId:id(30+i),roomId:id(50+i),roomNumber:String(201+i),
  roomTypeCode:'standard',roomTypeName:'QA',maidProfileId:id(1),maidDisplayName:'QA 메이드',
  serviceDate:date,revision:2+i,targetAssignmentVersion:12+i,isCurrent:true,cleaningKind:'checkout',
  notifiedAt:date+'T00:00:00Z',feeSnapshot:16000,availableFrom:date+'T01:00:00Z'
}));
const [A,B,C,D,sameRoom,future,other,draft,old,cancelled,ended]=rows;
Object.assign(sameRoom,{roomId:A.roomId,roomNumber:A.roomNumber});
future.availableFrom=date+'T06:00:00Z';
other.maidProfileId=id(2);draft.notifiedAt=null;old.isCurrent=false;
cancelled.targetStatus='cancelled';ended.endedAt=now;
const allowed=[A,B,C,D,sameRoom,future];
const attempts=rows.map(({assignmentId,revision},i)=>({
  attemptId:id(70+i),assignmentId,assignmentRevision:revision,executionVersion:21+i,
  status:i?'scheduled':'in_progress',startedAt:i?null:date+'T02:00:00Z',fieldCompletedAt:null
}));
const attempt=row=>attempts[rows.indexOf(row)];
const boot=`window.qa={
  setup:async()=>{
    LIVE_RUNTIME.mode='live';LIVE_RUNTIME.status='ready';LIVE_RUNTIME.authGeneration++;
    LIVE_RUNTIME.config=normalizeRuntimeConfig({apiBaseUrl:'${api}',supabaseUrl:'https://aodikrxcczbogjpsjwjt.supabase.co',
      supabasePublishableKey:'sb_publishable_qa_fixture_not_a_real_key_1234567890',featureFlags:{optionalCleaningWorkflow:true,photoUploadSnapshot:true}});
    state.remote=initialRemoteState();state.role='maid';state.liveView='my';
    state.remote.auth={...state.remote.auth,status:'authenticated',user:{profileId:'${id(1)}',role:'maid',displayName:'QA 메이드'},
      session:{accessToken:'qa-fixture',expiresAt:Date.now()+3600000}};
    for(const key of ['rooms','notifications','complaints','availability','cleaningHistory'])Object.assign(state.remote[key],{status:'ready',lastSuccessAt:new Date().toISOString()});
    syncAuthState(state);await loadLiveCleaning();
  },
  busy:()=>cleaningState().busy,
  reload:()=>loadLiveCleaning(),
  start:id=>executeLiveAttempt(id,'start'),
  cancel:id=>saveLiveCancelRequest(id),
  reveal:row=>revealLiveRoomPin(row.roomId,row.assignmentId),
  hide:()=>clearLivePageSecretsForHide(),
  masked:()=>!livePinRevealSecret&&!document.querySelector('.room-list-pin-manager .sensitive-value'),
  error:()=>cleaningState().error?.code,
  status:ids=>ids.map(id=>{
    const slice=cleaningState(),a=slice.attempts.get(id);
    return [a.status,slice.leases.has(a.attemptId),slice.photoSlots.get(a.attemptId)?.slots[0].slotId];
  }),
  lifecycle:async(id,other)=>{
    state.remote.auth.user={role:'admin',profileId:'${id(3)}',displayName:'QA 관리자'};syncAuthState(state);rawCloseModal();
    const slice=cleaningState(),current={...slice.attempts.get(id),maidProfileId:'${id(1)}'};
    if(other)slice.assignments.find(row=>row.assignmentId===other).maidProfileId='${id(2)}';
    await openLiveAttemptLifecycle(id,document.activeElement,{attempt:current});
  },
  resume:other=>{
    rawCloseModal();state.remote.auth.user={profileId:'${id(1)}',role:'maid',displayName:'QA 메이드'};
    cleaningState().assignments.find(row=>row.assignmentId===other).maidProfileId='${id(1)}';syncAuthState(state);render();
  },
  demo:()=>{
    rawCloseModal();LIVE_RUNTIME.mode='demo';state=makeScenario(0);
    writeAuthSession(authAccounts().find(a=>a.maidId==='m1'));syncAuthState(state);
    state.maidView='my';state.time='12:00';state.detail=null;
    for(const no of ['528','540']){
      ROOMS.find(room=>room.no===no).assignee=signedInMaidName();state.jobs[no]='claimed';
      beginCleaningAttempt(no,{performerId:signedInMaidId(),performerName:signedInMaidName(),accessStart:'10:00'});
    }
    render();
  },
  active:()=>activeCleaningRoomsFor().sort(),
  demoStart:no=>{
    const button=document.createElement('button');button.dataset.action='start-cleaning';button.dataset.id=no;
    document.body.append(button);button.click();button.remove();
  }
};`;
const html=source.replace('\n      void bootApplication();',boot);
const browser=await chromium.launch({headless:true,executablePath:process.env.RMS_QA_BROWSER_EXECUTABLE});
const page=await browser.newPage({viewport:{width:390,height:900},serviceWorkers:'block',timezoneId:'Asia/Seoul'});
page.setDefaultTimeout(6000);
await page.clock.install({time:new Date(now)});
const requests=[],submissions=[],unexpected=[],marker=randomUUID();
let nextError=null,releaseReveal=null,delayReveal=false,pageErrors=0,leaked=false;
page.on('pageerror',()=>pageErrors++);
page.on('console',message=>{if(message.text().includes(marker))leaked=true;});
const json=(route,data,status=200)=>route.fulfill({status,contentType:'application/json',json:data});
await page.route('**/*',async route=>{
  const request=route.request(),url=new URL(request.url()),method=request.method();
  if(url.origin===origin&&url.pathname==='/index.html')return route.fulfill({contentType:'text/html',body:html});
  const fixed=emptyRoomFixedMemoFixture(route,api);if(fixed)return fixed;
  if(!request.url().startsWith(api+'/')){unexpected.push(url.origin);return route.abort();}
  const path=url.pathname.slice('/functions/v1/api'.length);
  const body=method==='POST'?request.postDataJSON():null;
  if(path==='/v1/assignments')return json(route,{assignments:rows});
  if(path==='/v1/assignment-change-requests')return json(route,{requests:[],nextCursor:null});
  if(path==='/v1/notifications/unread-count')return json(route,{unreadCount:0});
  if(path==='/v1/attempts/current/batch'){
    const items=body.assignmentIds.map(key=>{
      const row=rows.find(r=>r.assignmentId===key);
      if(!allowed.includes(row))unexpected.push('out-of-scope batch row');
      return {assignmentId:key,assignmentRevision:row.revision,attempt:attempt(row)};
    });
    return json(route,{items});
  }
  if(body)requests.push({path,body});
  if(path.endsWith('/pin/reveal')){
    const row=allowed.find(row=>row.roomId===path.split('/')[3]&&row.assignmentId===body.assignmentId);
    if(!row){unexpected.push('out-of-scope reveal');return json(route,{error:{code:'PIN_ACCESS_REQUIRED'}},403);}
    if(delayReveal)await new Promise(resolve=>{releaseReveal=resolve;});
    return json(route,{pin:{roomId:row.roomId,credential:marker+row.roomNumber,pinVersion:1,clearAfterSeconds:60,expiresAt:date+'T04:00:00Z'}});
  }
  if(path.endsWith('/cancellation-requests'))return json(route,{request:{requestId:id(110)}});
  if(path==='/v1/rooms/candles')return json(route,{items:[{roomId:url.searchParams.get('roomId'),count:3,roomStateVersion:1}]});
  if(path.endsWith('/supplemental-room-issues'))return json(route,{source:{sourceSubmissionId:id(111),sourceStatus:'submitted'},reports:[]});
  const i=attempts.findIndex(a=>path.startsWith('/v1/attempts/'+a.attemptId+'/'));
  if(i>=0){
    const row=rows[i],a=attempts[i];
    if(path.endsWith('/photo-slots'))return json(route,{attemptId:a.attemptId,assignmentId:row.assignmentId,assignmentRevision:row.revision,
      slots:[{slotId:id(90+i),slotKey:'cleaning-proof',required:true,maxPhotos:10,collectionRevision:1,photoCount:1,uploadStatus:'verified',
        photos:[{photoId:id(120+i),photoItemId:id(140+i),itemRevision:1,displayOrder:1,uploadStatus:'verified',mediaAvailability:'expired'}]}]});
    if(path.endsWith('/start-with-lease')){
      if(nextError){const code=nextError;nextError=null;return json(route,{error:{code}},409);}
      Object.assign(a,{status:'in_progress',startedAt:now,executionVersion:a.executionVersion+1});
      return json(route,{attempt:a,serverTime:now,lease:{attemptId:a.attemptId,assignmentId:row.assignmentId,assignmentRevision:row.revision,expiresAt:date+'T05:00:00Z'}});
    }
    if(path.endsWith('/complete-field-work')){
      Object.assign(a,{status:'field_completed',fieldCompletedAt:now,executionVersion:a.executionVersion+1});return json(route,{attempt:a});
    }
    if(path.endsWith('/submissions')){
      if(body){
        const submission={id:id(111),assignmentId:a.assignmentId,attemptId:a.attemptId,current:true,status:'submitted',submittedAt:now,candleCount:body.candleCount};
        submissions.push(submission);a.status='submitted';a.executionVersion++;return json(route,{submission});
      }
      return json(route,{submissions:submissions.filter(s=>s.attemptId===a.attemptId)});
    }
  }
  unexpected.push(method+' '+path);return json(route,{error:{code:'QA_UNEXPECTED'}},400);
});
const card=row=>page.locator('[data-maid-room-task="'+row.assignmentId+'"]');
const action=(row,name)=>card(row).locator('[data-action="'+name+'"]');
const settled=()=>page.waitForFunction(()=>!qa.busy());
const status=()=>page.evaluate(ids=>qa.status(ids),[A,B,C].map(r=>r.assignmentId));
const masked=()=>page.evaluate(()=>qa.masked());
const execution=row=>({expectedExecutionVersion:attempt(row).executionVersion,expectedAssignmentId:row.assignmentId,expectedAssignmentRevision:row.revision});
const open=async row=>{
  await action(row,'cleaning-maid-room-toggle').click();
  await action(row,'live-pin-show').waitFor();
};
const reveal=async row=>{
  await action(row,'live-pin-show').click();await settled();
  assert.deepEqual(requests.at(-1),{path:'/v1/rooms/'+row.roomId+'/pin/reveal',body:{assignmentId:row.assignmentId}});
  const visible=page.locator('.room-list-pin-manager .sensitive-value');
  assert.equal(await visible.count(),1);
  assert(await visible.evaluate((el,expected)=>el.textContent===expected,marker+row.roomNumber));
};
try{
  await page.goto(origin+'/index.html');await page.evaluate(()=>qa.setup());
  assert.equal(await page.locator('[data-maid-room-task]').count(),allowed.length);
  for(const row of [other,draft,old,cancelled,ended]){
    assert.equal(await card(row).count(),0);
    await page.evaluate(async row=>{await qa.reveal(row);await qa.start(row.assignmentId);},row);
  }
  assert.equal(requests.length,0);
  for(const row of allowed)await open(row);
  assert(await action(sameRoom,'cleaning-start').isDisabled());
  await page.evaluate(async rows=>{await qa.start(rows[0].assignmentId);await qa.start(rows[1].assignmentId);await qa.cancel(rows[1].assignmentId);},[sameRoom,A]);
  assert.equal(requests.length,0);
  console.log('[ok] other, draft, previous, cancelled and ended assignments excluded; same-room starts and cancellation after start blocked');
  await reveal(B);await reveal(C);
  await action(C,'cleaning-maid-room-toggle').click();assert(await masked());await open(C);
  await reveal(future);await page.clock.fastForward(30001);assert(await masked());
  await reveal(B);
  B.revision+=7;attempt(B).assignmentRevision=B.revision;attempt(B).executionVersion+=9;
  await page.evaluate(()=>qa.reload());assert(await masked());
  await reveal(B);await page.evaluate(()=>qa.hide());assert(await masked());
  delayReveal=true;
  await action(C,'live-pin-show').click();
  for(let i=0;i<100&&!releaseReveal;i++)await new Promise(resolve=>setTimeout(resolve,20));
  assert(releaseReveal);await page.evaluate(()=>qa.hide());releaseReveal();await settled();delayReveal=false;
  assert(await masked());
  assert(await page.evaluate(token=>!JSON.stringify([location.href,history.state,{...localStorage},{...sessionStorage},document.body.innerText]).includes(token),marker));
  console.log('[ok] exact assignment reveal before start, one visible at a time, 30s maximum, collapse/background and late response cleared');
  for(const code of ['CLEANING_WINDOW_NOT_OPEN','CHECKOUT_NOT_MATERIALIZED','CHECKOUT_INCIDENT_OPEN','PREVIOUS_ROOM_WORKFLOW_ACTIVE','ATTEMPT_VERSION_CONFLICT','MAID_ALREADY_IN_PROGRESS']){
    nextError=code;await action(future,'cleaning-start').click();await settled();
    assert.equal(await page.evaluate(()=>qa.error()),code);assert.equal(attempt(future).status,'scheduled');
    assert.equal(await card(future).getByRole('alert').filter({hasText:code}).count(),1);
    assert.equal(await card(A).getByRole('alert').filter({hasText:code}).count(),0);
  }
  console.log('[ok] access window, checkout, previous room work, stale version and legacy single-room API rejections preserved');
  for(const row of [B,C]){
    const body=execution(row);
    await action(row,'cleaning-start').click();await settled();
    assert.deepEqual(requests.at(-1),{path:'/v1/attempts/'+attempt(row).attemptId+'/start-with-lease',body});
    assert(await action(row,'cleaning-cancel-request-review').isDisabled());
  }
  const running=[['in_progress',false,id(90)],['in_progress',true,id(91)],['in_progress',true,id(92)]];
  assert.deepEqual(await status(),running);
  await action(D,'cleaning-cancel-request-review').click();await page.locator('[data-action="cleaning-cancel-request-save"]').click();await settled();
  assert.deepEqual(requests.at(-1),{path:'/v1/assignments/'+D.cleaningTargetId+'/cancellation-requests',
    body:{expectedCurrentAssignmentId:D.assignmentId,expectedAssignmentVersion:D.targetAssignmentVersion,reasonCode:'PERSONAL_REASON'}});
  assert.deepEqual(await status(),running);
  await card(A).locator('[id^="cleaning-candles-"]').fill('3');
  const body=execution(A),before=requests.length;
  await action(A,'cleaning-submit').click();await settled();
  assert.equal(requests.length,before+2);
  assert.deepEqual(requests.at(-2),{path:'/v1/attempts/'+attempt(A).attemptId+'/complete-field-work',body});
  assert.equal(requests.at(-1).path,'/v1/attempts/'+attempt(A).attemptId+'/submissions');
  assert.deepEqual(await status(),[['submitted',false,id(90)],...running.slice(1)]);
  assert.equal(submissions.length,1);
  for(const width of [360,390,768,1440]){
    await page.setViewportSize({width,height:900});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  }
  console.log('[ok] A submitted once, B/C still active with separate leases and photo slots, D cancellation isolated, four widths');
  await page.setViewportSize({width:390,height:900});await page.clock.fastForward(4000);
  await page.evaluate(id=>qa.lifecycle(id),B.assignmentId);
  const finish=page.locator('#cleaning-lifecycle-action option[value="allow_finish"]');
  assert(await finish.isDisabled());assert(await page.locator('#modal-root').getByText(/다른 청소를 먼저/).isVisible());
  const selector=page.getByRole('combobox',{name:'작업 선택'});
  const apply=page.getByRole('button',{name:'변경 적용'});
  assert.equal(await selector.inputValue(),'');assert(await apply.isDisabled());
  assert(await masked());
  if(process.argv.includes('--screenshots')){
    const modal=page.getByRole('dialog',{name:'진행 중 청소 관리'});
    assert(!await modal.evaluate((el,marker)=>el.innerText.includes(marker),marker));
    await mkdir('WIREFRAME/QA/screenshots',{recursive:true});
    await modal.screenshot({path:'WIREFRAME/QA/screenshots/maid-multiple-finish-390.png'});
  }
  await selector.focus();await selector.press('ArrowDown');assert.notEqual(await selector.inputValue(),'allow_finish');assert(await apply.isEnabled());
  await page.evaluate(rows=>qa.lifecycle(...rows),[B.assignmentId,C.assignmentId]);assert(await finish.isEnabled());
  console.log('[ok] one-room finish blocked while another assignment for the same maid is active');
  await page.evaluate(id=>qa.resume(id),C.assignmentId);
  for(const row of [B,C]){
    await card(row).locator('[id^="cleaning-candles-"]').fill('3');
    const body=execution(row);
    await action(row,'cleaning-submit').click();await settled();
    assert.deepEqual(requests.at(-2),{path:'/v1/attempts/'+attempt(row).attemptId+'/complete-field-work',body});
    assert.equal(requests.at(-1).path,'/v1/attempts/'+attempt(row).attemptId+'/submissions');
    if(row===B)assert.deepEqual((await status())[2],running[2]);
  }
  assert.deepEqual(submissions.map(s=>s.assignmentId),[A,B,C].map(row=>row.assignmentId));
  assert.deepEqual(await status(),[90,91,92].map(n=>['submitted',false,id(n)]));
  console.log('[ok] separate B/C photo-backed submissions use their own versions and release their own leases');
  await page.evaluate(()=>qa.demo());
  const initial=await page.evaluate(()=>qa.active());assert(initial.includes('332'));
  for(const room of ['528','540']){
    await page.evaluate(room=>qa.demoStart(room),room);
    await page.locator('[data-action="confirm-start"]').click();
  }
  assert.deepEqual(await page.evaluate(()=>qa.active()),[...initial,'528','540'].sort());
  console.log('[ok] demo starts multiple eligible rooms without resetting the first attempt');
  assert.equal(pageErrors,0);assert.equal(leaked,false);assert.deepEqual(unexpected,[]);
}finally{await browser.close();}
