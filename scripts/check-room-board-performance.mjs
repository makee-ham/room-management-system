#!/usr/bin/env node
// Only synthetic sessions and intercepted data. Optional before/after HTML paths are local.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');
const source=await readFile('WIREFRAME/index.html','utf8');
const after=process.env.RMS_TEST_HTML?await readFile(process.env.RMS_TEST_HTML,'utf8'):source;
const before=process.env.RMS_BEFORE_HTML?await readFile(process.env.RMS_BEFORE_HTML,'utf8'):null;
const day='2026-12-20',now=day+'T12:00:00+09:00',next='2026-12-21',past='2026-12-19';
const origin='http://127.0.0.1:4189',ref='aodikrxcczbogjpsjwjt',project='https://'+ref+'.supabase.co';
const user={role:'admin',displayName:'합성 관리자',profileId:'11000000-0000-4000-8000-000000000001',mustChangePassword:false};
const session={user,accessToken:'fixture',refreshToken:'fixture',expiresAt:Date.parse(now)+48*3600000,remember:true};
const config={mode:'live',apiBaseUrl:project+'/functions/v1/api',supabaseUrl:project,supabasePublishableKey:'sb_publishable_local_test_fixture_1234567890',sessionPersistence:'local',
  featureFlags:{optionalCleaningWorkflow:true,assignmentPlanningDate:true,roomPinExport:true,roomPinTransfer:false}};
