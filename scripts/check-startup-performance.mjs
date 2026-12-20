#!/usr/bin/env node
// Test the actual minified entry point. No account, network API or real photo is used.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {execFileSync} from 'node:child_process';
import {gzipSync} from 'node:zlib';
import {optimizeLiveHtml} from './optimize-live-html.mjs';

const {chromium}=createRequire(import.meta.url)('playwright');
const origin='http://127.0.0.1:4198',ref='aodikrxcczbogjpsjwjt',project='https://'+ref+'.supabase.co';
const cfg={mode:'live',apiBaseUrl:project+'/functions/v1/api',supabaseUrl:project,
  supabasePublishableKey:'sb_publishable_local_test_fixture_1234567890',sessionPersistence:'local',
  featureFlags:{optionalCleaningWorkflow:true,assignmentPlanningDate:true}};
const source=await readFile('WIREFRAME/index.html','utf8');
const built=await optimizeLiveHtml(source);
const baseline=process.env.RMS_BASELINE_SHA;
const before=baseline&&execFileSync('git',['show',baseline+':WIREFRAME/index.html'],{encoding:'utf8',maxBuffer:4e6});
assert(!built.includes('__CASTLE_TEST__'));
assert(gzipSync(built).length<gzipSync(source).length*0.85);
const day='2026-12-20',stamp=day+'T12:00:00+09:00',id=n=>'93000000-0000-4000-8000-'+String(n).padStart(12,'0');
const user={role:'admin',displayName:'테스트 관리자',profileId:id(1),mustChangePassword:false};
const session={user,accessToken:'synthetic-admin',refreshToken:'synthetic-refresh',expiresAt:Date.parse(stamp)+3600000,remember:true};
const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const rooms=Array.from({length:120},(_,i)=>({id:id(i+100),roomNumber:String(301+i),roomTypeCode:'standard',roomTypeName:'스탠다드',
  elevatorZone:'A',dataStatus:'verified',stateVersion:1,occupied:false,reservationPhase:'none',evaluatedAt:stamp,serverTime:stamp,
  allocationBlocked:false,allocationReady:true,blockingReasonCodes:[],readinessReasonCodes:[],pinSyncStatus:'verified',cleaningRequired:false,candleCount:0}));
const reservations=rooms.flatMap((room,i)=>[15,20,25].map(d=>({id:id(10000+i*30+d),roomId:room.id,status:'active',guestCount:2,
  checkInAt:'2026-12-'+d+'T16:00:00+09:00',checkOutAt:'2026-12-'+(d+2)+'T11:00:00+09:00'})));
const history=rooms.slice(0,3).map((room,i)=>({...room,roomId:room.id,attemptId:id(500+i),submissionId:id(900+i),
  serviceDate:day,fieldCompletedAt:stamp,submittedAt:stamp,inspectionStatus:'pending',cleaningKind:'checkout',performerDisplayName:i?'테스트 가':'테스트 나',photoCount:3,mediaAvailability:'available'}));
