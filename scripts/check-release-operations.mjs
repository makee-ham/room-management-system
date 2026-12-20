#!/usr/bin/env node
// Exercise the shipped HTML without a source hook. No network access or real accounts.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');
const html=await readFile(process.env.RMS_TEST_HTML||'_site/index.html','utf8');
const ref='aodikrxcczbogjpsjwjt',origin='http://127.0.0.1:4196',project='https://'+ref+'.supabase.co';
const config={mode:'live',apiBaseUrl:project+'/functions/v1/api',supabaseUrl:project,supabasePublishableKey:'sb_publishable_synthetic_fixture_only_1234567',
  sessionPersistence:'local',featureFlags:{optionalCleaningWorkflow:true,assignmentPlanningDate:true,roomFixedMemoBatch:true}};
const id=n=>'67000000-0000-4000-8000-'+String(n).padStart(12,'0'),day='2026-12-20',time=h=>day+'T'+h+':00+09:00',now=time('13:10');
const user={role:'admin',profileId:id(1),displayName:'합성 관리자',mustChangePassword:false};
const session={user,accessToken:'local-fixture',refreshToken:'local-fixture',expiresAt:Date.parse(now)+3600000,remember:true};
const base={serviceDate:day,projectionMode:'LIVE',stateVersion:9,roomTypeCode:'standard',roomTypeName:'스탠다드',elevatorZone:'A',occupied:false,
  dataStatus:'verified',reservationPhase:'none',detailConditionCodes:[],arrival:{status:'NONE',actualCheckInAt:null},evaluatedAt:now,serverTime:now,
  candleCount:0,cleaningRequired:false,blockingReasonCodes:[],allocationReady:true,allocationBlocked:false,readinessReasonCodes:[],pinSyncStatus:'verified'};
const rooms=Array.from({length:121},(_,i)=>({...base,id:id(100+i),roomNumber:String(300+i)}));
const reservations=['09:00','13:30'].map((hour,i)=>({id:id(10+i),roomId:rooms[0].id,reservationType:'day_use',guestCount:2,version:5,status:'active',
  checkInAt:time(hour),checkOutAt:time(i?'14:00':'12:00'),actualCheckInAt:null,actualCheckoutAt:null,createdAt:now,updatedAt:now}));
