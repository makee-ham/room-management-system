#!/usr/bin/env node
// Synthetic authenticated reads only. No external API, operational accounts or writes.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';

const {chromium}=createRequire(import.meta.url)('playwright');
const origin='http://127.0.0.1:4179',project='https://aodikrxcczbogjpsjwjt.supabase.co',api=project+'/functions/v1/api';
const id=n=>'a1000000-0000-4000-8000-'+String(n).padStart(12,'0');
const source=await readFile('WIREFRAME/index.html','utf8');
const html=source.replace('      void bootApplication();',`window.__memoBatch={
  setup({rooms,enabled,query,preload,filter,profile}){
    LIVE_RUNTIME.authGeneration++;clearLiveAuthSurface();LIVE_RUNTIME.mode='live';LIVE_RUNTIME.status='ready';
    LIVE_RUNTIME.config=normalizeRuntimeConfig({apiBaseUrl:'${api}',supabaseUrl:'${project}',supabasePublishableKey:'sb_publishable_abcdefghijklmnopqrstuvwxyz1234',featureFlags:{roomFixedMemoBatch:enabled}});
    state.remote=initialRemoteState();
    state.remote.auth={...state.remote.auth,status:'authenticated',user:{profileId:profile,displayName:'테스트 관리자',role:'admin'},session:{accessToken:'synthetic',expiresAt:Date.now()+3600000}};
    state.role='admin';state.liveView='rooms';liveRoomDetail=null;
    const date=liveKstIsoDate();
    state.remote.roomProjection={status:'ready',items:rooms.map(room=>({...room,serviceDate:date})),date};
    state.remote.rooms={...state.remote.rooms,status:'ready',items:rooms,typeFilter:filter,query,arrivalsOnly:false};
    state.remote.reservations.status='ready';syncAuthState(state);
    for(const room of rooms.slice(0,preload))rememberCardMemo(room.id,{memo:null,version:0});
    window.__start=performance.now();render();
  },
  save(id,memo){rememberCardMemo(id,{version:10,memo});document.querySelector('room-card-results').search();},
  refresh(){render();},
  memo(id){return state.remote.roomCardMemos.get(id);},
  cached(){return [...state.remote.roomCardMemos.values()].filter(item=>!item.pending&&!item.failed).length;},
  logout(){endLiveSession();render();}
};`);
const entries=Array.from({length:121},(_,i)=>({
  id:id(i),roomNumber:String(300+i),roomTypeCode:'standard',roomTypeName:'스탠다드',elevatorZone:'A',
  stateVersion:1,occupied:false,dataStatus:'verified',reservationPhase:'none',projectionMode:'LIVE',
  allocationReady:true,allocationBlocked:false,readinessReasonCodes:[],blockingReasonCodes:[],
  cleaningRequired:false,pinSyncStatus:'verified',detailConditionCodes:['VACANT'],arrival:{status:'NONE'}
}));
const stamp='2026-12-20T03:00:00Z',needle='테스트침구';
const row=roomId=>roomId===id(120)?{roomId,version:3,memo:'<img src=x> 테스트 침구',updatedAt:stamp}:
  roomId===id(1)?{roomId,version:2,memo:null,updatedAt:stamp}:{roomId,version:0,memo:null,updatedAt:null};
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const browser=await chromium.launch({headless:true,executablePath:process.env.RMS_QA_BROWSER_EXECUTABLE});
const page=await browser.newPage({viewport:{width:390,height:844},serviceWorkers:'block',locale:'ko-KR'});
page.setDefaultTimeout(7500);
const errors=[];
let batches=[],singles=0,delay=0,running=0,maxParallel=0,fail=null,gate=null;
page.on('pageerror',()=>errors.push('page error'));
page.on('console',msg=>{if(['error','warning'].includes(msg.type())&&!msg.text().startsWith('Failed to load resource:'))errors.push('console error or warning');});
await page.route('**/*',async route=>{
  const req=route.request(),url=new URL(req.url());
  if(url.origin===origin)return url.pathname==='/index.html'?route.fulfill({contentType:'text/html',body:html}):route.fulfill({status:204});
  const reply=(json,status=200)=>route.fulfill({json,status,headers:{'cache-control':'no-store'}});
  assert.equal(url.origin,project);
  assert.equal(url.search,'');
  assert(!req.headers()['idempotency-key']);
  assert(req.headers().authorization);
  if(req.method()==='GET'&&url.pathname.endsWith('/fixed-memo')){
    const roomId=url.pathname.split('/').at(-2);singles++;await sleep(delay);
    return reply({fixedMemo:row(roomId)});
  }
  assert.equal(req.method(),'POST');
  assert.equal(req.url(),api+'/v1/rooms/fixed-memos/batch');
  assert.equal(req.headers()['content-type'],'application/json');
  assert(req.postDataBuffer().length<=16384);
  const body=req.postDataJSON(),ids=body.roomIds;assert.deepEqual(Object.keys(body),['roomIds']);
  assert(ids.length>0&&ids.length<=50);
  assert.equal(new Set(ids.map(x=>x.toLowerCase())).size,ids.length);
  batches.push(ids);const turn=batches.length;
  maxParallel=Math.max(maxParallel,++running);
  let items=ids.map(row);
  const failure=fail?.turn===turn?fail.mode:null;
  if(gate?.turn===turn){gate.started();await gate.pending;}
  await sleep(delay);running--;
  if(typeof failure==='number')return reply({error:{code:'QA_FAILED'}},failure);
  if(failure==='old')items[0]={...items[0],version:9,memo:'새 검색',updatedAt:stamp};
  if(failure==='missing')items.pop();
  if(failure==='duplicate')items[0]=items[1];
  if(failure==='foreign')items[0]=row(id(500));
  if(failure==='invalid')items[0]={...items[0],version:0,memo:'bad'};
  if(failure==='out-of-order')items.reverse();
  return reply({items});
});
async function setup(count,overrides={}){
  assert.equal(running,0);batches=[];singles=0;delay=0;maxParallel=0;fail=null;gate=null;
  await page.evaluate(params=>window.__memoBatch.setup(params),{
    rooms:entries.slice(0,count),profile:id(1000),enabled:true,query:needle,preload:0,filter:'all',...overrides
  });
}
function hold(turn=1){
  const start=Promise.withResolvers(),finish=Promise.withResolvers();
  gate={turn,started:start.resolve,pending:finish.promise};
  return {started:()=>Promise.race([start.promise,sleep(4000).then(()=>{throw Error('batch not started')})]),release:finish.resolve};
}
const search=page.locator('#live-room-search'),cards=page.locator('[data-live-room]'),retry=page.locator('[data-memo-retry]');
const finish=()=>page.waitForFunction(()=>document.querySelector('[data-memo-progress]')?.textContent==='');
const countCached=()=>page.evaluate(()=>window.__memoBatch.cached());
const memo=n=>page.evaluate(room=>window.__memoBatch.memo(room),id(n));
const median=values=>[...values].sort((a,b)=>a-b)[1];
try{
  await page.goto(origin+'/index.html');
  for(const count of [0,1,49,50,51,121]){
    await setup(count);await finish();
    assert.equal(batches.length,Math.ceil(count/50));assert.equal(singles,0);
    assert.equal(await countCached(),count);assert(maxParallel<=1);
    if(count>1){assert.equal((await memo(1)).version,2);assert.equal((await memo(1)).memo,null);}
    assert.equal(await cards.count(),count===121?1:0);
  }
  assert.equal(await cards.locator('.room-card-memo img').count(),0);
  assert.match(await page.title(),/객실 현황/);
  assert.equal(await page.locator('vite-error-overlay,nextjs-portal').count(),0);
  for(const width of [360,390,768,1440]){
    await page.setViewportSize({width,height:844});assert(await cards.isVisible());
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  }
  await page.setViewportSize({width:390,height:844});
  await setup(121,{filter:'premium'});await finish();assert.equal(batches.length,0);
  await setup(3,{query:'300'});assert.equal(await cards.count(),1);
  await search.fill('빠른');await search.fill('검색');await search.fill('301');
  assert.equal(await cards.count(),1);assert.equal(await cards.first().getAttribute('data-live-room'),'301');
  assert.equal(batches.length,0);await finish();assert.equal(batches.length,1);
  assert(await search.evaluate(el=>document.activeElement===el));assert.equal(singles,0);
  assert(await page.evaluate(()=>![location.href,JSON.stringify(history.state),JSON.stringify(localStorage),JSON.stringify(sessionStorage)].join('').includes('테스트침구')));
  console.log('[ok] batch sizes 0/1/49/50/51/121, 300ms debounce, initial hits, plain text, filters, focus and 4 widths');
  await setup(121,{query:''});
  await page.waitForFunction(()=>window.__memoBatch.cached()>0);
  await sleep(150);assert(singles>0&&singles<121);assert.equal(batches.length,0);
  const preloaded=singles;await search.fill(needle);await finish();assert.equal(singles,preloaded);
  assert.equal(batches.flat().length,121-preloaded);
  assert.equal(await cards.count(),1);
  for(const enabled of [false,'true',undefined]){
    await setup(3,{enabled});await finish();assert.equal(singles,3);assert.equal(batches.length,0);
  }
  console.log('[ok] lazy nearby cards, no duplicate reads, old settings and rollback use the existing path');
  for(const mode of ['missing','duplicate','foreign','invalid',404,503]){
    await setup(121);fail={turn:2,mode};
    await retry.waitFor();
    assert.equal(singles,0);assert.equal(batches.length,3);assert.equal(await countCached(),71);
    assert(!await page.locator('[data-room-empty]').isVisible());
    await retry.press('Enter');await finish();assert.equal(await countCached(),121);
    assert.equal(batches.length,4);assert.deepEqual(batches[1],batches[3]);
  }
  await setup(121);fail={turn:3,mode:'out-of-order'};await finish();
  assert.equal(await cards.getAttribute('data-live-room'),'420');
  for(const status of [401,403,429]){
    await setup(121);fail={turn:2,mode:status};await retry.waitFor();
    await sleep(100);assert.equal(batches.length,2);assert.equal(singles,0);assert.equal(await countCached(),status===429?50:0);
    await retry.click();await finish();assert.equal(await countCached(),121);
    assert.equal(batches.length,status===429?4:5);assert.equal(singles,0);
  }
  console.log('[ok] duplicate/missing/foreign/malformed, out-of-order, 404/503, explicit retry, 401/403 purge and 429 pause');
  await setup(121);let race=hold();await race.started();
  await page.evaluate(()=>window.__memoBatch.refresh());await sleep(380);assert.equal(batches.length,1);
  race.release();await finish();assert.equal(batches.length,3);
  await setup(3);fail={turn:1,mode:'old'};race=hold();await race.started();
  await search.fill('새 검색');await finish();assert.equal(batches.length,2);
  race.release();await sleep(100);assert.equal(await countCached(),3);assert.equal((await memo(0)).version,0);assert.equal(await cards.count(),0);
  await setup(3);fail={turn:1,mode:'old'};race=hold();await race.started();
  await page.evaluate(params=>window.__memoBatch.setup(params),{
    rooms:entries.slice(0,3),profile:id(1001),enabled:true,query:'새 검색',preload:0,filter:'all'
  });
  await finish();race.release();await sleep(100);
  assert.equal((await memo(0)).version,0);assert.equal(await cards.count(),0);assert.equal(batches.length,2);
  await setup(3);race=hold();await race.started();
  await page.evaluate(({id,needle})=>window.__memoBatch.save(id,needle),{id:id(0),needle});
  await page.evaluate(id=>window.__memoBatch.save(id,null),id(1));
  race.release();await finish();assert.equal(await cards.count(),1);
  assert.equal((await memo(0)).version,10);assert.equal((await memo(1)).version,10);assert.equal((await memo(1)).memo,null);
  await setup(121);race=hold();await race.started();await page.evaluate(()=>window.__memoBatch.logout());race.release();
  await sleep(150);assert.equal(await countCached(),0);assert.equal(batches.length,1);assert.equal(await cards.count(),0);
  console.log('[ok] rerender reuse, replacement query and account, stale reads after save/clear, logout drops pending responses');
  for(const enabled of [false,true]){
    const timings=[],counts=[],warm=[];
    for(let k=0;k<3;k++){
      await setup(121,{enabled,preload:2});
      delay=70;
      await finish();
      assert.equal(singles,enabled?0:119);
      assert.deepEqual(batches.map(group=>group.length),enabled?[50,50,19]:[]);
      timings.push(Math.round(await page.evaluate(()=>performance.now()-window.__start)));
      assert.equal(await cards.count(),1);
      counts.push(enabled?batches.length:singles);
      const previous=batches.length+singles;
      warm.push(await page.evaluate(()=>{const el=document.querySelector('#live-room-search');const start=performance.now();el.value='침구';el.dispatchEvent(new Event('input',{bubbles:true}));return +(performance.now()-start).toFixed(1);}));
      await sleep(340);assert.equal(batches.length+singles,previous);
    }
    console.log('[ok]',enabled?'batch':'single',{requests:counts,firstMs:timings,medianMs:median(timings),warmMs:warm,warmRequests:0});
  }
  assert.deepEqual(errors,[]);
}finally{await browser.close();}
