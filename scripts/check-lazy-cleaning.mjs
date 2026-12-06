#!/usr/bin/env node
// All data and writes are intercepted fixtures, never operational records.
import {emptyRoomFixedMemoFixture} from './empty-room-fixed-memo-fixture.mjs';
import assert from 'node:assert/strict';
import {readFile,mkdir} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');
const source=await readFile('WIREFRAME/index.html','utf8');
const mobile=process.env.RMS_QA_MOBILE_EMULATION==='true';
const origin=process.env.RMS_QA_ORIGIN||'http://127.0.0.1:4177';
const api='https://aodikrxcczbogjpsjwjt.supabase.co/functions/v1/api';
const id=n=>`78000000-0000-4000-8000-${String(n).padStart(12,'0')}`;
const date=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul'}).format(new Date());
const assignments=[0,1,2].map(i=>({assignmentId:id(10+i),cleaningTargetId:id(20+i),roomId:id(30+i),roomNumber:String(211+i),roomTypeCode:'standard',roomTypeName:'QA 스탠다드',maidProfileId:id(1),maidDisplayName:'QA 메이드',serviceDate:date,revision:1,isCurrent:true,notifiedAt:date+'T01:00:00Z',feeSnapshot:16000,availableFrom:date+'T01:00:00Z'}));
const attempts=assignments.map((a,i)=>({attemptId:id(40+i),assignmentId:a.assignmentId,assignmentRevision:1,executionVersion:1,status:['field_completed','scheduled','submitted'][i],startedAt:i===1?null:date+'T02:00:00Z',fieldCompletedAt:i===1?null:date+'T03:00:00Z'}));
const slots=assignments.map((a,i)=>({slotId:id(50+i),slotKey:'cleaning-proof',required:true,maxPhotos:20,collectionRevision:20,photoCount:20,uploadStatus:'verified',photos:Array.from({length:20},(_,j)=>({photoId:id(100+i*30+j),photoItemId:id(300+i*30+j),itemRevision:1,displayOrder:j,uploadStatus:'verified',mediaAvailability:'available'}))}));
const payload=i=>({attemptId:attempts[i].attemptId,assignmentId:assignments[i].assignmentId,assignmentRevision:1,slots:[slots[i]]});
const submission={id:id(60),attemptId:attempts[2].attemptId,assignmentId:assignments[2].assignmentId,version:1,current:true,status:'submitted',candleCount:3,submittedAt:date+'T03:00:00Z'};
const boot=`window.__lazyQA={setup:()=>{LIVE_RUNTIME.mode='live';LIVE_RUNTIME.status='ready';LIVE_RUNTIME.authGeneration++;LIVE_RUNTIME.config=normalizeRuntimeConfig({apiBaseUrl:'${api}',supabaseUrl:'https://aodikrxcczbogjpsjwjt.supabase.co',supabasePublishableKey:'sb_publishable_qa_fixture_not_a_real_key_1234567890',featureFlags:{optionalCleaningWorkflow:true,photoUploadSnapshot:true}});state.remote=initialRemoteState();state.role='maid';state.liveView='my';state.remote.auth={...state.remote.auth,status:'authenticated',user:{profileId:'${id(1)}',role:'maid',displayName:'QA 메이드'},session:{accessToken:'qa-fixture',expiresAt:Date.now()+3600000}};for(const key of ['rooms','notifications','complaints','availability','cleaningHistory'])Object.assign(state.remote[key],{status:'ready',lastSuccessAt:new Date().toISOString()});syncAuthState(state);window.__lazyDone=false;void loadLiveCleaning().then(()=>{window.__lazyDone=true;});},get:()=>({done:window.__lazyDone,busy:cleaningState().busy,status:cleaningState().status,reads:[...(cleaningState().maidReads||new Map())].map(([id,r])=>({id,summary:r.summaryStatus,detail:r.detailStatus,post:!!r.postPromise})),photoUrls:LIVE_CLEANING_ACTIVE_PHOTO_URLS.size,photoLoading:LIVE_CLEANING_ACTIVE_PHOTO_LOADING.size}),reload:()=>loadLiveCleaning({quiet:true}),viewReload:()=>{window.__viewDone=false;void loadLiveViewData('my',{force:true}).then(()=>{window.__viewDone=true;});},expire:id=>{const r=cleaningState().maidReads.get(id);r.summaryAt=0;r.detailAt=0;},defaults:()=>({sections:state.todaySections,pay:state.maidPayOpenWeek,week:!!state.weekAvailabilityOpen,assignment:!!state.assignmentAvailabilityOpen}),invalidate:()=>{LIVE_RUNTIME.authGeneration++;state.remote=initialRemoteState();clearActiveCleaningPhotoUrls();},render:()=>render(),demo:(role,view)=>{LIVE_RUNTIME.mode='demo';writeAuthSession(authAccounts().find(a=>a.role===role));state=makeScenario(0);state.role=role;state.adminView=view;state.maidView=view;render();}};`;
const browser=await chromium.launch({headless:true,executablePath:process.env.RMS_QA_BROWSER_EXECUTABLE});
const navigationHook='window.__lazyQA.navigation=()=>({restoring:restoringHistory,date:cleaningState().serviceDate});';
const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const until=async test=>{for(let n=0;n<300&&!test();n++)await pause(10);assert(test(),'fixture signal timeout');};
const json=(route,data,status=200)=>route.fulfill({status,contentType:'application/json',body:JSON.stringify(data)});
let jpeg;
async function fixture(html,{delays=false}={}){
  const page=await browser.newPage({viewport:{width:390,height:900},serviceWorkers:'block',...(mobile?{isMobile:true,hasTouch:true,deviceScaleFactor:2}:{})});
  if(mobile){const cdp=await page.context().newCDPSession(page);await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});}
  const calls=[],errors=[],unexpected=[];
  const gate={detail:null,release:null,post:false,releasePost:null,summary:false,releaseSummary:null,failDetail:null,failPhoto:null,active:0,maxActive:0,slowPhotos:false};
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(['warning','error'].includes(m.type())&&!m.text().startsWith('Failed to load resource:'))errors.push(m.text());});
  await page.route('**/*',async route=>{
  const fixedMemoFixture=emptyRoomFixedMemoFixture(route,api);if(fixedMemoFixture)return fixedMemoFixture;

    const req=route.request(),url=new URL(req.url()),method=req.method();
    if(url.origin===origin){if(url.pathname==='/index.html')return route.fulfill({contentType:'text/html',body:html.replace('\n      void bootApplication();',boot+navigationHook)});return route.continue();}
    if(!req.url().startsWith(api+'/')){unexpected.push(url.origin);return route.abort();}
    const path=url.pathname.replace('/functions/v1/api','');calls.push({path,method,assignment:url.searchParams.get('assignmentId'),assignmentIds:path==='/v1/attempts/current/batch'?req.postDataJSON().assignmentIds:null,at:Date.now()});
    if(mobile)await pause(250);
    if(delays)await pause(path==='/v1/assignments'?100:path.includes('/attempts/current')?200:path.includes('/supplemental-room-issues')||path==='/v1/rooms/candles'?200:100);
    if(path==='/v1/assignments'){
      if(gate.assignmentDate===url.searchParams.get('serviceDate')){gate.assignmentDate=null;await new Promise(resolve=>{gate.releaseAssignments=resolve;});}
      return json(route,{assignments:[date,gate.historyDate].includes(url.searchParams.get('serviceDate'))?assignments:[]});
    }
    if(path==='/v1/assignment-change-requests')return json(route,{requests:[],nextCursor:null});
    if(path==='/v1/notifications/unread-count')return json(route,{unreadCount:0});
    if(path==='/v1/notifications')return json(route,{notifications:[],nextCursor:null});
    if(path==='/v1/complaints')return json(route,{complaints:[],nextCursor:null});
    if(path==='/v1/cleaning-history')return json(route,{date:gate.historyDate,fromDate:gate.historyDate,toDate:gate.historyDate,items:[{submissionId:submission.id,attemptId:attempts[0].attemptId,roomId:assignments[0].roomId,roomNumber:'117',roomTypeName:'QA 객실',performerDisplayName:'QA 메이드',cleaningKind:'checkout',fieldCompletedAt:gate.historyDate+'T03:00:00Z',originalServiceDate:gate.historyDate,serviceDate:gate.historyDate,submittedAt:gate.historyDate+'T03:05:00Z',decidedAt:gate.historyDate+'T04:00:00Z',baseFeeSnapshot:16000,earningTotalAmount:16000,inspectionStatus:'approved',photoCount:0,mediaAvailability:'purged'}],nextCursor:null});
    if(gate.rejectedSubmission&&path==='/v1/cleaning-history/'+gate.rejectedSubmission.id)return json(route,{submission:{...gate.rejectedSubmission,photos:[]}});
    if(path==='/v1/cleaning-history/'+submission.id)return json(route,{submission:{...submission,status:'approved',photos:[],reviewContext:{},fieldCompletedAt:gate.historyDate+'T03:00:00Z'}});
    if(path==='/v1/attempts/current/batch'){
      const ids=req.postDataJSON().assignmentIds;
      if(gate.failSummary&&ids.includes(assignments[2].assignmentId))return json(route,{error:{code:'ATTEMPT_SUMMARY_QUERY_FAILED'}},gate.failSummary);
      if(gate.summary===true||ids.includes(gate.summary)){gate.summary=false;await new Promise(resolve=>{gate.releaseSummary=resolve;});}
      return json(route,{items:ids.flatMap(id=>{
        const row=assignments.find(a=>a.assignmentId===id);
        if(!row)return [];
        const raw=attempts.find(a=>a.assignmentId===id);
        const attempt=raw?{attemptId:raw.attemptId,status:raw.status,executionVersion:raw.executionVersion,startedAt:raw.startedAt,fieldCompletedAt:raw.fieldCompletedAt}:null;
        return [{assignmentId:id,assignmentRevision:row.revision,attempt}];
      })});
    }
    if(path==='/v1/attempts/current'){
      if(gate.failSummary&&url.searchParams.get('assignmentId')===assignments[2].assignmentId)return json(route,{error:{code:gate.failSummary===403?'CAPABILITY_ACCESS_REQUIRED':'UPSTREAM_UNAVAILABLE'},requestId:'qa-room-only'},gate.failSummary);
      if(gate.summary===true||gate.summary===url.searchParams.get('assignmentId')){gate.summary=false;await new Promise(resolve=>{gate.releaseSummary=resolve;});}
      return json(route,{attempt:attempts[assignments.findIndex(a=>a.assignmentId===url.searchParams.get('assignmentId'))]});
    }
    if(path.startsWith('/v1/photos/')){
      gate.active++;gate.maxActive=Math.max(gate.maxActive,gate.active);await pause(gate.slowPhotos?200:30);gate.active--;
      if(gate.failPhoto&&path.includes(gate.failPhoto)){gate.failPhoto=null;return json(route,{error:{code:'PHOTO_CONTENT_UNAVAILABLE'}},503);}
      return route.fulfill({contentType:'image/jpeg',body:jpeg});
    }
    if(path.endsWith('/supplemental-room-issues')){if(gate.post){gate.post=false;await new Promise(resolve=>{gate.releasePost=resolve;});}return json(route,{source:{sourceSubmissionId:submission.id,sourceStatus:'submitted'},reports:[]});}
    if(path==='/v1/rooms/candles')return json(route,{items:[{roomId:url.searchParams.get('roomId')||assignments[2].roomId,count:3,roomStateVersion:1}]});
    const i=attempts.findIndex(a=>path.startsWith('/v1/attempts/'+a.attemptId+'/'));
    if(i>=0){
      if(path.endsWith('/photo-slots')){
        if(gate.failDetail===i){gate.failDetail=null;return json(route,{error:{code:'UPSTREAM_UNAVAILABLE'}},503);}
        if(gate.detail===i){gate.detail=null;await new Promise(resolve=>{gate.release=resolve;});}
        return json(route,payload(i));
      }
      if(path.endsWith('/complete-field-work')&&method==='POST'){
        assert.equal(attempts[i].status,'in_progress');
        assert.equal(req.postDataJSON().expectedAssignmentId,assignments[i].assignmentId);
        Object.assign(attempts[i],{status:'field_completed',executionVersion:attempts[i].executionVersion+1,fieldCompletedAt:date+'T05:00:00Z'});
        return json(route,{attempt:attempts[i]});
      }
      if(path.endsWith('/submissions')&&method==='POST'){
        assert.equal(attempts[i].status,'field_completed');
        assert.equal(req.postDataJSON().candleCount,3);
        gate.newSubmission={...submission,id:id(62),attemptId:attempts[i].attemptId,assignmentId:assignments[i].assignmentId};
        attempts[i].status='submitted';attempts[i].executionVersion++;
        return json(route,{submission:gate.newSubmission});
      }
      if(path.endsWith('/submissions')){
        const entries=[gate.rejectedSubmission,gate.newSubmission,submission].filter(item=>item?.attemptId===attempts[i].attemptId);
        return json(route,{submissions:entries});
      }
      if(path.endsWith('/start-with-lease')){assert.equal(method,'POST');attempts[i].status='in_progress';attempts[i].executionVersion++;attempts[i].startedAt=date+'T04:00:00Z';return json(route,{attempt:attempts[i]});}
    }
    unexpected.push(method+' '+path);return json(route,{error:{code:'QA_UNEXPECTED'}},400);
  });
  await page.goto(origin+'/index.html');
  jpeg||=Buffer.from(await page.evaluate(()=>{const c=document.createElement('canvas');c.width=300;c.height=200;const x=c.getContext('2d');x.fillStyle='#237957';x.fillRect(0,0,300,200);x.fillStyle='#fff';x.fillText('SYNTHETIC QA PHOTO',40,100);return c.toDataURL('image/jpeg').split(',')[1];}),'base64');
  return {page,calls,errors,unexpected,gate};
}
const toggle=(page,i)=>page.locator(`[data-action="cleaning-maid-room-toggle"][data-id="${assignments[i].assignmentId}"]`);
const card=(page,i)=>page.locator(`[data-maid-room-task="${assignments[i].assignmentId}"]`);
const waitDetail=(page,i)=>page.waitForFunction(id=>__lazyQA.get().reads.find(r=>r.id===id)?.detail==='ready',assignments[i].assignmentId);
const detailCalls=calls=>calls.filter(c=>/photo-slots$|\/submissions$|supplemental-room-issues$|\/rooms\/candles$|\/photos\//.test(c.path));
async function checkDeferredOrdinaryCleaning(kind,alreadyStarted){
  const f=await fixture(source),{page}=f;
  const assignment=assignments[1],attempt=attempts[1],priorAssignment={...assignment},priorAttempt={...attempt};
  const yesterday=new Date(Date.parse(date+'T00:00:00Z')-86400000).toISOString().slice(0,10);
  try{
    Object.assign(assignment,{cleaningKind:kind,serviceDate:yesterday,planningDate:yesterday,availableFrom:yesterday+'T01:00:00Z',notifiedAt:yesterday+'T01:00:00Z'});
    Object.assign(attempt,{status:alreadyStarted?'in_progress':'scheduled',startedAt:alreadyStarted?yesterday+'T02:00:00Z':null,fieldCompletedAt:null});
    await page.evaluate(()=>__lazyQA.setup());await page.waitForFunction(()=>__lazyQA.get().done);
    await toggle(page,1).press('Enter');await waitDetail(page,1);
    const task=card(page,1);
    if(!alreadyStarted)await task.getByRole('button',{name:'청소 시작',exact:true}).click();
    await task.getByText('청소 진행 중',{exact:true}).waitFor();
    assert.equal(await task.locator('[data-cleaning-photo-item]').count(),slots[1].photos.length);
    await task.locator('[id^="cleaning-candles-"]').fill('3');
    await task.getByRole('button',{name:'검수 요청 제출',exact:true}).click();
    await task.getByText('관리자 검수 대기 · 읽기 전용',{exact:true}).waitFor();
    const writes=f.calls.filter(c=>c.method==='POST'&&c.path.startsWith('/v1/attempts/'+attempt.attemptId+'/'));
    const operations=alreadyStarted?['complete-field-work','submissions']:['start-with-lease','complete-field-work','submissions'];
    assert.deepEqual(writes.map(c=>c.path.split('/').pop()),operations);
    assert.equal(assignment.planningDate,yesterday);
    if(alreadyStarted)assert.equal(attempt.startedAt,yesterday+'T02:00:00Z');
    assert.deepEqual(f.errors,[]);assert.deepEqual(f.unexpected,[]);
    console.log('[ok] deferred '+kind+' cleaning continues on the same attempt through submission');
  }finally{
    assignments[1]=priorAssignment;attempts[1]=priorAttempt;await page.close();
  }
}
async function checkRecleanRoom({overnight=false,deferred=false}={}){
  const f=await fixture(source),{page,calls,gate}=f;
  page.setDefaultTimeout(7000);
  const originalRows=assignments.map(row=>({...row})),originalAttempts=attempts.map(row=>({...row}));
  const first=assignments[0],reclean=assignments[1],later=assignments[2];
  try{
    // First render is a submitted room. The refreshed response includes the rejection and its new assignment.
    Object.assign(first,{cleaningKind:'checkout',attemptStatus:'submitted'});
    const recleanDate=deferred?new Date(Date.parse(date+'T00:00:00Z')-86400000).toISOString().slice(0,10):date;
    if(overnight){
      const previousDay=new Date(Date.parse(recleanDate+'T00:00:00Z')-86400000).toISOString().slice(0,10);
      Object.assign(reclean,{planningDate:recleanDate,serviceDate:recleanDate,availableFrom:recleanDate+'T01:00:00Z'});
      Object.assign(first,{roomNumber:'139',serviceDate:previousDay,planningDate:previousDay,notifiedAt:previousDay+'T01:00:00Z',instructionMemo:'장기'});
      attempts[0].startedAt=previousDay+'T02:00:00Z';attempts[0].fieldCompletedAt=previousDay+'T03:00:00Z';
    }
    attempts[0].status='submitted';
    Object.assign(reclean,{roomId:first.roomId,roomNumber:first.roomNumber,cleaningKind:'reclean',sourceKind:'inspection_reclean',notifiedAt:null});
    await page.evaluate(()=>__lazyQA.setup());await page.waitForFunction(()=>__lazyQA.get().done);
    await toggle(page,0).press('Enter');await waitDetail(page,0);
    Object.assign(first,{attemptStatus:'rejected',submissionStatus:'rejected'});
    attempts[0].status='rejected';
    Object.assign(reclean,{notifiedAt:recleanDate+'T04:00:00Z',recleanInstructions:'욕실 거울의 물자국을 닦아 주세요.'});
    gate.rejectedSubmission={...submission,id:id(61),attemptId:attempts[0].attemptId,assignmentId:first.assignmentId,status:'rejected',inspectionReasonCode:'QUALITY_REWORK',inspectionReasonText:overnight?'거울 아래를 닦아 주세요.\n수건 <두 장>을 확인해 주세요.':null};
    await page.evaluate(()=>__lazyQA.reload());
    const roomButtons=page.getByRole('button',{name:new RegExp(first.roomNumber+'호')});
    assert.equal(await roomButtons.count(),1);
    await waitDetail(page,1);
    assert.equal(await roomButtons.getAttribute('aria-expanded'),'true');
    const choices=card(page,1).getByRole('group',{name:'청소 회차'});
    if(overnight){
      assert.equal(await choices.getByRole('button',{name:'퇴실 청소 · 검수 반려 · '+first.serviceDate,exact:true}).count(),1);
      assert.equal(await choices.getByRole('button',{name:'재청소 · '+recleanDate,exact:true}).count(),1);
      assert.equal(await card(page,1).getByText('장기',{exact:true}).count(),1);
      await page.reload();
      await page.evaluate(()=>__lazyQA.setup());await page.waitForFunction(()=>__lazyQA.get().done);
      assert.equal(await roomButtons.count(),1,'an existing rejection is grouped on first load');
      assert.equal(await roomButtons.getAttribute('aria-expanded'),'false');
      await roomButtons.press('Enter');await waitDetail(page,1);
      assert.equal(await choices.getByRole('button',{name:'재청소 · '+recleanDate,exact:true}).getAttribute('aria-pressed'),'true');
    }
    assert.equal(await card(page,1).getByRole('button',{name:'재청소 시작'}).getAttribute('data-id'),reclean.assignmentId);
    assert.equal(await card(page,1).getByText(reclean.recleanInstructions,{exact:true}).count(),1);
    assert.equal(await card(page,1).locator('[data-action="cleaning-submit"]').getAttribute('data-id'),reclean.assignmentId);
    for(const width of [360,390,768,1440]){
      await page.setViewportSize({width,height:900});
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
      for(const choice of await card(page,1).getByRole('group',{name:'청소 회차'}).getByRole('button').all()){
        const box=await choice.boundingBox();assert(box.width>=44&&box.height>=44);
      }
      if(deferred&&width===390)await page.setViewportSize({width,height:1560});
      if(width===390)await page.screenshot({path:'WIREFRAME/QA/screenshots/'+(deferred?'maid-reclean-deferred-390.png':overnight?'maid-reclean-overnight-390.png':'maid-reclean-room-390.png')});
    }
    await page.setViewportSize({width:390,height:900});
    await card(page,1).getByRole('button',{name:'퇴실 청소 · 검수 반려'}).press('Enter');
    const shownReason=card(page,0).locator('.inspection-reason-copy');
    await shownReason.waitFor();
    assert.equal(await shownReason.innerText(),'반려 사유 · '+(gate.rejectedSubmission.inspectionReasonText||'품질 재작업'));
    if(overnight)assert.match(await roomButtons.innerText(),new RegExp('청소일 '+recleanDate));
    assert.equal(await card(page,0).locator('[data-action="cleaning-submit"],[data-cleaning-upload],[data-action="live-pin-show"]').count(),0);
    await card(page,0).getByRole('button',{name:'제출 내역 보기'}).click();
    await until(()=>calls.some(call=>call.path==='/v1/cleaning-history/'+gate.rejectedSubmission.id));
    await page.locator('[data-action="back"]:visible').first().click();
    await card(page,0).getByRole('button',{name:overnight?'재청소 · '+recleanDate:'재청소',exact:true}).click();
    await card(page,1).getByRole('button',{name:'재청소 시작'}).click();
    await until(()=>calls.some(call=>call.method==='POST'&&call.path==='/v1/attempts/'+attempts[1].attemptId+'/start-with-lease'));
    await card(page,1).getByText('청소 진행 중',{exact:true}).waitFor();
    if(deferred){
      await card(page,1).locator('[id^="cleaning-candles-"]').fill('3');
      await card(page,1).getByRole('button',{name:'검수 요청 제출',exact:true}).click();
      await card(page,1).getByText('관리자 검수 대기 · 읽기 전용',{exact:true}).waitFor();
      assert.deepEqual(calls.filter(c=>c.method==='POST'&&c.path.startsWith('/v1/attempts/')&&c.path!=='/v1/attempts/current/batch').map(c=>c.path),['start-with-lease','complete-field-work','submissions'].map(op=>'/v1/attempts/'+attempts[1].attemptId+'/'+op));
    }
    assert.equal(calls.some(call=>call.method==='POST'&&call.path.includes(attempts[0].attemptId)),false);
    Object.assign(reclean,{attemptStatus:'rejected',submissionStatus:'rejected'});attempts[1].status='rejected';
    Object.assign(later,{roomId:first.roomId,roomNumber:first.roomNumber,cleaningKind:'reclean',sourceKind:'inspection_reclean',attemptStatus:'scheduled',notifiedAt:date+'T06:00:00Z'});
    attempts[2].status='scheduled';
    await page.evaluate(()=>__lazyQA.reload());
    await toggle(page,1).click();await toggle(page,2).press('Enter');
    await card(page,2).getByRole('button',{name:'재청소 시작'}).waitFor();
    assert.equal(await roomButtons.count(),1);
    assert.equal(await card(page,2).getByRole('button',{name:'재청소 1차 · 검수 반려'}).count(),1);
    assert.equal(await card(page,2).getByText('재청소 지시',{exact:true}).count(),0);
    Object.assign(later,{sourceKind:'post_approval_complaint_reclean'});
    await page.evaluate(()=>__lazyQA.reload());
    assert.equal(await roomButtons.count(),2,'a separate complaint assignment stays independent');
    assert.deepEqual(f.errors,[]);assert.deepEqual(f.unexpected,[]);
    console.log('[ok] one room after rejection, original reason and history, reclean-specific actions, repeated rejection, four widths');
  }finally{
    assignments.splice(0,assignments.length,...originalRows);attempts.splice(0,attempts.length,...originalAttempts);
    await page.close();
  }
}
try{
  await checkDeferredOrdinaryCleaning('checkout',false);
  await checkDeferredOrdinaryCleaning('stayover',true);
  await checkRecleanRoom({overnight:true,deferred:true});
  await checkRecleanRoom({overnight:true});
  await checkRecleanRoom();
  if(process.env.RMS_QA_BASELINE){
    const baseline=execFileSync('git',['show',`${process.env.RMS_QA_BASELINE}:WIREFRAME/index.html`],{encoding:'utf8',maxBuffer:4e6});
    for(const [label,html]of [['before',baseline],['after',source]]){
      const f=await fixture(html,{delays:true}),start=Date.now();await f.page.evaluate(()=>__lazyQA.setup());await card(f.page,0).waitFor();const firstCardMs=Date.now()-start;
      await f.page.waitForFunction(()=>__lazyQA.get().done);console.log(JSON.stringify({benchmark:label,firstCardMs,detailRequests:detailCalls(f.calls).length,totalRequests:f.calls.length}));
      assert.deepEqual(f.errors,[]);assert.deepEqual(f.unexpected,[]);await f.page.close();
    }
  }
  const f=await fixture(source),{page,calls,gate,errors,unexpected}=f;
  gate.summary=true;await page.evaluate(()=>__lazyQA.setup());await card(page,0).waitFor();await until(()=>!!gate.releaseSummary);
  assert.equal(await page.locator('[data-maid-room-task]').count(),3);assert.equal(await page.locator('[data-maid-room-task] [aria-expanded="true"]').count(),0);assert.equal(detailCalls(calls).length,0);
  gate.releaseSummary();gate.releaseSummary=null;await page.waitForFunction(()=>__lazyQA.get().done);
  assert.equal(detailCalls(calls).length,0,'collapsed rooms must not read detail, post operations or photos');
  assert.deepEqual(await page.evaluate(()=>__lazyQA.defaults()),{sections:{schedule:false,assignment:false,drafts:false,inspection:false,pay:false},pay:null,week:false,assignment:false});
  console.log('[ok] list renders before slow status; collapsed rooms issue zero detail/photo requests');
  await mkdir('WIREFRAME/QA/screenshots',{recursive:true});
  for(const width of [360,390,768,1440]){
    await page.setViewportSize({width,height:900});await page.evaluate(()=>scrollTo(0,0));
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
    assert(await page.locator('[data-action="cleaning-maid-room-toggle"]').evaluateAll(buttons=>buttons.every(b=>b.getBoundingClientRect().height>=44)));
    assert.equal(await page.locator('button:visible').evaluateAll(buttons=>buttons.filter(b=>!(b.textContent.trim()||b.getAttribute('aria-label'))).length),0);
    await page.screenshot({path:`${mobile?'/tmp':'WIREFRAME/QA/screenshots'}/lazy-cleaning-collapsed-${width}.png`});
  }
  await page.setViewportSize({width:390,height:900});gate.detail=0;
  if(mobile)await toggle(page,0).tap();else await toggle(page,0).press('Enter');await until(()=>!!gate.release);assert.equal(await toggle(page,0).getAttribute('aria-expanded'),'true');
  await toggle(page,0).press('Space');gate.release();gate.release=null;await waitDetail(page,0);
  assert.equal(await toggle(page,0).getAttribute('aria-expanded'),'false');assert.equal(calls.filter(c=>c.path.startsWith('/v1/photos/')).length,0);
  const metadataCount=()=>calls.filter(c=>/photo-slots$|\/submissions$/.test(c.path)).length;
  const beforeReopen=metadataCount();await toggle(page,0).press('Enter');await card(page,0).locator('[data-cleaning-assignment]').waitFor();
  assert.equal(metadataCount(),beforeReopen,'fresh reopen reuses verified detail');
  assert.equal(await card(page,0).locator('[data-live-photo-id]').last().locator('img').count(),0,'offscreen photos wait for viewport');
  await card(page,0).locator('[data-live-photo-id]').first().evaluate(el=>el.scrollIntoView({block:'center'}));
  await page.waitForFunction(()=>[...document.querySelectorAll('[data-cleaning-photo-item] img')].some(img=>img.complete&&img.naturalWidth>0));
  const loadedFirst=calls.filter(c=>c.path.startsWith('/v1/photos/')).length;assert(loadedFirst>0&&loadedFirst<20,`near viewport loaded ${loadedFirst}/20`);
  console.log(`[ok] expand/collapse while loading, keyboard, fresh cache; viewport reads ${loadedFirst}/20 photos initially`);
  await page.locator('[data-action="live-cleaning-photo"]:visible:not(:disabled)').first().click();await page.waitForFunction(()=>document.body.classList.contains('modal-open'));await page.goBack();await page.waitForFunction(()=>!document.body.classList.contains('modal-open'));
  await page.waitForFunction(()=>document.activeElement?.dataset.action==='live-cleaning-photo');
  gate.slowPhotos=true;
  for(const width of [360,390,768,1440]){
    await page.setViewportSize({width,height:900});await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
    await page.screenshot({path:`${mobile?'/tmp':'WIREFRAME/QA/screenshots'}/lazy-cleaning-expanded-${width}.png`});
  }
  await page.setViewportSize({width:1440,height:8000});await page.evaluate(()=>scrollTo(0,0));
  await page.waitForFunction(()=>__lazyQA.get().photoUrls===20);assert(gate.maxActive<=4,`global photo reads ${gate.maxActive}`);
  await page.setViewportSize({width:390,height:900});await toggle(page,0).click();
  gate.failDetail=1;await toggle(page,1).click();await card(page,1).locator('[data-action="cleaning-maid-detail-retry"]').waitFor();
  assert.equal(await toggle(page,0).getAttribute('aria-expanded'),'false');assert.equal((await page.evaluate(()=>__lazyQA.get())).status,'ready');
  await card(page,1).locator('[data-action="cleaning-maid-detail-retry"]').click();await waitDetail(page,1);
  const beforeCommand=calls.length;await card(page,1).locator('[data-action="cleaning-start"]').click();await page.waitForFunction(()=>!__lazyQA.get().busy);
  const commandReads=calls.slice(beforeCommand).filter(c=>(c.method==='GET'||c.assignmentIds)&&!c.path.startsWith('/v1/photos/'));
  assert.equal(commandReads.length,3);assert(commandReads.every(c=>c.assignmentIds?c.assignmentIds.length===1&&c.assignmentIds[0]===assignments[1].assignmentId:c.path.includes(attempts[1].attemptId)));
  console.log('[ok] room-scoped error/retry and mutation refresh; no assignment or other-room reload');
  gate.detail=2;await toggle(page,2).click();await until(()=>!!gate.release);await toggle(page,2).click();gate.release();gate.release=null;await waitDetail(page,2);
  assert.equal(calls.filter(c=>c.path.endsWith('/supplemental-room-issues')).length,0);
  gate.post=true;await toggle(page,2).click();await until(()=>!!gate.releasePost);
  await card(page,2).locator('[data-live-photo-id]').first().scrollIntoViewIfNeeded();
  await page.waitForFunction(id=>document.querySelector(`[data-live-photo-id="${id}"] img`)?.naturalWidth>0,slots[2].photos[0].photoId);
  assert(await card(page,2).locator('[data-action="live-post-new"]').isDisabled());
  gate.releasePost();gate.releasePost=null;await page.waitForFunction(()=>!document.querySelector('[data-action="live-post-new"]')?.disabled);
  assert((await card(page,2).locator('.candle-stepper-value').innerText()).includes('3개'));
  console.log('[ok] cached detail reopen loads candles/issues; slow post operations do not block photos');
  gate.failPhoto=slots[2].photos[19].photoId;await page.setViewportSize({width:1440,height:8000});await page.evaluate(()=>scrollTo(0,0));
  await page.waitForFunction(()=>__lazyQA.get().photoUrls===59);assert.equal(gate.maxActive,4,'all open rooms share four content reads');
  await card(page,2).locator('[data-action="cleaning-photo-preview-retry"]').click();await page.waitForFunction(()=>__lazyQA.get().photoUrls===60);
  await page.setViewportSize({width:390,height:900});console.log('[ok] two open rooms share four reads; failed thumbnail retries independently');
  await toggle(page,0).click();await waitDetail(page,0);
  gate.summary=assignments[1].assignmentId;await page.evaluate(()=>__lazyQA.viewReload());await until(()=>!!gate.releaseSummary);
  const candleInput=card(page,0).locator('[id^="cleaning-candles-"]');await candleInput.fill('7');await candleInput.evaluate(el=>{window.__focusedCandle=el;});
  gate.releaseSummary();gate.releaseSummary=null;await page.waitForFunction(()=>window.__viewDone);await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  assert(await candleInput.evaluate(el=>el===window.__focusedCandle&&document.activeElement===el&&el.value==='7'),'late screen load must preserve input node and focus');await toggle(page,0).click();
  console.log('[ok] late whole-view completion preserves active room input and focus');
  slots[0].photos[0].mediaAvailability='expired';await page.evaluate(id=>__lazyQA.expire(id),assignments[0].assignmentId);await toggle(page,0).click();await waitDetail(page,0);
  await card(page,0).getByText('보관 기간 만료',{exact:true}).waitFor();assert.equal(await card(page,0).locator(`[data-live-photo-id="${slots[0].photos[0].photoId}"] img`).count(),0);
  assert.equal((await page.evaluate(()=>__lazyQA.get())).photoUrls,59);await toggle(page,0).click();console.log('[ok] expired metadata revokes cached content and removes enlargement');
  await page.evaluate(()=>__lazyQA.expire(''+__lazyQA.get().reads[0].id));gate.detail=0;await toggle(page,0).click();await until(()=>!!gate.release);
  const nextDate=new Date(Date.parse(date+'T00:00:00Z')+86400000).toISOString().slice(0,10);
  await page.locator('#cleaning-service-date').fill(nextDate);await page.locator('#cleaning-service-date').dispatchEvent('change');
  await page.waitForFunction(()=>document.querySelectorAll('[data-maid-room-task]').length===0);gate.release();gate.release=null;await pause(100);
  assert.equal(await page.locator('[data-maid-room-task]').count(),0);assert.equal((await page.evaluate(()=>__lazyQA.get())).photoUrls,0);
  console.log('[ok] date change ignores late detail and clears private photo URLs');
  gate.assignmentDate=date;await page.goBack();await until(()=>!!gate.releaseAssignments);
  assert.equal(await page.locator('[data-maid-room-task]').count(),0,'old-date cards must not flash while loading');
  await page.goForward();await page.waitForFunction(()=>!__lazyQA.navigation().restoring);
  assert.equal(await page.locator('#cleaning-service-date').inputValue(),nextDate);
  await page.goBack();await card(page,0).waitFor();await page.waitForFunction(()=>!__lazyQA.navigation().restoring);
  assert.equal(await page.locator('#cleaning-service-date').inputValue(),date);
  assert.equal(await page.locator('[data-maid-room-task] [aria-expanded="true"]').count(),0);
  gate.releaseAssignments();gate.releaseAssignments=null;await pause(100);
  assert.equal(await page.locator('[data-maid-room-task]').count(),3);
  assert.equal(new URL(page.url()).searchParams.get('date'),date);
  for(const width of [360,390,768,1440]){
    await page.setViewportSize({width,height:900});await page.evaluate(()=>scrollTo(0,0));
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
    await page.screenshot({path:`${mobile?'/tmp':'WIREFRAME/QA/screenshots'}/maid-date-return-${width}.png`});
  }
  await page.setViewportSize({width:390,height:900});
  console.log('[ok] slow date A -> B -> A history navigation starts a new scoped read and keeps old cards hidden');
  // #202: approved + scheduled past assignments must never request performance capabilities.
  const past=await fixture(source),pastDate=new Date(Date.now()-86400000*30).toISOString().slice(0,10);
  past.gate.historyDate=pastDate;const oldStatuses=attempts.map(a=>a.status),oldDates=assignments.map(a=>a.serviceDate),oldRooms=assignments.map(a=>a.roomNumber),oldAvailable=assignments.map(a=>a.availableFrom);
  assignments.forEach(a=>{a.serviceDate=pastDate;a.availableFrom=pastDate+'T01:00:00Z';});assignments[0].roomNumber='117';assignments[1].roomNumber='512';attempts[0].status='approved';attempts[1].status='scheduled';
  await past.page.evaluate(()=>__lazyQA.setup());await past.page.waitForFunction(()=>__lazyQA.get().done);
  await past.page.locator('#cleaning-service-date').fill(pastDate);await past.page.locator('#cleaning-service-date').dispatchEvent('change');await past.page.waitForFunction(()=>__lazyQA.get().done&&__lazyQA.get().status==='ready');
  await toggle(past.page,0).click();await past.page.locator('[data-action="live-cleaning-history-detail"]').waitFor();
  await toggle(past.page,1).click();await card(past.page,1).getByText('시작 대기 · 읽기 전용',{exact:true}).waitFor();
  assert.equal(past.calls.filter(c=>/photo-slots$|\/submissions$/.test(c.path)).length,0);
  assert.equal(await past.page.locator('[data-action="cleaning-start"],[data-cleaning-upload],[data-action="cleaning-submit"]').count(),0);
  for(const width of [360,390,768,1440]){await past.page.setViewportSize({width,height:1000});await past.page.evaluate(()=>scrollTo(0,0));assert.equal(await past.page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);await past.page.screenshot({path:`WIREFRAME/QA/screenshots/maid-past-readonly-oct22-${width}.png`});}
  await past.page.locator('[data-action="live-cleaning-history-detail"]').click();await past.page.waitForFunction(()=>document.querySelector('[data-action="back"]'));await until(()=>past.calls.some(c=>c.path==='/v1/cleaning-history/'+submission.id));
  await past.page.locator('[data-action="back"]').click();await card(past.page,0).waitFor();
  for(const status of [403,409,410,503]){past.gate.failSummary=status;await past.page.evaluate(()=>__lazyQA.reload());assert.equal((await past.page.evaluate(()=>__lazyQA.get())).status,'ready');assert.equal(await past.page.locator('[data-maid-room-task]').count(),3);assert.equal(await card(past.page,0).count(),1);}
  assert.deepEqual(past.errors,[]);assert.deepEqual(past.unexpected,[]);await past.page.close();
  assignments.forEach((a,i)=>{a.serviceDate=oldDates[i];a.roomNumber=oldRooms[i];a.availableFrom=oldAvailable[i];});attempts.forEach((a,i)=>a.status=oldStatuses[i]);
  console.log('[ok] past approved/scheduled history only, no performance calls/actions, isolated 403/409/410/503, four viewports');
  await page.evaluate(()=>__lazyQA.setup());await page.waitForFunction(()=>__lazyQA.get().done);gate.detail=0;await toggle(page,0).click();await until(()=>!!gate.release);
  await page.evaluate(()=>__lazyQA.invalidate());gate.release();gate.release=null;await pause(100);
  assert.equal((await page.evaluate(()=>__lazyQA.get())).photoUrls,0);assert.deepEqual((await page.evaluate(()=>__lazyQA.get())).reads,[]);
  assert.equal(await page.evaluate(()=>Object.values(localStorage).some(v=>v.includes('blob:'))||Object.values(sessionStorage).some(v=>v.includes('blob:'))),false);
  await page.evaluate(()=>__lazyQA.demo('admin','today'));assert.equal(await page.locator('.accordion-toggle[aria-expanded="true"]').count(),0);
  await page.locator('[data-action="toggle-section"][data-key="assignment"]').click();assert.equal(await page.locator('[data-action="go-cleaning-assignment"]:visible').count(),1);
  await page.evaluate(()=>__lazyQA.demo('admin','cleaning'));const availability=page.locator('.assignment-availability-disclosure');assert.equal(await availability.getAttribute('open'),null);await availability.locator('summary').click();await page.waitForFunction(()=>__lazyQA.defaults().assignment);await page.evaluate(()=>__lazyQA.render());assert.equal(await availability.getAttribute('open'),'');
  await page.evaluate(()=>__lazyQA.demo('maid','schedule'));const week=page.locator('.weekly-availability-disclosure');assert.equal(await week.getAttribute('open'),null);await week.locator('summary').click();await page.waitForFunction(()=>__lazyQA.defaults().week);await page.evaluate(()=>__lazyQA.render());assert.equal(await week.getAttribute('open'),'');
  await page.evaluate(()=>__lazyQA.demo('maid','pay'));assert.equal(await page.locator('.maid-pay-disclosure[aria-expanded="true"]').count(),0);await page.locator('.maid-pay-disclosure').first().click();assert.equal(await page.locator('.maid-pay-disclosure[aria-expanded="true"]').count(),1);
  console.log('[ok] existing home, availability and pay disclosures start closed and retain explicit expansion');
  assert.deepEqual(errors,[]);assert.deepEqual(unexpected,[]);
  console.log('[ok] auth reset rejects late reads; no private persistence or console/page errors');
  console.log(`Environment: Chromium ${await browser.version()}, Playwright (Browser plugin unavailable); synthetic fixtures only; mobile touch/4x CPU/250ms response delay: ${mobile}.`);
}finally{await browser.close();}