const browser=await chromium.launch({headless:true,executablePath:process.env.RMS_QA_BROWSER_EXECUTABLE});
const ctx=await browser.newContext({serviceWorkers:'block',viewport:{width:390,height:844},locale:'ko-KR'});
const page=await ctx.newPage(),errors=[],batches=[],writes=[],singles=new Set();
let listReads=0,detailReads=0,conflict='',missing=false;
page.setDefaultTimeout(5500);
page.on('pageerror',e=>errors.push(e.message));
page.on('console',m=>{if(['error','warning'].includes(m.type())&&!/Service Worker registration blocked|Failed to load resource.*409/.test(m.text()))errors.push(m.text());});
await page.clock.setFixedTime(new Date(now));
await page.addInitScript(({ref,session})=>{window.WebSocket=undefined;localStorage.setItem('castleTheArtLiveSessionV1:'+ref,JSON.stringify(session));},{ref,session});
const memo=roomId=>roomId===rooms.at(-1).id?{roomId,memo:'합성 검색어',version:2,updatedAt:now}:{roomId,memo:null,version:0,updatedAt:null};
const resolution=new Map();
for(const [i,kind] of ['FIRST_USE_READY','initial','field','blocked'].entries()){
  const room=rooms[i+1],initial=kind==='initial',first=kind==='FIRST_USE_READY';
  room.initialReadinessStatus=initial?'NEEDS_CONFIRMATION':first?kind:'NOT_APPLICABLE';
  if(!first)Object.assign(room,{pinSyncStatus:'unconfigured',allocationReady:false,readinessReasonCodes:['CLEANING_REQUIRED','PIN_UNCONFIGURED'],candleCount:kind==='blocked'?1:0});
  resolution.set(room.id,{roomId:room.id,roomStateVersion:room.stateVersion,evaluatedAt:now,initialReadinessStatus:room.initialReadinessStatus,
    fieldReadinessStatus:initial||first?'NOT_APPLICABLE':'NEEDS_CONFIRMATION',readinessReasonCodes:room.readinessReasonCodes,activeCleaningTargetIds:[],
    allowedActions:first?[]:[initial?'CONFIRM_INITIAL_READINESS':'CONFIRM_FIELD_READINESS']});
}
await page.route('**/*',async route=>{
  const req=route.request(),url=new URL(req.url()),send=(json,status=200)=>route.fulfill({json,status});
  if(url.origin===origin){
    if(url.pathname==='/index.html')return route.fulfill({contentType:'text/html',body:html});
    if(url.pathname==='/runtime-config.json')return send(config);
    return route.fulfill({status:204});
  }
  assert.equal(url.origin,project);
  const path=url.pathname.replace('/functions/v1/api/v1/',''),[group,key,kind]=path.split('/');
  const room=rooms.find(r=>r.id===key),res=reservations.find(r=>r.id===key);
  if(req.method()==='POST'){
    const body=req.postDataJSON(),token=req.headers()['idempotency-key'];
    if(path==='rooms/fixed-memos/batch'){
      assert(!token&&!url.search);assert(body.roomIds.length<=50);batches.push(body.roomIds);
      return send({items:body.roomIds.map(memo)});
    }
    if(path!=='reservations/bookability/preview')assert(token);
    if(room&&['initial-readiness','readiness'].includes(kind)&&path.endsWith('/confirm')){
      assert.deepEqual(body,{confirmed:true,expectedRoomVersion:9});
      writes.push(kind);
      const record=resolution.get(room.id);
      record[kind==='readiness'?'fieldReadinessStatus':'initialReadinessStatus']='CONFIRMED';
      record.roomStateVersion=++room.stateVersion;room.initialReadinessStatus=record.initialReadinessStatus;
      record.allowedActions=['RESOLVE_ROOM_BLOCKS'];room.readinessReasonCodes=record.readinessReasonCodes=['PIN_UNCONFIGURED'];
      return send({confirmation:{roomId:room.id,roomStateVersion:10,confirmedAt:now}});
    }
    if(res&&kind==='cancel'){
      assert.equal(body.expectedVersion,5);writes.push('cancel');
      if(conflict){
        if(conflict==='RESERVATION_CANCELLATION_NOT_ALLOWED')res.actualCheckInAt=time('09:10');
        return send({error:{code:conflict}},409);
      }
      Object.assign(res,{version:6,status:'cancelled',cancelledAt:now});return send({reservation:res});
    }
    if(path==='reservations/bookability/preview')return send({preview:{...body,candidates:[{roomId:rooms[0].id,roomStateVersion:9,intervalBookable:true,checkInReady:true,reasonCodes:[]}]}});
    assert.fail('Unexpected operation');
  }
  assert.equal(req.method(),'GET');
  if(path==='rooms'){assert.equal(url.searchParams.get('serviceDate'),day);listReads++;return send({rooms});}
  if(room){
    if(!kind)return send({room});
    if(kind==='readiness-resolution')return send({resolution:resolution.get(key)});
    if(kind==='fixed-memo'){singles.add(key);return send({fixedMemo:memo(key)});}
    if(kind==='pin-sync')return send({pinSync:{status:room.pinSyncStatus,version:1}});
    if(kind==='candle-events')return send({events:[]});
    if(['issues','operation-blocks','reports','events'].includes(kind))return send({roomId:key,roomStateVersion:room.stateVersion,items:[],nextCursor:null});
  }
  if(path==='reservations')return send({reservations:reservations.filter(r=>!url.searchParams.has('roomId')||r.roomId===url.searchParams.get('roomId')),nextCursor:null,serverTime:now});
  if(res){detailReads++;const item={...res};if(missing){delete item.actualCheckInAt;missing=false;}return send({reservation:item});}
  const fixtures={'auth/me':{user},'room-types':{items:[{id:id(5),code:'standard',displayName:'스탠다드',baseOccupancy:2,maxOccupancy:4,active:true,version:1}]},
    'assignments/commit-impact':{impact:{serviceDate:day,committableDrafts:[],blockedDrafts:[],remainingUnassignedTargets:[]}},
    'notifications/unread-count':{unreadCount:0},notifications:{notifications:[],nextCursor:null},assignments:{assignments:[]},inspections:{submissions:[],nextCursor:null},'assignment-change-requests':{requests:[],nextCursor:null}};
  if(!fixtures[path])errors.push('unexpected read '+group);
  return send(fixtures[path]||{});
});
const visit=async(view='rooms')=>{await page.goto(origin+'/index.html?view='+view);};
const card=n=>page.locator('[data-live-room="'+n+'"]'),action=name=>page.locator('[data-action="'+name+'"]:visible').first();
async function openDetail(n){await visit();await card(n).locator('[data-action="open-live-room-detail"]').click();await page.locator('.room-detail-page').waitFor();}
async function openBooking(){
  await visit();await card(300).locator('[data-action="open-live-room-reservation-status"]').click();
  await page.locator('[data-action="open-live-reservation-detail"][data-id="'+reservations[0].id+'"]').click();
  await page.locator('.modal').getByText(/예약 체크인 일시|체크인 일시|실제 퇴실|종료된 예약/).first().waitFor();
}
try{
  await visit();await card(300).waitFor();await page.waitForLoadState('networkidle');assert.equal(listReads,1);
  const search=page.locator('#live-room-search');
  await search.fill('합성검색어');await card(420).waitFor();assert.equal(await page.locator('[data-live-room]').count(),1);
  assert.equal(batches.length,3);assert.equal(new Set([...singles,...batches.flat()]).size,121);
  assert.equal(singles.size+batches.flat().length,121);
  await search.fill('');await search.fill('합성검색어');await card(420).waitFor();await page.waitForTimeout(400);assert.equal(batches.length,3);
  console.log('[ok] shipped bundle, one board read, nearby reads',singles.size,'batch sizes',batches.map(b=>b.length),'repeat 0');
  await visit('quickReservation');await action('live-quick-rounds').click();
  assert.equal(await page.locator('[data-live-room-reservation-status] .reservation-list-row').count(),2);
  await page.keyboard.press('Escape');
  for(const [n,check] of [[301,'미사용 객실'],[304,'현장 준비 확인 필요']]){
    await openDetail(n);await page.locator('room-readiness').getByText(new RegExp(check)).first().waitFor();
    assert.equal(await page.locator('room-readiness button').count(),0);
  }
  for(const [n,prefix,check] of [[302,'initial','입실 준비 확인 완료'],[303,'field','현장 준비 확인 완료']]){
    await openDetail(n);await action('live-'+prefix+'-readiness-review').click();await action('live-connection-confirm').click();
    await page.locator('room-readiness').getByText(new RegExp(check)).first().waitFor();
    assert.match(await page.locator('.room-stay-overview').innerText(),/PIN 미설정/);
    assert.equal(await page.locator('room-readiness button').count(),0);
  }
  assert.deepEqual(writes,['initial-readiness','readiness']);
  console.log('[ok] two day-use rounds, first use, initial and field confirms, candle blocks, residual PIN block');
  for(const code of ['STALE_VERSION','CLEANING_WORKFLOW_CANCEL_CONFLICT','RESERVATION_CANCELLATION_NOT_ALLOWED','']){
    conflict=code;missing=true;detailReads=0;reservations[0].actualCheckInAt=null;
    await openBooking();await action('live-reservation-cancel-review').click();assert(detailReads>=2);
    const previous=listReads;
    await action('confirm-live-reservation-cancel').click();
    await page.waitForLoadState('networkidle');assert.equal(listReads,previous+1);
    if(code==='RESERVATION_CANCELLATION_NOT_ALLOWED'){
      await openBooking();assert.equal(await action('live-reservation-cancel-review').count(),0);
      Object.assign(reservations[0],{status:'checked_out',actualCheckoutAt:time('12:05')});
      await openBooking();assert.equal(await action('live-reservation-cancel-review').count(),0);
      Object.assign(reservations[0],{status:'active',actualCheckoutAt:null});
    }
  }
  assert.equal(reservations[0].status,'cancelled');assert.equal(reservations[1].status,'active');
  assert.equal(writes.filter(w=>w==='cancel').length,4);assert.deepEqual(errors,[]);
  console.log('[ok] missing actuals, three conflicts, checked-in/out block, unentered past-time cancellation, other round intact');
}finally{await browser.close();}
