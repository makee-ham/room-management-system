#!/usr/bin/env node
// Browser plugin not available. Synthetic API fixtures; no operational data or writes.
import {emptyRoomFixedMemoFixture} from './empty-room-fixed-memo-fixture.mjs';
import assert from 'node:assert/strict';
import {readFile,mkdir} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');
const origin=process.env.RMS_QA_ORIGIN||'http://127.0.0.1:4179',api='https://aodikrxcczbogjpsjwjt.supabase.co/functions/v1/api';
const date='2026-10-31',now=date+'T10:00:00+09:00',before=process.env.RMS_QA_BASE_REF,output=process.env.RMS_QA_SCREENSHOTS||'WIREFRAME/QA/screenshots';
const source=before?execFileSync('git',['show',before+':WIREFRAME/index.html'],{encoding:'utf8',maxBuffer:8*1024*1024}):await readFile('WIREFRAME/index.html','utf8');
const boot='      void bootApplication();';assert.equal(source.split(boot).length,2);
const base={serviceDate:date,projectionMode:'LIVE',evaluatedAt:now,serverTime:now,reservationPhase:'none',occupied:false,roomTypeCode:'standard',roomTypeName:'스탠다드',elevatorZone:'A',dataStatus:'verified',stateVersion:1,cleaningRequired:false,candleCount:0,pinSyncStatus:'verified',primaryDisplayStatus:'READY',allocationReady:true,allocationBlocked:false,blockingReasonCodes:[],readinessReasonCodes:[],reasonCodes:[],displayReservationId:null,displayGuestCount:2,displayBaseOccupancy:2,displayCheckInAt:null,displayCheckOutAt:null,nextReservationId:null,nextCheckInAt:null,nextCheckOutAt:null,detailConditionCodes:[]};
const rooms=[
 {roomNumber:'211',cleaningRequired:true,occupied:true,reservationPhase:'current',primaryDisplayStatus:'OCCUPIED',allocationReady:false,displayReservationId:'current-211',displayCheckInAt:'2026-10-30T16:00:00+09:00',displayCheckOutAt:date+'T11:00:00+09:00',nextReservationId:'next-211',nextCheckInAt:date+'T16:00:00+09:00'},
 {roomNumber:'350',allocationBlocked:true,allocationReady:false,cleaningRequired:true,primaryDisplayStatus:'BLOCKED',blockingReasonCodes:['OPERATION_BLOCKED'],readinessReasonCodes:['OPERATION_BLOCKED','CLEANING_REQUIRED'],reasonCodes:['OPERATION_BLOCKED','CLEANING_REQUIRED']},
 {roomNumber:'516',occupied:true,reservationPhase:'current',allocationReady:false,cleaningRequired:true,primaryDisplayStatus:'OCCUPIED',displayReservationId:'current-516',displayCheckInAt:'2026-10-29T16:00:00+09:00',displayCheckOutAt:'2026-11-02T11:00:00+09:00'},
 {roomNumber:'629',reservationPhase:'upcoming',allocationReady:false,cleaningRequired:true,primaryDisplayStatus:'ARRIVAL_PENDING',displayReservationId:'next-629',displayCheckInAt:date+'T16:00:00+09:00',displayCheckOutAt:'2026-11-01T11:00:00+09:00',nextReservationId:'next-629',nextCheckInAt:date+'T16:00:00+09:00'},
 {roomNumber:'117'},
 {roomNumber:'762',occupied:true,reservationPhase:'current',allocationReady:false,primaryDisplayStatus:'OCCUPIED',displayReservationId:'long-762',displayCheckInAt:'2026-10-01T16:00:00+09:00'}
].map(r=>({...base,arrival:{status:r.occupied?'CHECKED_IN':r.displayReservationId?'SCHEDULED':'NONE',checkInReady:null,reasonCodes:null,actualCheckInAt:r.occupied?r.displayCheckInAt:null,recordedAt:null},...(r.occupied?{pinSyncStatus:'unconfigured',readinessReasonCodes:['PIN_UNCONFIGURED']}:{}),id:'room-'+r.roomNumber,...r}));
const target=(no,status,extra={})=>({roomId:'room-'+no,cleaningTargetId:'target-'+no,serviceDate:date,effectiveServiceDate:date,cleaningKind:'checkout',targetStatus:status,revision:1,isCurrent:true,endedAt:null,availableFrom:date+'T11:00:00+09:00',...extra});
let cards=[target('350','inspection_pending'),target('516','in_progress',{cleaningKind:'stayover'}),target('629','upload_pending')];
let unassigned=[target('211','unassigned')],serverRooms=rooms,failWorkflow=false,failImpact=false,delay=0,checkoutReservation=null;
let checkoutWrites=0;
const hook=`window.__axesQA={setup:rooms=>{
 LIVE_RUNTIME.authGeneration++;LIVE_RUNTIME.mode='live';LIVE_RUNTIME.status='ready';LIVE_RUNTIME.config=normalizeRuntimeConfig({apiBaseUrl:'${api}',supabaseUrl:'https://aodikrxcczbogjpsjwjt.supabase.co',supabasePublishableKey:'sb_publishable_abcdefghijklmnopqrstuvwxyz1234',featureFlags:{optionalCleaningWorkflow:true}});
 state.remote=initialRemoteState();state.role='admin';state.liveView='rooms';state.detail=null;liveRoomDetail=null;state.remote.operationalDate='${date}';state.selectedDate='${date}';
 state.remote.auth={...state.remote.auth,status:'authenticated',user:{id:'qa-admin',profileId:'qa-admin',role:'admin',displayName:'데모 QA 관리자',status:'active',mustChangePassword:false},session:{accessToken:'qa-only',expiresAt:Date.now()+3600000}};
 for(const key of ['rooms','accounts','roomTypes','reservations','notifications','availability','complaints','payroll','cleaningHistory'])Object.assign(state.remote[key],{status:'ready',lastSuccessAt:new Date().toISOString()});
 state.remote.rooms.items=rooms;state.remote.roomProjection={date:'${date}',status:'ready',items:rooms,lastSuccessAt:new Date().toISOString()};Object.assign(state.remote.homeAssignments,{date:'2026-11-01',status:'ready',items:[]});cleaningState().status='ready';syncAuthState(state);rawCloseModal();render();
 },detailWithAssignments:(room,rows)=>{cleaningState().assignments=rows;return renderLiveRoomDetailPage(room);},home:()=>{state.liveView='today';render();},snapshot:()=>({date:state.remote.roomProjection?.date,filter:state.remote.rooms.filter,view:state.liveView}),
 ${before?'':`quick:()=>{state.liveView='quickReservation';state.remote.operationalDate='2026-11-01';state.remote.roomProjection.date=state.remote.operationalDate;state.quickReservationAnchorDate=liveKstIsoDate();render();return loadLiveViewData();},
 partial:view=>{state.liveView=view;state.quickReservationAnchorDate=liveKstIsoDate();state.remote.roomProjection={...state.remote.roomProjection,partial:true,
   items:state.remote.rooms.items.map(room=>({...room,roomWorkflow:{pending:true,complete:false,notice:'청소 확인 중',stages:[]}}))};render();},
 calendarStatus:status=>{const slice=state.remote.reservations;slice.calendarRangeKey=liveReservationCalendarRange().key;slice.calendarStatus=status;slice.calendarError=status==='stale'?{status:503}:null;render();},
 allocation:liveQuickAllocationStatus,refresh:()=>loadLiveRoomProjection(),axes:liveRoomAxes,nightDate:liveQuickNightDate,workflow:roomWorkflowFromRecords,primary:liveRoomPrimary,match:liveRoomMatchesFilter,normalize:normalizeRoomFilter,summary:roomAxisSummary,
 replace:rooms=>{state.remote.roomProjection.items=rooms;render();},date:date=>{state.remote.operationalDate=date;state.selectedDate=date;return loadLiveRoomProjection();},logout:()=>{LIVE_RUNTIME.authGeneration++;state.remote=initialRemoteState();render();},state:()=>state.remote.roomProjection,
 demoStages:()=>{const saved=state,room=ROOMS.find(r=>r.no==='211'),occupancy=room.occupancy,request=room.stayoverRequest;state=structuredClone(state);state.selectedDate='2026-08-15';state.time='10:00';state.reservations=[];state.manualAssignmentTargets=[];state.manualCleaningRequests={};state.cleaningTargets={};state.assignments={};state.cleaningSubmissions={};state.cleaningAttempts={qa:{id:'qa',room:'211',status:'upload',workDate:'2026-08-15',kind:'추가 청소'}};state.currentAttemptByRoom={'211':'qa'};room.occupancy='occupied';room.stayoverRequest=null;try{const result=[];for(const [job,status]of [['upload','upload'],['inspection','submitted'],['reclean','rejected'],['approved','approved']]){state.jobs['211']=job;state.cleaningAttempts.qa.status=status;result.push(demoRoomAxes('211'));}return result;}finally{state=saved;room.occupancy=occupancy;room.stayoverRequest=request;}},
 editor:room=>liveRoomEditorOptions({room,record:{blocks:[],issues:[]},category:'MAINTENANCE',description:''}).body,`}
 };`;