const rooms=Array.from({length:121},(_,i)=>({
  id:'13000000-0000-4000-8000-'+String(100+i).padStart(12,'0'),roomNumber:String(300+i),roomTypeCode:'standard',roomTypeName:'스탠다드',displayBaseOccupancy:2,
  primaryDisplayStatus:'READY',elevatorZone:'A',dataStatus:'verified',stateVersion:1,occupied:false,reservationPhase:'none',evaluatedAt:now,serverTime:now,
  allocationBlocked:false,allocationReady:true,blockingReasonCodes:[],readinessReasonCodes:[],pinSyncStatus:'verified',cleaningRequired:false,candleCount:0,
  detailConditionCodes:[],arrival:{status:'NONE',reasonCodes:null,checkInReady:null,actualCheckInAt:null}
}));
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const boot='      void bootApplication();';
assert(source.includes(boot));
const hook=html=>html.replace(boot,`window.boardQA={
    setBadge(unreadCount){Object.assign(state.remote.notificationBadge,{status:'ready',unreadCount});syncLiveNotificationBadge();},
  calendar:async()=>{state.quickReservationAnchorDate='2026-12-31';return [quickWindowBounds(),(await loadLiveReservationCalendar({quiet:true,force:true})).length]},today:()=>loadLiveViewData('rooms',{force:true}),pair:()=>Promise.all([refreshLiveRoomState(),refreshLiveRoomState()]),
  recovery:before=>{
    const open=()=>openReadyRecovery(null,null,document.querySelector('[data-action="recovery-list"]'));
    if(before)open();
    const pending=refreshLiveRoomState({quiet:true});
    if(!before)open();
    return pending;
  },
  date:selectLiveOperationalDate,signal:queueLiveRoomChange,day:noticeLiveOperationalDay,
  change:role=>{LIVE_RUNTIME.authGeneration++;state.remote.auth.user={...state.remote.auth.user,role,profileId:crypto.randomUUID()};},
  write:()=>apiRequest('/v1/rooms/fixture/candles',{method:'POST',body:{count:1},idempotencyKey:crypto.randomUUID()}),
  progress:()=>navigateLiveCleaning('progress'),
  snapshot:()=>{const r=state.remote.rooms,p=state.remote.roomProjection;return [r.status,p.status,r.items.length,p.items.length,r.items[0]?.stateVersion,p.items[0]?.stateVersion,p.date,p.partial];}
};`+boot);
const browser=await chromium.launch({headless:true,executablePath:process.env.RMS_QA_BROWSER_EXECUTABLE});
async function fixture(html,{timed=false,arrivals=false}={}){
  const ctx=await browser.newContext({serviceWorkers:'block',locale:'ko-KR',timezoneId:'America/New_York',viewport:{width:390,height:844}});
  const page=await ctx.newPage(),errors=[],reads=[],control={version:1,mode:'ok',incidentError:false};
  page.setDefaultTimeout(6500);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(['error','warning'].includes(m.type())&&!/Service Worker registration blocked|Failed to load resource.*503/.test(m.text()))errors.push(m.text());});
  await page.clock.setFixedTime(new Date(now));
  await page.addInitScript(({ref,session})=>{
    window.WebSocket=undefined;
    localStorage.setItem('castleTheArtLiveSessionV1:'+ref,JSON.stringify(session));
    // Never log request URLs, credentials or business data. Only an allowlist of numeric durations.
    window.serverDurations={};
    const raw=window.fetch;
    window.fetch=async(...args)=>{
      const r=await raw(...args),timing=r.headers.get('Server-Timing');
      if(timing)for(const entry of timing.split(',')){
        const m=/^\s*((?:rooms|assignment_impact)_(?:auth|rpc|convert)|api_total)\s*;\s*dur=([\d.]+)/.exec(entry);
        if(m&&Number.isFinite(+m[2]))(window.serverDurations[m[1]]??=[]).push(+m[2]);
      }
      return r;
    };
    const times=window.boardTimes={},started=performance.now();
    new MutationObserver(()=>{
      const row=document.querySelector('[data-live-room="300"]');
      if(!row)return;
      times.first??=Math.round(performance.now()-started);
      if(row.dataset.allocationReady==='true')times.ready??=Math.round(performance.now()-started);
      if(times.ready&&row.textContent.includes('일정 없음'))times.complete??=Math.round(performance.now()-started);
    }).observe(document,{childList:true,subtree:true});
  },{ref,session});
  await page.route('**/*',async route=>{
    const req=route.request(),url=new URL(req.url());
    if(url.origin===origin){
      if(url.pathname==='/index.html')return route.fulfill({contentType:'text/html',body:html});
      if(url.pathname==='/runtime-config.json')return route.fulfill({json:config});
      return route.fulfill({status:204});
    }
    assert.equal(url.origin,project);
    const path=url.pathname.replace('/functions/v1/api/v1/',''),date=url.searchParams.get('serviceDate')||day;
    const reply=json=>route.fulfill({json}),fail=()=>route.fulfill({status:503,json:{error:{code:'TEST_UNAVAILABLE'}}});
    if(path==='rooms/fixture/candles'){assert.equal(req.method(),'POST');assert(req.headers()['idempotency-key']);return reply({});}
    assert.equal(req.method(),'GET');
    if(path==='room-pin-sheet-sync/status')return reply({sync:{version:1,pending:0,failed:0,lastSuccessAt:now}});
    if(path==='reservations'&&url.searchParams.has('from')){const from=url.searchParams.get('from'),to=url.searchParams.get('to');assert((Date.parse(to)-Date.parse(from))<=31*86400000);
      if(arrivals&&!from.startsWith(day)){control.chunks??=[];control.chunks.push([from,to]);}
    }
    if(/^rooms\/[0-9a-f-]+$/.test(path))return reply({room:rooms.find(r=>r.id===path.split('/')[1])});
    if(/^rooms\/[^/]+\/(events|reports|operation-blocks)$/.test(path))return reply({roomId:path.split('/')[1],items:[],nextCursor:null,roomStateVersion:1});
    if(path.endsWith('/issues'))return reply({roomId:rooms[0].id,items:[{description:'창문 열어 두었습니다. 입실 전 확인 부탁드립니다.'}],nextCursor:null});if(path==='rooms'){
      const {mode,version,hold}=control;
      reads.push(date);
      if(hold)await hold;
      if(timed)await wait(70);
      if(mode==='error')return fail();
      if(mode==='bad')return reply({});
      return reply({rooms:mode==='empty'?[]:rooms.map(r=>({...r,stateVersion:version,serviceDate:date,projectionMode:date===control.today?'LIVE':date<control.today?'PAST':'FUTURE',detailConditionCodes:mode==='partial'?null:arrivals&&r.id===rooms[0].id?['ROOM_ISSUE_PRESENT']:[]}))});
    }
    if(path==='rooms/recovery-candidates')return reply({candidates:[],evaluatedAt:now});
    if(path==='assignments/commit-impact'){
      control.impactReads=(control.impactReads||0)+1;
      if(control.impact)await control.impact;
      if(timed)await wait(450);
      return reply({impact:{serviceDate:date,committableDrafts:[],blockedDrafts:[],remainingUnassignedTargets:[]}});
    }
    if(path==='reservations'&&timed)await wait(800);
    if(path==='inspections'){
      control.inspected=Date.now();
      await wait(1500);
      control.inspectionsDone=true;
    }
    if(path==='checkout-incidents'){
      control.incidentAt=Date.now();control.incidents=(control.incidents||0)+1;
      return control.incidentError?fail():reply({items:[{incidentId:'fixture',roomNumber:'300',status:'open',reportedAt:now}],nextCursor:null});
    }
    if(path.endsWith('/fixed-memo'))return reply({fixedMemo:{roomId:path.split('/')[1],memo:null,version:0,updatedAt:null}});
    const payload={'auth/me':{user},'room-types':{items:[]},'notifications/unread-count':{unreadCount:0},notifications:{notifications:[],nextCursor:null},
      accounts:{accounts:[],nextCursor:null},reservations:{reservations:arrivals?bookings:[],nextCursor:null,serverTime:now},assignments:{assignments:[]},inspections:{submissions:[],nextCursor:null},
      payroll:{payroll:[],nextCursor:null},'assignment-change-requests':{requests:[],nextCursor:null}}[path];
    if(!payload)errors.push('unexpected read '+path);
    return reply(payload||{});
  });
  control.today=day;
  return {page,control,reads,start:async()=>{
    await page.goto(origin+'/index.html?view=rooms');
    if(!arrivals)await page.locator('[data-room-section="all"]').click();
  },close:async()=>{await ctx.close();assert.deepEqual(errors,[]);}};
}
const bookings=[0,1,2,3,4].map(i=>({id:'booking-'+i,version:1,roomId:rooms[i].id,guestCount:i===0?4:2,reservationType:'stay',status:i===3?'cancelled':'active',actualCheckInAt:i===1?now:null,checkInAt:(i===4?next:day)+'T'+(i===0?'15':'16')+':00:00+09:00',checkOutAt:next+'T'+(i===0?'12':'11')+':00:00+09:00'}));
async function verifyRoomBadges(){
  // Long current stay and a second arrival with guest and time adjustments.
  const saved=rooms.slice(0,2);
  rooms[0]={...saved[0],occupied:true,arrival:{status:'CHECKED_IN',actualCheckInAt:'2026-11-28T17:00:00+09:00',reasonCodes:[],checkInReady:false},primaryDisplayStatus:'OCCUPIED',reservationPhase:'current',allocationReady:false,
    displayReservationId:'long-stay',displayCheckInAt:'2026-11-28T17:00:00+09:00',displayCheckOutAt:'2027-02-17T11:00:00+09:00',displayGuestCount:2};
  rooms[1]={...saved[1],displayReservationId:'arrival',displayCheckInAt:day+'T15:00:00+09:00',displayCheckOutAt:next+'T12:00:00+09:00',displayGuestCount:4};
  const f=await fixture(hook(source)),p=f.page;
  try{
    await f.start();
    const first=p.locator('[data-live-room="300"]');
    await first.getByText('81박 23일차',{exact:true}).waitFor({timeout:4500});
    for(const width of [360,390,768,1440]){
      await p.setViewportSize({width,height:880});
      const badges=await p.locator('.room-reservation-highlights .schedule-priority-badge').evaluateAll(nodes=>nodes.map(node=>{
        const style=getComputedStyle(node),icon=node.querySelector('svg');
        const luminance=color=>color.match(/\d+/g).slice(0,3).reduce((v,c,i)=>{
          const x=Number(c)/255;
          return v+[0.2126,0.7152,0.0722][i]*(x<=0.04045?x/12.92:((x+0.055)/1.055)**2.4);
        },0);
        const a=luminance(style.color),b=luminance(style.backgroundColor);
        return {type:node.classList[1],ratio:(Math.max(a,b)+0.05)/(Math.min(a,b)+0.05),display:style.display,
          color:style.color,stroke:getComputedStyle(icon).stroke,fits:node.scrollWidth<=node.clientWidth+1};
      }));
      assert.deepEqual(badges.map(b=>b.type).sort(),['early','guests','late','stayover']);
      for(const badge of badges){
        assert(badge.ratio>=4.5&&badge.stroke===badge.color&&badge.fits&&badge.display.includes('flex'),JSON.stringify({width,badge}));
      }
      assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      if(width===390)await first.screenshot({path:'WIREFRAME/QA/screenshots/v33-room-badge-390.png'});
    }
  }finally{rooms.splice(0,2,...saved);await f.close();}
}
async function verifyArrivals(){
  const f=await fixture(hook(source),{arrivals:true}),p=f.page;
  p.on('pageerror',e=>console.log('error',e.message));await f.start();
  await p.locator('[data-room-section="all"][aria-pressed="true"]').waitFor();await wait(650);
  assert.equal(await p.locator('[data-live-room]').count(),121);
  assert.equal(await p.locator('[data-room-section="arrivals"]').getAttribute('aria-pressed'),'false');
  for(const width of [1440,390,360]){
  await p.setViewportSize({width,height:880});
  await p.locator('[data-room-section="all"]').click();await wait(300);
  const bar=p.locator('.topbar-actions');
  assert.deepEqual(await bar.locator('button:visible').evaluateAll(btns=>btns.map(b=>b.dataset.action)),['alerts','logout']);
  assert.equal(await p.locator('[data-action="alerts"]:visible').count(),1);
  assert.equal(await p.locator('#date-picker-trigger:visible').count(),1);
  const search=await p.locator('#live-room-search').boundingBox(),download=await p.locator('.room-export-trigger').boundingBox();
  assert(download.x>=search.x+search.width && Math.abs(download.y-search.y)<4);
  assert(download.y>=(await bar.boundingBox()).y+(await bar.boundingBox()).height);
  if([390,1440].includes(width))await p.screenshot({path:'WIREFRAME/QA/screenshots/v30-rooms-'+width+'.png'});
  await p.locator('.room-list-identity').first().click();
  const dialog=p.locator('.catalog-dialog');await dialog.waitFor();
  for(const title of ['전체 상세','객실 정보','예약 정보','객실 상태','고정 메모','특이사항'])assert((await dialog.innerText()).includes(title),title);
  assert(await dialog.evaluate(el=>el.scrollWidth<=el.clientWidth));
  await dialog.locator('header [data-action="back"]').first().click();
  await p.locator('[data-room-section="all"][aria-pressed="true"]').waitFor();
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await p.locator('[data-room-section="arrivals"]').click();await wait(220);
  const rows=p.locator('article.arrival-row');
  assert.match(await rows.first().innerText(),/창문 열어/);
  assert.equal(await rows.count(),3);assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await p.locator('[data-arrival-filter="beforeArrival"]').check();assert.equal(await rows.count(),2);
  await p.locator('[data-arrival-filter="specialOnly"]').check();assert.equal(await rows.count(),1);
  if(width===390){
      await p.evaluate(()=>boardQA.setBadge(4));
      assert.equal(await p.locator('.topbar [data-action="alerts"] .count-dot').innerText(),'4');
      await p.evaluate(()=>boardQA.setBadge(0));
      assert.equal(await p.locator('.topbar [data-action="alerts"] .count-dot').count(),0);
      await p.locator('[data-action="live-room-export"]').click();
      assert.equal(await p.locator('.bottom-nav [data-action="alerts"]').count(),0);
      await p.locator('.topbar [data-action="alerts"]').waitFor();
      const panel=p.locator('[data-live-room-export]');
      await panel.locator('[data-action="live-pin-transfer-export"]').waitFor();
      assert(await panel.locator('#export-arrivals').isChecked());
      await panel.locator('[name="room-export-set"]').first().check();
      assert(await panel.locator('#export-filtered').isDisabled());
      await panel.locator('#export-arrivals').check();
      await p.locator('#export-filtered').check();
      assert.equal(await panel.locator('[data-ex-count]').innerText(),'1건 · 1실');
      await panel.locator('[data-action="live-room-export-refresh"]').click();
      await panel.locator('[data-action="live-pin-sheet-review"]:enabled').first().waitFor();
      assert.equal(await panel.locator('[data-action="live-pin-transfer-open"]').count(),0);
      assert(await panel.evaluate(node=>node.scrollWidth<=node.clientWidth));
      await p.screenshot({path:'WIREFRAME/QA/screenshots/v28-export-390.png'});
      const download=p.waitForEvent('download',{timeout:5000});
      await p.locator('[data-action="live-export-csv"]').click();
      const csv=await readFile(await (await download).path(),'utf8');
      assert(csv.includes('300')&&csv.includes('2인 추가')&&!csv.includes('301')&&!csv.includes('창문'));
      console.log('ok filtered csv');
    }
    await p.locator('[data-arrival-filter="specialOnly"]').uncheck();await p.locator('[data-arrival-filter="beforeArrival"]').uncheck();
  }
  await p.locator('[data-room-section="all"]').click();await p.locator('[data-card-edit]').first().click();await p.locator('#room-fixed-memo-input').waitFor();
  const [bounds,n]=await p.evaluate(()=>boardQA.calendar());assert.equal(bounds.end,'2027-02-20','future anchor stays capped at two months from the frozen KST date');assert.equal(n,5);assert.equal(f.control.chunks.length,3);for(let i=1;i<3;i++)assert.equal(f.control.chunks[i][0],f.control.chunks[i-1][1]);console.log('ok 3 windows, deduplicated, today-based cap');
  await f.close();console.log('ok')
}
async function measure(html,expected){
  const rows=[];
  for(let run=0;run<3;run++){
    const f=await fixture(html,{timed:true});
    for(const pass of ['cold','return']){
      f.reads.length=0;
      await f.start();
      await f.page.waitForFunction(()=>!!window.boardTimes.complete);
      await wait(150);
      assert.equal(f.reads.length,expected);
      assert.equal(await f.page.locator('[data-live-room]').count(),121);
      rows.push({pass,requests:f.reads.length,...await f.page.evaluate(()=>({...window.boardTimes,server:window.serverDurations}))});
    }
    await f.close();
  }
  console.log('room board ms',JSON.stringify(rows));
}
async function concurrentReads({page:p,control:c,reads},baseline=false){
  const snap=()=>p.evaluate(()=>boardQA.snapshot());
  reads.length=0;
  c.impactReads=0;
  await p.evaluate(()=>boardQA.pair());assert.deepEqual(reads,[day]);
  const impactReads=c.impactReads,combined=[];
  if(!baseline)assert.equal(impactReads,1,'concurrent refresh should share the in-flight impact read');
  // Either entry point may reach the network first. A later refresh must read afresh.
  for(const recoveryFirst of [true,false]){
    reads.length=0;
    await p.evaluate(value=>boardQA.recovery(value),recoveryFirst);
    await p.locator('[data-recovery-room-selector]').waitFor();
    combined.push(reads.length);
    if(!baseline)assert.deepEqual(reads,[day]);
    assert.deepEqual((await snap()).slice(0,4),['ready','ready',121,121]);
    await p.keyboard.press('Escape');
    await p.getByRole('dialog').waitFor({state:'hidden'});
  }
  console.log(baseline?'dev':'candidate',{impactReads,combined});
}
try{
  if(before&&process.env.RMS_BEFORE_ROOM_READS==='1'){
    const previous=await fixture(hook(before));
    await previous.start();
    await previous.page.waitForFunction(()=>!!window.boardTimes.complete);
    await concurrentReads(previous,true);
    await previous.close();
  }
  const f=await fixture(hook(source)),{page:p,control:c,reads}=f;
  const snap=()=>p.evaluate(()=>boardQA.snapshot());
  let release;
  c.impact=new Promise(r=>release=r);
  await f.start();
  const first=p.locator('[data-live-room="300"]');
  await first.waitFor();
  assert.match(await first.innerText(),/청소 확인 중/);
  assert.equal(await first.getAttribute('data-allocation-ready'),'false');
  assert.deepEqual(reads,[day]);
  const focus=()=>p.evaluate(()=>[document.activeElement.id,document.activeElement.value,document.activeElement.selectionStart,document.activeElement.selectionEnd,scrollY]);
  await p.locator('#live-room-search').fill('스탠다드');
  await p.evaluate(()=>{document.activeElement.setSelectionRange(1,3);scrollTo(0,280);});
  await p.waitForFunction(()=>scrollY===280);
  const selection=await focus();
  release();c.impact=null;
  await p.locator('[data-live-room="300"][data-allocation-ready="true"]').waitFor();
  await wait(120);assert.deepEqual(await focus(),selection);
  await concurrentReads(f);
  for(const mode of ['empty','error','bad','partial','ok']){
    c.mode=mode;await p.evaluate(()=>boardQA.today());
    assert.deepEqual((await snap()).slice(0,4),({empty:['ready','ready',0,0],error:['error','error',0,0],bad:['error','error',0,0],partial:['ready','error',121,0],ok:['ready','ready',121,121]})[mode]);
  }
  async function delayed(){
    let unblock;
    c.hold=new Promise(r=>unblock=r);reads.length=0;
    await p.evaluate(()=>{window.deferredBoard=boardQA.today();});
    for(let i=0;i<60&&!reads.length;i++)await wait(10);
    assert.equal(reads.length,1);
    c.hold=null;c.version++;
    return async()=>{unblock();await p.evaluate(()=>window.deferredBoard);};
  }
  for(const action of ['date','account','write','push','midnight']){
    const done=await delayed();
    if(action==='date'){
      for(const d of [past,next,day])await p.evaluate(d=>boardQA.date(d),d);
      assert.deepEqual([...reads].sort(),[past,day,day,day,day,next]);
    }else if(action==='push'){
      await p.evaluate(()=>{boardQA.signal();boardQA.signal();});
      await p.waitForFunction(version=>boardQA.snapshot()[5]===version,c.version);
    }else{
      if(action==='account')await p.evaluate(async()=>{boardQA.change('maid');await boardQA.pair();boardQA.change('admin');});
      if(action==='write')await p.evaluate(()=>boardQA.write());
      if(action==='midnight'){
        c.today=next;
        await p.clock.setFixedTime(new Date(next+'T00:00:01+09:00'));
        await p.evaluate(d=>{boardQA.day();return boardQA.date(d);},next);
      }else await p.evaluate(()=>boardQA.today());
    }
    if(action!=='date')assert.deepEqual(reads,[day,c.today],action);
    await done();
    assert.deepEqual((await snap()).slice(4),[c.version,c.version,c.today,false],action);
  }
  c.incidentError=true;
  await p.evaluate(()=>boardQA.progress());
  const incident=p.locator('[data-checkout-incidents]');
  await incident.locator('[data-action="cleaning-incident-retry"]').waitFor();
  assert.doesNotMatch(await incident.innerText(),/확인할 신고가 없습니다/);
  assert(c.inspected&&Math.abs(c.incidentAt-c.inspected)<700&&!c.inspectionsDone);
  c.incidentError=false;
  await incident.getByText('다시 조회').click();
  await incident.getByText('300호').waitFor();
  assert.equal(c.incidents,2);assert(!c.inspectionsDone);
  await wait(1600);await incident.getByText('300호').waitFor();
  assert(c.inspectionsDone);await f.close();
  console.log('[ok] first read, pending, selection, scroll, concurrent refresh, empty, errors, date reversal, account, role, write, realtime, KST midnight, independent incidents and retry');
  if(before)await measure(before,Number(process.env.RMS_BEFORE_ROOM_READS||2));
  await measure(after,1);
  await verifyArrivals();
  await verifyRoomBadges();
}finally{await browser.close();}