const browser=await chromium.launch({headless:true,executablePath:process.env.RMS_QA_BROWSER_EXECUTABLE});
async function fixture(html,mode=''){
  const ctx=await browser.newContext({locale:'ko-KR',serviceWorkers:'block',viewport:{width:390,height:844}});
  const page=await ctx.newPage(),errors=[],calls=[];
  page.setDefaultTimeout(7000);
  await page.clock.setFixedTime(new Date(stamp));
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.text()!=='Service Worker registration blocked by Playwright'&&['error','warning'].includes(m.type()))errors.push(m.text());});
  await page.addInitScript(({session,ref,mode})=>{
    window.WebSocket=undefined;
    localStorage.setItem('castleTheArtLiveSessionV1:'+ref,JSON.stringify(session));
    // Simulate headers received but body stalled, including during a session lookup.
    const nativeFetch=window.fetch;
    let stalled=false;
    window.fetch=(url,options)=>{
      if(!stalled&&((mode==='config'&&String(url).includes('runtime-config'))||(mode==='me'&&String(url).endsWith('/auth/me')))){
        stalled=true;
        return Promise.resolve(new Response(new ReadableStream({start(controller){
          options.signal.addEventListener('abort',()=>controller.error(new DOMException('timeout','AbortError')));
        }})));
      }
      return nativeFetch(url,options);
    };
    new MutationObserver(()=>{
      const elapsed=performance.now();
      if(!window.firstShell&&document.querySelector('.startup-panel'))window.firstShell=elapsed;
      if(!window.firstSkeleton&&document.documentElement?.hasAttribute('data-startup-wait')&&document.querySelector('.startup-skeleton'))window.firstSkeleton=elapsed;
    }).observe(document,{childList:true,subtree:true,attributes:true,attributeFilter:['data-startup-wait']});
  },{session,ref,mode});
  let unlock;
  const gate=new Promise(r=>unlock=r);
  await page.route('**/*',async route=>{
    const req=route.request(),url=new URL(req.url());
    if(url.origin===origin){
      if(url.pathname==='/index.html')return route.fulfill({contentType:'text/html',body:html});
      if(url.pathname==='/runtime-config.json'){calls.push('config');return route.fulfill({json:cfg});}
      return route.fulfill({status:204,body:''});
    }
    assert.equal(req.method(),'GET');assert.equal(url.origin,project);
    const path=url.pathname.replace('/functions/v1/api/v1/',''),date=url.searchParams.get('serviceDate');
    const reply=json=>route.fulfill({json});
    calls.push(path+url.search);
    if(path==='auth/me')return reply({user});
    if((mode==='rooms'&&path==='rooms')||(mode==='notify'&&path==='notifications'))await gate;
    if(mode==='delay'&&path==='reservations')await pause(1600);
    if(path==='rooms')return reply({rooms:date?rooms.map(r=>({...r,projectionMode:'LIVE',serviceDate:date,detailConditionCodes:['VACANT'],arrival:{status:'NONE',reasonCodes:[]}})):rooms});
    if(path==='reservations')return reply({reservations,nextCursor:null,serverTime:stamp});
    if(path==='assignments/commit-impact')return reply({impact:{serviceDate:date,committableDrafts:[],blockedDrafts:[],remainingUnassignedTargets:[]}});
    if(path==='cleaning-history'){
      const end=url.searchParams.get('date');
      return reply({items:end===day?history:[],fromDate:end===day?'2026-12-14':'2026-12-07',toDate:end,nextCursor:null});
    }
    const response={'room-types':{items:[]},'notifications/unread-count':{unreadCount:0},notifications:{notifications:[],nextCursor:null},
      assignments:{assignments:[]},inspections:{submissions:[]},payroll:{payroll:[],nextCursor:null},'assignment-change-requests':{requests:[]}};
    if(response[path])return reply(response[path]);
    if(path.endsWith('/fixed-memo'))return reply({fixedMemo:{roomId:path.split('/')[1],memo:null,version:0,updatedAt:null}});
    errors.push('Unmapped '+path);
    return reply({});
  });
  return {page,calls,unlock,async start(view='today'){
    await page.goto(origin+'/index.html?view='+view);
    assert.match(await page.title(),/CASTLE THE ART/);
    assert(await page.locator('#main-content').count()>0);
    assert.equal(await page.locator('vite-error-overlay,nextjs-portal').count(),0);
  },async close(){unlock();await ctx.close();assert.deepEqual(errors,[]);}};
}
async function widths(page){
  for(const width of [360,390,768,1440]){
    await page.setViewportSize({width,height:844});
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'overflow '+width);
  }
  await page.setViewportSize({width:390,height:844});
}
async function timing(html,mode){
  const f=await fixture(html,mode),p=f.page;
  await f.start(mode==='delay'?'rooms':'quickReservation');
  await p.locator(mode==='delay'?'[data-live-room="301"]':'.quick-grid-data-row').first().waitFor({state:'attached'});
  const ms=Math.round(await p.evaluate(()=>performance.now()));
  if(mode!=='delay'){
    assert.equal(await p.locator('.quick-grid-data-row').count(),rooms.length);
    assert.equal(await p.locator('.quick-date-cell.is-reserved').count(),reservations.length*2);
  }
  assert.equal(f.calls.filter(x=>x==='config').length,1);
  assert.equal(f.calls.filter(x=>x==='auth/me').length,1);
  await f.close();
  return ms;
}
try{
  for(const mode of ['config','me']){
    const f=await fixture(built,mode),p=f.page;
    await f.start();
    await p.locator('.startup-skeleton').waitFor();
    const times=await p.evaluate(()=>[window.firstShell,window.firstSkeleton].map(Math.round));
    assert(times[0]<1500&&times[1]<=1500,JSON.stringify(times));
    assert.equal(await p.locator('.app-shell').count(),0);
    await p.locator('[data-action="'+(mode==='config'?'retry-runtime-config':'retry-auth-boot')+'"]').click({timeout:14000});
    await p.locator('[data-admin-home-section="room-summary"]').waitFor();
    await f.close();
    console.log('[ok]',mode,'stalled body → retry → verified home, first DOM/skeleton ms',times);
  }
  {
    const f=await fixture(built,'rooms'),p=f.page;
    await f.start('rooms');
    await p.locator('.live-loading').waitFor();
    await p.locator('#request-progress').waitFor();
    await widths(p);
    await p.screenshot({path:'WIREFRAME/QA/screenshots/loading-390.png'});
    await p.locator('[data-action="nav"][data-view="today"]:visible').first().click();
    f.unlock();
    await p.locator('[data-action="go-cleaning-archive"]').click();
    assert.equal(f.calls.filter(path=>path.startsWith('rooms?')||path==='rooms').length,1);
    await p.locator('[data-live-cleaning-history]').first().waitFor();
    assert.equal(await p.locator('[data-live-room]').count(),0);
    await widths(p);
    await p.locator('#admin-cleaning-history-search').fill('테스트 나');
    await p.waitForFunction(()=>document.querySelectorAll('[data-live-cleaning-history]').length===1);
    await p.locator('#request-progress').waitFor({state:'hidden'});
    await p.screenshot({path:'WIREFRAME/QA/screenshots/archive-390.png'});
    await p.getByRole('button',{name:'이전 7일'}).press('Enter');
    await p.getByText('2026-12-07 – 2026-12-13',{exact:false}).waitFor();
    assert.equal(f.calls.filter(x=>x.startsWith('cleaning-history?')).length,2);
    await p.getByRole('button',{name:'다음 7일'}).click();
    await p.locator('[data-live-cleaning-history]').first().waitFor();
    await p.locator('#admin-cleaning-history-search').fill('302');
    await p.getByText('302호',{exact:false}).first().waitFor();
    await f.close();
    console.log('[ok] slow rooms → today → archive, period, search, keyboard, 4 widths');
  }
  {
    const f=await fixture(built,'notify'),p=f.page;
    await f.start();
    await p.locator('.topbar [data-action="alerts"]').first().click();
    await p.getByRole('dialog').locator('.live-loading').waitFor();
    await p.keyboard.press('Escape');f.unlock();
    await p.locator('#request-progress').waitFor({state:'hidden'});
    await pause(120);assert.equal(await p.getByRole('dialog').count(),0);
    await f.close();console.log('[ok] notification opens immediately, no reopening after Escape');
  }
  for(const [label,html] of [['before',before],['after',built]]){
    if(!html)continue;
    const roomsMs=await timing(html,'delay'),grid=[];
    for(let i=0;i<3;i++)grid.push(await timing(html,'grid'));
    console.log(label,{bytes:Buffer.byteLength(html),gzip:gzipSync(html).length,roomsMs,gridMs:grid});
  }
}finally{await browser.close();}