const browser=await chromium.launch({headless:true,executablePath:process.env.RMS_QA_CHROMIUM_EXECUTABLE}),context=await browser.newContext({viewport:{width:390,height:900},timezoneId:'America/New_York',serviceWorkers:'block',reducedMotion:'reduce'}),page=await context.newPage(),errors=[],unexpected=[],requests=[];
page.setDefaultTimeout(7000);await page.clock.setFixedTime(new Date(now));
page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(['warning','error'].includes(m.type())&&!/Service Worker registration blocked|Failed to load resource.*503/.test(m.text()))errors.push(m.text());});
await page.route('**/*',async route=>{
  const fixedMemoFixture=emptyRoomFixedMemoFixture(route,api);if(fixedMemoFixture)return fixedMemoFixture;

 const req=route.request(),url=new URL(req.url());if(url.origin===origin){if(url.pathname.endsWith('/index.html'))return route.fulfill({contentType:'text/html',body:source.replace(boot,hook)});if(url.pathname==='/runtime-config.json')return route.fulfill({json:{mode:'demo'}});return route.continue();}
 const path=url.pathname.replace('/functions/v1/api',''),day=url.searchParams.get('serviceDate')||date;requests.push(path);
 if(req.method()==='POST'&&path==='/v1/reservations/qa-turnover/manual-checkout'){
  assert.equal(++checkoutWrites,1);
  assert.deepEqual(req.postDataJSON(),{expectedVersion:3,reasonCode:'ADMIN_MANUAL_CHECKOUT'});
  assert(req.headers()['idempotency-key']);
  const room=serverRooms.find(r=>r.id===checkoutReservation.roomId);
  checkoutReservation={...checkoutReservation,status:'checked_out',actualCheckoutAt:now,version:4};
  Object.assign(room,{occupied:false,reservationPhase:'none',arrival:{status:'NONE'},cleaningRequired:true,
    allocationReady:false,readinessReasonCodes:['CLEANING_REQUIRED'],displayReservationId:null,stateVersion:2});
  unassigned=unassigned.map(row=>({...row,availableFrom:now,currentDeparture:{actualCheckoutAt:now}}));
  return route.fulfill({json:{reservation:checkoutReservation}});
 }
 if(req.method()==='POST'&&path==='/v1/rooms/room-117/candles'){
  const body=req.postDataJSON(),room=rooms.find(r=>r.roomNumber==='117');
  assert.equal(body.expectedRoomVersion,room.stateVersion);
  assert.equal(body.physicallyVerified,body.count<room.candleCount);
  assert.equal(Math.abs(body.count-room.candleCount),1);
  room.candleCount=body.count;room.stateVersion++;
  return route.fulfill({json:{room}});
 }
 if(req.method()==='GET'&&req.url().startsWith(api)){
  if(path==='/v1/reservations/qa-turnover')return route.fulfill({json:{reservation:checkoutReservation}});
  if(path==='/v1/room-types')return route.fulfill({json:{items:[{id:'standard',code:'standard',baseOccupancy:2,maxOccupancy:4}]}});
  if(path==='/v1/rooms'){const snapshot=structuredClone(serverRooms);await new Promise(r=>setTimeout(r,delay));return route.fulfill({json:{rooms:snapshot.map(room=>({...room,serviceDate:day,projectionMode:day===date?'LIVE':day<date?'PAST':'FUTURE',...(day<date&&room.roomNumber==='211'?{cleaningRequired:false}:{})}))}});}
  if(path==='/v1/assignments')return route.fulfill(failWorkflow?{status:503,json:{error:{code:'QA_UNAVAILABLE'}}}:{json:{assignments:cards}});
  if(path==='/v1/assignments/commit-impact')return route.fulfill(failImpact||failWorkflow?{status:503,json:{error:{code:'QA_UNAVAILABLE'}}}:{json:{impact:{serviceDate:day,committableDrafts:[],blockedDrafts:[],remainingUnassignedTargets:unassigned}}});
  if(path==='/v1/room-pin-sheet-sync/status')return route.fulfill({json:{sync:{version:1,pending:0,failed:0,operatorBlocked:false,lastSuccessAt:now}}});
  if(path==='/v1/notifications/unread-count')return route.fulfill({json:{unreadCount:0}});
  if(path==='/v1/reservations')return route.fulfill({json:{reservations:checkoutReservation?[checkoutReservation]:[],nextCursor:null}});
  if(path==='/v1/assignment-change-requests')return route.fulfill({json:{requests:[],nextCursor:null}});
  if(path==='/v1/inspections')return route.fulfill({json:{submissions:[],nextCursor:null}});
  const match=path.match(/^\/v1\/rooms\/(room-\d+)(?:\/(events|operation-blocks|issues|reports|candle-events|pin-sync))?$/);
  if(match){const room=serverRooms.find(r=>r.id===match[1]);return route.fulfill({json:!match[2]?{room}:match[2]==='pin-sync'?{pinSync:{status:'verified',version:1}}:match[2]==='candle-events'?{events:[]}:{roomId:room.id,roomStateVersion:1,items:[],nextCursor:null}});}
 }
 unexpected.push(req.method()+' '+path);return route.abort();
});
const action=name=>page.locator(`[data-action="${name}"]:visible`).first(),shortcut=key=>page.locator(`.checkout-due-shortcut[data-filter="${key}"]:visible`),card=no=>page.locator(`[data-live-room="${no}"]`),shown=()=>page.locator('[data-live-room]').evaluateAll(es=>es.map(e=>e.dataset.liveRoom).sort());
const setup=async()=>{await page.evaluate(rooms=>__axesQA.setup(rooms),rooms);if(!before)await page.evaluate(()=>__axesQA.refresh());};
const shot=async name=>page.screenshot({path:`${output}/room-state-axes-${name}.png`});
try{
 await mkdir(output,{recursive:true});await page.goto(origin+'/index.html');await setup();
 const reportedRooms=['332','211','455'].map(no=>({...rooms[0],id:'room-'+no,roomNumber:no,nextReservationId:null,nextCheckInAt:null,displayCheckOutAt:(no==='332'?'2026-11-03':date)+'T11:00:00+09:00',cleaningRequired:no!=='332',roomWorkflow:{incomplete:no!=='332',stages:no==='332'?[]:['퇴실 대기']}}));
 await page.evaluate(rooms=>__axesQA.setup(rooms),reportedRooms);
 for(const width of [390,1440]){await page.setViewportSize({width,height:900});await page.screenshot({path:`${output}/occupied-pin-${before?'before':'after'}-${width}.png`});}
 await setup();
 for(const width of [390,1440]){await page.setViewportSize({width,height:900});await shot(`${before?'before':'after'}-${width}`);}
 if(before){console.log('[ok] Same synthetic rooms, date, role and viewports baseline');}
 else{
  assert.equal(await page.title(),'객실 현황 · CASTLE THE ART');assert.match(page.url(),/index.html/);
  for(const width of [360,390,420,421,505,768,1100,1101,1240,1241,1440]){
   await page.setViewportSize({width,height:900});
   const filled=await page.locator('.room-list-status').evaluateAll(cells=>cells.map(cell=>{
    const panel=cell.querySelector('.concept-status-panel');
    return panel.offsetWidth===cell.clientWidth && panel.offsetHeight===cell.clientHeight;
   }));
   assert.equal(filled.length,rooms.length);
   assert(filled.every(Boolean),`Room status must fill its cell at ${width}px`);
  }
  console.log('[ok] Room status fills the entire cell at mobile, tablet and desktop breakpoints');
  const sort=page.getByRole('combobox',{name:'객실번호 정렬',exact:true});
  const orderedNumbers=()=>page.locator('[data-live-room]').evaluateAll(rows=>rows.map(row=>row.dataset.liveRoom));
  const types={standard:['762','350','553'],premium:['135','117','139'],oceanPremium:['641','536','639'],oceanFamily:['1010','211','142']};
  const sortRooms=Object.entries(types).flatMap(([roomTypeCode,numbers])=>numbers.map(roomNumber=>({
   ...rooms[4],id:'room-'+roomNumber,roomNumber,roomTypeCode,roomWorkflow:{incomplete:false,stages:[]}
  })));
  const chooseType=key=>page.locator(`[data-action="filter-room-type"][data-type="${key}"]`).click();
  const beforeSortRequests=requests.length;
  await page.evaluate(items=>__axesQA.setup(items),sortRooms);
  const original=await orderedNumbers();
  for(const width of [360,390,768,1440]){
   await page.setViewportSize({width,height:900});
   await sort.focus();await page.keyboard.press('ArrowDown');
   await page.waitForFunction(()=>document.activeElement?.dataset.control==='room-number-sort'&&document.activeElement.value==='asc');
   assert(await sort.evaluate(el=>el.offsetHeight>=44&&el.offsetWidth>=44));
   for(const [key,numbers] of Object.entries({all:sortRooms.map(room=>room.roomNumber),...types})){
    await chooseType(key);
    const ascending=[...numbers].sort((a,b)=>Number(a)-Number(b));
    assert.deepEqual(await orderedNumbers(),ascending);
    await sort.selectOption('desc');
    assert.deepEqual(await orderedNumbers(),ascending.reverse());
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
    if(key==='standard'&&[390,1440].includes(width)){
     await page.evaluate(()=>scrollTo(0,0));await shot(`number-sort-${width}`);
    }
    await sort.selectOption('asc');
   }
   await chooseType('all');await sort.selectOption('desc');
   await page.locator('#live-room-search').fill('13');
   await page.waitForFunction(()=>document.querySelectorAll('[data-live-room]').length===2);
   assert.deepEqual(await orderedNumbers(),['139','135']);
   await page.locator('[data-control="live-room-filter"]').selectOption('vacant');
   assert.deepEqual(await orderedNumbers(),['139','135']);
   await chooseType('all');await sort.selectOption('default');assert.deepEqual(await orderedNumbers(),original);
  }
  assert.equal(requests.length,beforeSortRequests);
  await setup();
  console.log('[ok] Room number sort for all rooms and four types, search, filters, default order, keyboard and no API calls');
  const reservationCard=page.locator('section.card').filter({has:page.getByRole('heading',{name:'예약·입퇴실',exact:true})});
  const candles=page.getByRole('group',{name:'117호 촛불 수량'});
  const up=candles.getByRole('button',{name:'촛불 1개 늘리기'}),down=candles.getByRole('button',{name:'촛불 1개 줄이기'});
  const openRoom=async no=>{
   await card(no).locator('[data-action="open-live-room-detail"]').click();
   await page.getByRole('heading',{name:'촛불 현황'}).waitFor();
   await page.waitForFunction(()=>document.activeElement===document.querySelector('#main-content'));
  };
  // Synthetic completed reclean. The server still returns a current revision for every rejected target.
  const cleared={...rooms[4],id:'room-139',roomNumber:'139',roomTypeCode:'premium',elevatorZone:'C'};
  const rounds=['rejected','rejected','approved'].map((status,i)=>target('139',status,{
    cleaningTargetId:'round-'+i,assignmentId:'assignment-'+i,cleaningKind:i?'reclean':'checkout',
    attemptStatus:status,submissionStatus:status,maidDisplayName:'QA 이전 담당',feeSnapshot:12345
  }));
  const savedCards=cards;cards=[...cards,...rounds];serverRooms=[...rooms,cleared];
  await page.evaluate(()=>__axesQA.refresh());
  assert.equal(await page.evaluate(()=>__axesQA.summary('cleaning').count),4);
  assert.equal(await page.evaluate(()=>__axesQA.summary('ready').count),2);
  for(const width of [360,390,768,1440]){
    await page.setViewportSize({width,height:900});
    assert.match(await card('139').innerText(),/입실 가능/);
    assert.doesNotMatch(await card('139').innerText(),/재청소|청소 미완료|청소 진행 보기/);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
    if(width===390||width===1440)await card('139').screenshot({path:output+'/room-readiness-card-'+width+'.png'});
  }
  await page.locator('[data-control="live-room-filter"]').selectOption('cleaning');assert(!(await shown()).includes('139'));
  await page.locator('[data-control="live-room-filter"]').selectOption('ready');assert((await shown()).includes('139'));
  await openRoom('139');
  await page.locator('.room-stay-overview').getByText('현재 입실 가능',{exact:true}).waitFor();
  const cleaningSection=page.locator('section.card').filter({has:page.getByRole('heading',{name:'청소 작업',exact:true})});
  await cleaningSection.getByText('청소 예정 없음',{exact:true}).waitFor();
  assert.doesNotMatch(await cleaningSection.innerText(),/재청소|청소 진행 보기|QA 이전 담당/);
  await cleaningSection.screenshot({path:output+'/room-readiness-detail.png'});
  const detail=await page.evaluate(([room,rows])=>__axesQA.detailWithAssignments(room,rows),
    [{...cleared,roomWorkflow:{incomplete:true,stages:['재청소']}},rounds]);
  assert.match(detail,/현재 입실 가능/);assert.doesNotMatch(detail,/QA 이전 담당|재청소|청소 진행 보기|12,345/);
  await action('back').click();serverRooms=rooms;cards=savedCards;await setup();
  console.log('[ok] Completed reclean with two current rejected rounds: ready card, filters, counts and detail');
  await openRoom('117');
  assert(await reservationCard.getByText('예약 없음',{exact:true}).isVisible());
  for(const width of [360,390,768,1440]){
   await page.setViewportSize({width,height:900});
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
   assert(await up.evaluate(el=>el.offsetWidth>=44&&el.offsetHeight>=44));
   assert(await down.isDisabled());
   if(width===390){
    await reservationCard.screenshot({path:output+'/room-reservation-empty-390.png'});
    await candles.locator('..').screenshot({path:output+'/room-candle-control-390.png'});
   }
  }
  await up.press('Enter');
  await page.waitForFunction(()=>document.querySelector('.room-candle-control output')?.textContent==='1개');
  await down.press('Enter');await page.getByRole('dialog').waitFor();
  assert.equal(await page.locator('#live-room-candle-count').inputValue(),'0');
  await page.locator('#live-room-candle-verified').check();
  await page.getByRole('dialog').locator('[data-action="submit-live-room-candle"]').click();
  await page.getByRole('dialog').waitFor({state:'hidden'});
  await page.waitForFunction(()=>document.querySelector('.room-candle-control output')?.textContent==='0개');
  assert(await down.isDisabled());
  await action('back').click();
  const emptyRoom=rooms.find(r=>r.roomNumber==='117');
  emptyRoom.reservationPhase=null;
  await openRoom('117');await reservationCard.getByText('예약 정보 확인 필요',{exact:true}).waitFor();
  await action('back').click();emptyRoom.reservationPhase='none';
  await openRoom('629');assert.equal(await reservationCard.getByText('예약 없음',{exact:true}).count(),0);
  assert(await reservationCard.getByText('예정 체크아웃',{exact:true}).isVisible());
  await action('back').click();await setup();
  console.log('[ok] Confirmed empty vs unknown vs booked, candle 0 → 1 → verified recovery → 0, keyboard controls at four widths');
  const summaries=await page.evaluate(()=>Object.fromEntries(['occupied','vacant','arrival','checkout','cleaning','ready','blocked'].map(k=>[k,__axesQA.summary(k).count])));
  assert.deepEqual(summaries,{occupied:3,vacant:3,arrival:2,checkout:1,cleaning:4,ready:1,blocked:1});
  for(const no of ['211','516','762']){
   const text=await card(no).innerText();assert(!text.includes('운영 제한'));assert.equal(text.match(/비밀번호 미설정/g)?.length,1);assert(await card(no).getByRole('button',{name:`${no}호 비밀번호 보기`,exact:true}).isDisabled());
  }
  assert.match(await card('211').innerText(),/투숙 중/);assert.match(await card('211').innerText(),/입실 예정/);assert.match(await card('211').innerText(),/퇴실 예정/);assert.match(await card('211').innerText(),/퇴실 대기/);assert.match(await card('350').innerText(),/운영 제한/);assert.match(await card('350').innerText(),/검수 대기/);
  const options=await page.locator('[data-control="live-room-filter"]').innerText();assert(!/예약 있음|퇴실점검 대상|배정 가능|배정 불가/.test(options));
  for(const width of [360,390,768,1440]){
   await page.setViewportSize({width,height:900});await page.evaluate(()=>scrollTo(0,0));assert(await page.locator('#main-content').innerText());assert.equal(await page.locator('vite-error-overlay,nextjs-portal').count(),0);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
   for(const [filter,expected] of [['occupied',['211','516','762']],['vacant',['117','350','629']],['arrival',['211','629']],['checkout-due',['211']],['cleaning',['211','350','516','629']],['blocked',['350']],['ready',['117']]]){await page.locator('[data-control="live-room-filter"]').selectOption(filter);assert.deepEqual(await shown(),expected);}
   await page.locator('#live-room-search').fill('629');await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));await shortcut('arrival').focus();await page.keyboard.press('Enter');assert.deepEqual(await shown(),['211','629']);assert.equal(await page.locator('#live-room-search').inputValue(),'');await page.waitForFunction(()=>document.activeElement?.dataset.control==='live-room-filter');
   assert(await shortcut('arrival').evaluate(e=>{const r=e.getBoundingClientRect();return r.width>=44&&r.height>=44&&!!e.getAttribute('aria-label');}));
   await action('live-room-export').click();await page.getByRole('dialog').waitFor();await page.keyboard.press('Tab');assert(await page.getByRole('dialog').evaluate(e=>e.contains(document.activeElement)));await page.keyboard.press('Escape');await page.getByRole('dialog').waitFor({state:'hidden'});await page.waitForFunction(()=>document.activeElement?.dataset.action==='live-room-export');
   await action('live-room-export').click();await page.getByRole('dialog').waitFor();await page.goBack();await page.getByRole('dialog').waitFor({state:'hidden'});assert.equal((await page.evaluate(()=>__axesQA.snapshot())).filter,'arrival');
   await card('211').locator('[data-action="open-live-room-reservation-status"]').click();await page.getByRole('dialog').waitFor();await page.getByRole('dialog').getByText(/211호/).first().waitFor();await page.keyboard.press('Escape');
   await card('211').locator('[data-action="open-live-room-detail"]').click();await page.getByRole('heading',{name:/211호/}).first().waitFor();
   await page.waitForFunction(()=>document.activeElement===document.querySelector('#main-content'));
   const overview=page.locator('.room-stay-overview');
   assert(await overview.getByText('현재 입실 불가',{exact:true}).isVisible());
   assert.match(await overview.innerText(),/투숙 중/);
   assert.match(await overview.innerText(),/다음 입실/);
   const corrections=page.locator('details').filter({has:page.getByText('객실 상태 수정',{exact:true})});
   await corrections.locator('summary').press('Enter');
   assert(await corrections.getByRole('button',{name:'투숙 상태 수정'}).isVisible());
   await corrections.locator('summary').press('Enter');
   if(width===390){await page.evaluate(()=>scrollTo(0,0));await page.screenshot({path:output+'/work-room-summary-390.png'});}
   await page.getByText('객실 변경 이력',{exact:true}).press('Enter');
   await page.getByText('변경 이력이 없습니다.',{exact:true}).waitFor();
   const scrolled=await page.evaluate(()=>{scrollTo({top:400,behavior:'instant'});return {y:scrollY,headerTop:document.querySelector('.topbar').getBoundingClientRect().top};});
   assert(scrolled.y>0,'room detail must be scrolled');
   assert.equal(scrolled.headerTop,0,'no banner: the scrolled header must meet the top edge');
   await action('back').click();await card('211').waitFor();assert.deepEqual(await shown(),['211','629']);
   if([390,1440].includes(width)){await page.evaluate(()=>scrollTo(0,0));await shot(`filtered-${width}`);await card('211').scrollIntoViewIfNeeded();await shot(`turnover-${width}`);}
   await page.evaluate(()=>__axesQA.home());assert.equal(await page.locator('.today-summary > button').count(),4);assert.match(await shortcut('arrival').innerText(),/입실 예정 2개/);assert.match(await shortcut('checkout-due').innerText(),/퇴실 예정 1개/);
   if([390,1440].includes(width)){await page.evaluate(()=>scrollTo(0,0));await shot(`home-${width}`);}
   await page.locator('[data-action="filter-rooms"][data-filter="cleaning"]').click();assert.deepEqual(await shown(),['211','350','516','629']);
  }
  console.log('[ok] Independent counts/filters overlap; 4 widths, destinations, keyboard/focus/modal/Back, 44px/accessibility/overflow');
  const pending={...rooms[0],occupied:true,cleaningRequired:false,nextCheckInAt:null,nextReservationId:null,displayCheckOutAt:'2026-11-01T11:00:00+09:00',roomWorkflow:{incomplete:false,stages:[]},allocationReady:true,pinSyncStatus:'verified',readinessReasonCodes:[],arrival:{status:'CHECKIN_PENDING',checkInReady:false,reasonCodes:['CLEANING_REQUIRED'],actualCheckInAt:null,recordedAt:now}};
  const move={...pending,roomNumber:'351',id:'room-351',reservationPhase:'upcoming',displayCheckInAt:'2026-11-01T16:00:00+09:00',displayCheckOutAt:'2026-11-02T11:00:00+09:00',arrival:{status:'ROOM_MOVE_PENDING',checkInReady:null,reasonCodes:null,actualCheckInAt:now,recordedAt:now}};
  await page.evaluate(rooms=>__axesQA.setup(rooms),[pending,move]);
  assert.match(await card('211').innerText(),/입실 대기/);assert.match(await card('211').innerText(),/입실 준비 승인 필요/);
  assert.doesNotMatch(await card('211').innerText(),/입실 가능|투숙 중/);
  assert.match(await card('351').innerText(),/객실 이동 예정/);assert.doesNotMatch(await card('351').innerText(),/투숙 중/);
  for(const width of [360,390,768,1440]){
    await page.setViewportSize({width,height:900});
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
    if(width===390){await card('211').scrollIntoViewIfNeeded();await page.screenshot({path:output+'/late-reservation-arrival-390.png'});}
  }
  for(const projectionMode of ['PAST','FUTURE','LIVE']){
    const legacy={...pending,projectionMode,arrival:projectionMode==='LIVE'?undefined:null};
    const axes=await page.evaluate(room=>__axesQA.axes(room),legacy);
    assert.equal(axes.occupied,null);assert.equal(axes.ready,null);
  }
  const kstDays=await page.evaluate(()=>['2026-10-30T14:59:59Z','2026-10-30T15:00:00Z','2026-10-31T00:00:00+09:00'].map(__axesQA.nightDate));
  assert.deepEqual(kstDays,['2026-10-30','2026-10-31','2026-10-31']);
  const readyPending={...pending,allocationReady:false,arrival:{...pending.arrival,checkInReady:true,reasonCodes:[]}};
  assert.equal(await page.evaluate(room=>__axesQA.axes(room).ready,readyPending),true);
  assert.equal(await page.evaluate(room=>__axesQA.primary(room).label,readyPending),'입실 대기');
  const actual=await page.evaluate(room=>__axesQA.axes(room),{...pending,occupied:false,arrival:{status:'CHECKED_IN',actualCheckInAt:now}});
  assert.equal(actual.occupied,true);
  await setup();
  const occupiedPinRoom={...rooms[0],nextReservationId:null,nextCheckInAt:null,roomWorkflow:{incomplete:true,stages:['퇴실 대기']}};
  for(const no of ['332','211','455']){
   const room={...occupiedPinRoom,id:'regression-'+no,roomNumber:no,displayCheckOutAt:(no==='332'?'2026-11-03':date)+'T11:00:00+09:00',cleaningRequired:no!=='332',roomWorkflow:{incomplete:no!=='332',stages:no==='332'?[]:['퇴실 대기']}};
   const result=await page.evaluate(room=>({axes:__axesQA.axes(room),primary:__axesQA.primary(room)}),room);
   assert.equal(result.axes.blocked,false);assert.deepEqual(result.axes.blockReasons,[]);assert.equal(result.axes.ready,false);assert.equal(result.axes.checkout,no!=='332');assert.equal(result.primary.key,'occupied');
  }
  for(const code of ['CANDLE_PRESENT','OPERATION_BLOCKED','ROOM_ISSUE_BLOCKED','DATA_UNCONFIRMED','PIN_MISMATCH']){
   const result=await page.evaluate(room=>__axesQA.axes(room),{...occupiedPinRoom,readinessReasonCodes:['PIN_UNCONFIGURED',code]});
   assert.equal(result.blocked,true,code);assert.equal(result.blockReasons.length,1,code);assert.equal(result.ready,false,code);
  }
  for(const occupied of [false,null]){
   const result=await page.evaluate(room=>__axesQA.axes(room),{...occupiedPinRoom,occupied,arrival:occupied===false?{status:'NONE'}:null});assert.equal(result.blocked,true);assert.equal(result.ready,false);
  }
  assert.equal(await page.evaluate(room=>__axesQA.axes(room).blocked,{...occupiedPinRoom,allocationBlocked:true}),true,'server operation block remains authoritative');
  assert.equal(await page.evaluate(room=>__axesQA.axes(room).blocked,{...occupiedPinRoom,allocationBlocked:undefined,readinessReasonCodes:undefined}),null,'missing readiness remains unknown');
  console.log('[ok] Occupied PIN-unconfigured warning stays separate; 332/211/455 checkout, real blocks/mismatch, vacant/unknown readiness preserved');
  const workflow=async(row,changes={},options={complete:true})=>page.evaluate(([room,rows,options])=>__axesQA.workflow(room,rows,options),[{...rooms[0],...changes},Array.isArray(row)?row:[row],options]);
  for(const [status,label]of [['unassigned','퇴실 대기'],['draft_assigned','퇴실 대기'],['notified','퇴실 대기'],['in_progress','청소 중'],['upload_pending','업로드 대기'],['inspection_pending','검수 대기']]){const w=await workflow(target('211',status));assert.equal(w.incomplete,true);assert.deepEqual(w.stages,[label]);}
  const overdue=await workflow(target('211','unassigned',{availableFrom:date+'T08:00:00+09:00'}),{occupied:false});
  assert.equal(overdue.awaitingCheckout,true);assert.equal(overdue.awaitingAssignment,false);
  assert.deepEqual((await workflow(target('211','notified',{currentDeparture:{actualCheckoutAt:date+'T09:00:00+09:00'}}))).stages,['청소 대기']);
  assert.deepEqual((await workflow(target('211','notified',{availableFrom:date+'T09:00:00+09:00',cleaningKind:'stayover'}))).stages,['청소 대기']);
  for(const status of ['approved','cancelled'])assert.equal((await workflow(target('211',status),{cleaningRequired:false})).incomplete,false);
  assert.equal((await workflow(target('211','upload_pending',{attemptStatus:'field_completed'}))).incomplete,true);
  assert.equal((await workflow(target('211','inspection_pending',{attemptStatus:'submitted'}))).incomplete,true);
  const older=target('211','notified',{revision:1,isCurrent:false}),approved=target('211','approved',{revision:2});assert.equal((await workflow([older,approved],{cleaningRequired:false})).incomplete,false);
  assert.deepEqual((await workflow([target('211','in_progress'),target('211','in_progress')])).stages,['청소 중']);
  assert.equal((await workflow([approved,target('211','inspection_pending',{cleaningTargetId:'another'})])).incomplete,true);
  const rejected=target('211','rejected',{cleaningKind:'reclean'});
  const active=target('211','in_progress',{cleaningKind:'reclean',cleaningTargetId:'successor'});
  assert.deepEqual((await workflow([rejected,active])).stages,['재청소','청소 중']);
  assert.deepEqual((await workflow([rejected,active],{cleaningRequired:false})).stages,[]);
  assert.deepEqual((await workflow([rejected,target('211','inspection_pending',{cleaningTargetId:'other'})])).stages,['검수 대기']);
  assert.equal((await workflow([rejected],{cleaningRequired:undefined})).incomplete,null);
  assert.equal((await workflow([],{cleaningRequired:true})).incomplete,true,'unlisted earlier-date active obligation remains included');
  assert.equal((await workflow([],{cleaningRequired:false},{complete:false})).incomplete,false);
  const result=await page.evaluate(room=>({axes:__axesQA.axes(room),primary:__axesQA.primary(room),editor:__axesQA.editor(room)}),{...rooms[1],primaryDisplayStatus:'READY',displayStatusOverride:'READY',roomWorkflow:{incomplete:true,stages:['검수 대기']}});assert.equal(result.primary.key,'blocked');assert.equal(result.axes.cleaning,true);assert(!result.editor.includes('room-correction-display'));assert(!result.editor.includes('data-kind="status"'));assert(result.editor.includes('운영 중지 등록'));
  assert.deepEqual(await page.evaluate(()=>['reserved','reservation','checkout-inspection','default'].map(__axesQA.normalize)),['all','all','all','vacant']);
  const demoStages=await page.evaluate(()=>__axesQA.demoStages());assert.deepEqual(demoStages.map(a=>a.cleaning),[true,true,true,false]);assert.deepEqual(demoStages.slice(0,3).map(a=>a.stages[0]),['업로드 대기','검수 대기','재청소']);assert(demoStages.every(a=>a.occupied));
  console.log('[ok] Stages through inspection approval, cancellation/reclean, duplicate/replaced targets, independent override-free presentation');
  const pendingRooms=rooms.map(room=>room.roomNumber==='117'?{...room,displayStatusOverride:'READY'}:room);
  await page.evaluate(rooms=>{__axesQA.setup(rooms);__axesQA.partial('rooms');},pendingRooms);
  assert.equal(await card('117').getAttribute('data-allocation-ready'),'false');
  assert.match(await card('117').innerText(),/청소 확인 중/);
  assert.doesNotMatch(await card('117').innerText(),/입실 가능|청소 작업 없음/);
  assert.match(await card('211').innerText(),/투숙 중/);
  assert.match(await card('211').innerText(),/청소 확인 중/);
  assert.equal(await page.locator('[data-action="live-room-cleaning"],[data-action="open-live-cleaning-request"]').count(),0);
  assert.equal(await page.evaluate(()=>__axesQA.summary('occupied').count),3);
  for(const axis of ['cleaning','ready']){
    assert.deepEqual(await page.evaluate(key=>__axesQA.summary(key),axis),{count:null,label:'확인 중'});
    await page.locator('[data-control="live-room-filter"]').selectOption(axis);
    assert.deepEqual(await shown(),[]);
    assert.match(await page.locator('.inline-empty').innerText(),/청소 확인 중/);
    assert.equal(await page.locator('[data-room-empty]').isVisible(),false);
  }
  await page.evaluate(()=>__axesQA.partial('quickReservation'));
  const pendingRow=no=>page.locator(`[data-quick-row="${no}"]`);
  assert.match(await pendingRow('117').getByRole('rowheader').innerText(),/청소 확인 중/);
  assert.match(await pendingRow('211').getByRole('rowheader').innerText(),/투숙 중 · 청소 확인 중/);
  assert.equal(await pendingRow('117').locator(`[data-date="${date}"]`).getAttribute('data-quick-status'),'unknown');
  assert.equal(await pendingRow('117').locator('[data-date="2026-11-01"]').getAttribute('data-bookable'),'true');
  await page.evaluate(()=>__axesQA.home());
  const cleaningMetric=page.locator('.room-axis-summary [data-filter="cleaning"]');
  assert.match(await cleaningMetric.innerText(),/확인 중/);assert(await cleaningMetric.isDisabled());
  failImpact=true;await setup();
  assert.equal(await card('117').getAttribute('data-allocation-ready'),'false');
  assert.match(await card('117').innerText(),/청소 확인 필요/);
  assert.equal(await page.evaluate(()=>__axesQA.summary('ready').count),null);
  assert.equal(await page.evaluate(()=>__axesQA.summary('cleaning').count),4);
  assert(await action('refresh-live-rooms').isEnabled());
  failImpact=false;await page.evaluate(()=>__axesQA.refresh());
  assert.equal(await card('117').getAttribute('data-allocation-ready'),'true');
  assert.match(await card('117').innerText(),/입실 가능/);
  console.log('[ok] Pending assignments and impact, impact-only failure and recovery across cards, metrics, filters and quick booking');
  serverRooms=[...rooms,rooms[0]];await page.evaluate(()=>__axesQA.refresh());assert.equal(await page.evaluate(()=>__axesQA.summary('cleaning').count),4);assert.equal((await page.evaluate(()=>__axesQA.state())).items.length,6);
  failWorkflow=true;await page.evaluate(()=>__axesQA.refresh());assert.equal(await page.evaluate(()=>__axesQA.summary('cleaning').count),4);await page.locator('[data-control="live-room-filter"]').selectOption('cleaning');assert.deepEqual(await shown(),['211','350','516','629'],'known cleaning rooms remain visible during partial failure');assert.match(await page.locator('#main-content').innerText(),/청소 상세 조회 실패/);assert(await action('refresh-live-rooms').isEnabled());assert(!(await page.locator('#main-content').innerText()).includes('확인되지 않은 상태는 0건으로 표시하지 않습니다'));
  failWorkflow=false;serverRooms=rooms;await setup();const readCount=requests.filter(p=>p==='/v1/assignments/commit-impact').length;await page.evaluate(()=>__axesQA.date('2026-11-03'));assert.equal(requests.filter(p=>p==='/v1/assignments/commit-impact').length,readCount);assert.equal(await page.evaluate(()=>__axesQA.summary('cleaning').count),null);assert.match(await page.locator('#main-content').innerText(),/미배정 청소 대상 확인 필요/);
  await page.evaluate(()=>__axesQA.date('2026-10-29'));assert.equal(await page.evaluate(()=>__axesQA.summary('cleaning').count),3);assert.match(await page.locator('#main-content').innerText(),/과거 청소 진행 단계 확인 불가/);
  await setup();delay=200;await page.evaluate(()=>{void __axesQA.refresh();});await page.evaluate(()=>__axesQA.date('2026-11-01'));await page.waitForTimeout(250);assert.equal((await page.evaluate(()=>__axesQA.state())).date,'2026-11-01');await page.evaluate(()=>{void __axesQA.refresh();__axesQA.logout();});await page.waitForTimeout(250);assert.notEqual((await page.evaluate(()=>__axesQA.state()))?.status,'ready');
  console.log('[ok] Real loader composition, unique rooms, partial API failures, future/past limits, date/session race guards');
  // Enter quick booking from another service date. Use the real loader with synthetic records.
  delay=0;
  serverRooms=rooms.map(room=>({...room,occupied:false,arrival:{status:'NONE'},allocationReady:true,allocationBlocked:false,
    pinSyncStatus:'unconfigured',blockingReasonCodes:[],readinessReasonCodes:[],nextCheckInAt:null,displayCheckInAt:null,
    reservationPhase:'none',detailConditionCodes:room.roomNumber==='350'?['PIN_SYNC_WARNING','ROOM_ISSUE_PRESENT']:['PIN_SYNC_WARNING'],
    cleaningRequired:['211','350','516','629'].includes(room.roomNumber)}));
  Object.assign(serverRooms.find(room=>room.roomNumber==='762'),{allocationBlocked:true,allocationReady:false,
    blockingReasonCodes:['OPERATION_BLOCKED'],readinessReasonCodes:['OPERATION_BLOCKED']});
  cards=['211','350'].map(no=>target(no,'notified',{maidProfileId:'qa-maid',planningDate:date}));
  cards.push(target('516','notified',{maidProfileId:'qa-maid',planningDate:'2026-11-01'}),target('629','cancelled'));
  unassigned=[];
  await page.evaluate(input=>__axesQA.setup(input),serverRooms);
  await page.evaluate(()=>__axesQA.quick());
  const quickRow=no=>page.locator(`[data-quick-row="${no}"]`);
  await page.evaluate(()=>__axesQA.calendarStatus('refreshing'));
  assert(await quickRow('117').isVisible());
  assert.equal(await page.locator('.quick-booking-page .notice-info').count(),0);
  assert.equal(await page.locator('.live-strip:visible').count(),0);
  await page.setViewportSize({width:390,height:900});
  await page.screenshot({path:`${output}/quick-booking-refresh-390.png`});
  await page.evaluate(()=>__axesQA.calendarStatus('stale'));
  assert.match(await page.locator('.quick-booking-page [role="alert"]').innerText(),/이전 예약 일정/);
  await page.evaluate(()=>__axesQA.calendarStatus('ready'));
  assert.equal(await page.locator('.quick-booking-page [role="alert"]').count(),0);
  for(const [no,tone] of [['117','ready'],['211','scheduled'],['350','scheduled'],['516','scheduled'],['629','scheduled'],['762','attention']]){
    const row=quickRow(no),header=row.getByRole('rowheader'),todayCell=row.locator(`[data-date="${date}"]`);
    assert.equal(await header.getAttribute('data-quick-status'),tone);
    assert.equal(await todayCell.getAttribute('data-quick-status'),tone);
    assert.equal(await todayCell.getAttribute('data-bookable'),'true');
    assert.equal(await row.locator('[data-date="2026-11-01"]').getAttribute('data-quick-status'),null);
  }
  const sharedStatus=room=>page.evaluate(({room,date})=>({card:__axesQA.primary(room).label,quick:__axesQA.allocation(room,date)}),{room,date});
  const vacant={...serverRooms.find(room=>room.roomNumber==='117'),roomWorkflow:{complete:true}};
  const turnover={...vacant,occupied:true,arrival:{status:'CHECKED_IN'},allocationReady:false,
    displayCheckOutAt:date+'T11:00:00+09:00',readinessReasonCodes:['PIN_UNCONFIGURED'],roomWorkflow:{complete:true,awaitingCheckout:true}};
  assert.deepEqual(await sharedStatus(turnover),{card:'투숙 중',quick:{tone:'unknown',label:'투숙 중',detail:'퇴실 대기'}});
  const needed={...vacant,cleaningRequired:true,roomWorkflow:{complete:true,awaitingAssignment:true}};
  assert.equal((await sharedStatus(needed)).quick.label,'청소 배정 확인');
  assert.equal((await sharedStatus(vacant)).quick.label,'입실 가능');
  for(const [room,label] of [[needed,'청소 배정 확인'],[vacant,'입실 가능'],
    [{...vacant,allocationReady:false,readinessReasonCodes:['PIN_MISMATCH']},'운영 제한'],
    [{...vacant,allocationBlocked:true},'운영 제한'],[{...vacant,allocationBlocked:undefined},'상태 확인']]){
    const result=await sharedStatus(room);
    assert.equal(result.card,label);
    assert.equal(result.quick.label,label);
  }
  assert.match(await quickRow('762').getByRole('rowheader').innerText(),/객실 운영 중지/);
  const headerTone=()=>quickRow('117').getByRole('rowheader').getAttribute('data-quick-status');
  failWorkflow=true;await page.evaluate(()=>__axesQA.quick());assert.equal(await headerTone(),'unknown');
  failWorkflow=false;await page.evaluate(()=>__axesQA.quick());
  assert.match(await quickRow('350').getByRole('rowheader').innerText(),/청소 미완료/);
  for(const width of [360,390,768,1440]){
    await page.setViewportSize({width,height:900});
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
    const help=page.getByRole('button',{name:'간편 예약 사용 안내'});
    await help.click();
    assert(await page.getByRole('tooltip').filter({hasText:'빈 날짜'}).isVisible());
    await page.keyboard.press('Escape');
    assert.equal(await help.getAttribute('aria-expanded'),'false');
    const colors=await page.locator('.quick-room-info[data-quick-status]').evaluateAll(nodes=>nodes.map(n=>getComputedStyle(n).backgroundColor));
    assert.equal(new Set(colors).size,3);
    if(width===390||width===1440){
      await quickRow('117').evaluate((row,date)=>{
        const cell=row.querySelector(`[data-date="${date}"]`),header=row.querySelector('[role="rowheader"]');
        row.closest('#quick-grid-scroller').scrollBy({left:cell.getBoundingClientRect().left-header.getBoundingClientRect().right,behavior:'instant'});
      },date);
      await page.locator('.quick-grid-shell').screenshot({path:`${output}/quick-room-status-${width}.png`});
    }
  }
  await quickRow('211').getByRole('button',{name:/객실 상세 열기/}).focus();
  await page.keyboard.press('ArrowDown');
  assert.equal(await page.evaluate(()=>document.activeElement.dataset.id),'room-350');
  await action('quick-reservation-enter-fullscreen').click();
  await page.getByRole('dialog').waitFor();await page.keyboard.press('Escape');
  assert.equal(await page.getByRole('dialog').count(),0);
  console.log('[ok] Shared room labels, restrictions, current-date cells, responsive layout and keyboard');

  const room637={...base,id:'room-637',roomNumber:'637',occupied:true,arrival:{status:'CHECKED_IN'},
    reservationPhase:'current',displayReservationId:'qa-turnover',displayCheckInAt:'2026-10-30T16:00:00+09:00',
    displayCheckOutAt:date+'T11:00:00+09:00',allocationReady:false,displayStatusOverride:'READY'};
  checkoutReservation={id:'qa-turnover',roomId:room637.id,status:'active',version:3,guestCount:2,checkInAt:room637.displayCheckInAt,
    checkOutAt:room637.displayCheckOutAt,actualCheckInAt:room637.displayCheckInAt,actualCheckoutAt:null};
  serverRooms=[room637];cards=[];unassigned=[target('637','unassigned')];
  const statusTitle=()=>card('637').locator('.concept-status-copy > strong').innerText();
  const bookingStatus=()=>quickRow('637').getByRole('rowheader').locator('.quick-allocation-label').innerText();
  await page.evaluate(rooms=>__axesQA.setup(rooms),serverRooms);
  await page.evaluate(()=>__axesQA.refresh());
  assert.equal(await statusTitle(),'투숙 중');
  assert.match(await card('637').innerText(),/퇴실 대기/);
  await card('637').screenshot({path:`${output}/room-status-checkout-before.png`});
  await page.evaluate(()=>__axesQA.quick());
  assert.match(await bookingStatus(),/투숙 중 · 퇴실 대기/);
  await quickRow('637').getByRole('rowheader').screenshot({path:`${output}/reservation-status-checkout-before.png`});
  await page.evaluate(rooms=>__axesQA.setup(rooms),serverRooms);
  const dialog=page.getByRole('dialog');
  const openReservationStatus=()=>card('637').locator('[data-action="open-live-room-reservation-status"]').click();
  await openReservationStatus();
  await dialog.getByRole('button',{name:/현재 투숙 일정 예약 상세/}).click();
  await dialog.locator('[data-action="live-reservation-checkout-review"]').click();
  await page.getByRole('dialog').getByRole('button',{name:'수동 체크아웃',exact:true}).click();
  await page.waitForFunction(()=>document.querySelector('[data-live-room="637"] .concept-status-copy > strong')?.textContent==='청소 배정 확인');
  assert.equal(checkoutReservation.status,'checked_out');
  assert.equal(checkoutReservation.actualCheckoutAt,now);
  assert.deepEqual(unassigned.map(item=>item.cleaningTargetId),['target-637']);
  await card('637').screenshot({path:`${output}/room-status-checkout-after.png`});
  await openReservationStatus();
  await dialog.getByRole('button',{name:/체크아웃 완료 예약 상세/}).waitFor();
  await page.keyboard.press('Escape');
  await dialog.waitFor({state:'hidden'});
  await page.evaluate(()=>__axesQA.quick());
  assert.equal(await bookingStatus(),'청소 배정 확인');
  await quickRow('637').getByRole('rowheader').screenshot({path:`${output}/reservation-status-checkout-after.png`});
  cards=[{...unassigned[0],targetStatus:'approved',attemptStatus:'approved',revision:2}];unassigned=[];
  Object.assign(room637,{cleaningRequired:false,allocationReady:true,readinessReasonCodes:[],stateVersion:3});
  await page.evaluate(rooms=>__axesQA.setup(rooms),serverRooms);
  await page.evaluate(()=>__axesQA.refresh());
  assert.equal(await statusTitle(),'입실 가능');
  await page.evaluate(()=>__axesQA.quick());
  assert.equal(await bookingStatus(),'입실 가능');
  assert.equal(checkoutWrites,1);
  console.log('[ok] Actual checkout command and revalidation use the same synthetic reservation and planned cleaning ID');
  assert.deepEqual(errors,[]);assert.deepEqual(unexpected,[]);console.log('[ok] console warnings/errors, page exceptions, unexpected requests: 0');
 }
}catch(e){console.error({body:(await page.locator('#main-content').innerText()).slice(0,2200),errors,unexpected});await page.screenshot({path:output+'/rms-axes-failure.png'});throw e;}finally{await browser.close();}
