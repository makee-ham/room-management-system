#!/usr/bin/env node
// Optional RMS_BEFORE_HTML is a local, unminified dev checkout. No operational requests.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');
const browser=await chromium.launch({headless:true,executablePath:process.env.RMS_QA_BROWSER_EXECUTABLE});
const now='2026-12-20T12:00:00+09:00',origin='http://127.0.0.1:4189/index.html';
const boot='      void bootApplication();';
const hook=`
  const day='2026-12-20',items=[],rooms=[];
  LIVE_RUNTIME.mode='live';LIVE_RUNTIME.status='ready';LIVE_RUNTIME.config={featureFlags:{}};
  state.remote=initialRemoteState();
  Object.assign(state.remote.auth,{status:'authenticated',user:{profileId:'qa',displayName:'QA',role:'admin'}});
  state.role='admin';state.liveView='quickReservation';state.quickReservationAnchorDate=day;
  state.quickReservationFollowsToday=false;syncAuthState(state);
  const dates=quickWindowDates(),at=(i,h)=>shiftIsoDate(dates[0],i)+'T'+h+':00+09:00';
  const add=(roomId,id,start,end,extra={})=>items.push({roomId,id,checkInAt:start,checkOutAt:end,
    guestCount:2,status:'active',version:1,reservationType:'standard',...extra});
  for(let i=120;i>=0;i--){
    const id=String(300+i);
    rooms.push({id,roomNumber:id,roomTypeCode:i%2?'standard':'premier',stateVersion:1});
    if(i>0&&i<117)for(let j=0;j<28;j+=4)add(id,id+'-'+j,at(j,'16:00'),at(j+2,'11:00'));
  }
  add('417','long',at(-2,'16:00'),null,{reservationType:'long_stay'});
  add('418','late',at(7,'12:00'),at(7,'15:00'),{reservationType:'day_use',_syncState:'cancelling'});
  add('418','early','2026-12-19T15:30:00Z','2026-12-20T00:30:00Z',{reservationType:'day_use'});
  add('418','night',at(7,'16:00'),at(8,'11:00'));
  add('419','cancel',at(8,'16:00'),at(9,'11:00'));
  add('419','cancel',at(8,'16:00'),at(9,'11:00'),{status:'cancelled',version:2});
  add('419','move',at(7,'16:00'),at(8,'11:00'));
  add('420','move',at(7,'16:00'),at(8,'11:00'),{_syncState:'saving'});
  add('419','left',at(-1,'16:00'),at(0,'18:00'));
  add('419','right',at(28,'16:00'),at(32,'11:00'));
  Object.assign(state.remote.rooms,{status:'ready',items:rooms});
  const slice=state.remote.reservations;
  Object.assign(slice,{status:'ready',items:[...items],calendarStatus:'ready',calendarRangeKey:liveReservationCalendarRange().key,calendarItems:items});
  const active=liveQuickActiveReservations,label=quickDateLabel;
  let scans=0,labels=0;
  liveQuickActiveReservations=(...args)=>{scans++;return active(...args);};
  quickDateLabel=iso=>{labels++;return label(iso);};
  const preview=()=>updateQuickSelectionPreview('300',dates.at(-1),dates[0]);
  window.gridQA={
    mount(){
      const markup=renderLiveReservations();
      document.body.innerHTML=markup;
      return {markup,count:items.length,scans,labels};
    },
    inspect(){
      scans=0;
      const rounds=liveQuickRounds('418',day);
      const conflict=liveQuickReservationConflict('419',dates[0],dates[0]);
      const free=preview();
      return {rounds:rounds.length,conflict:!!conflict,free:!free,scans};
    },
    change(){
      const reserved=room=>!!liveQuickReservationConflict(room,day,day);
      const booking={...items.find(row=>row.id==='move'),roomId:'300',version:2,_syncState:undefined};
      upsertLiveReservation(booking);
      const moved=reserved('300')&&!reserved('420');
      renderLiveReservations();removeLiveReservation(booking.id);
      const removed=!reserved('300');
      renderLiveReservations();slice.calendarItems=[booking];
      const replaced=reserved('300')&&!reserved('418');
      return [moved,removed,replaced];
    },
    sample(){
      let start=performance.now();
      const size=renderLiveReservations().length;
      const renderMs=performance.now()-start;
      start=performance.now();preview();
      return {size,renderMs,previewMs:performance.now()-start};
    }
  };`;
async function check(file,baseline){
  const html=await readFile(file,'utf8');
  assert.equal(html.split(boot).length,2);
  const context=await browser.newContext({serviceWorkers:'block',viewport:{width:390,height:844},timezoneId:'America/New_York'});
  const page=await context.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(['warning','error'].includes(m.type()))errors.push(m.text());});
  await context.route('**/*',route=>{
    if(route.request().url()===origin)return route.fulfill({contentType:'text/html',body:html.replace(boot,()=>hook)});
    errors.push('unexpected request');return route.abort();
  });
  await page.clock.setFixedTime(new Date(now));
  await page.goto(origin);
  const {markup,count,scans,labels}=await page.evaluate(()=>gridQA.mount());
  assert.equal(scans,1);
  const days=baseline?29:70; // 2026-12-13 through 2027-02-20 inclusive
  const cells=page.locator('.quick-date-cell');
  assert.equal(await cells.count(),121*days);
  assert.equal(await page.locator('[data-quick-row]').first().getAttribute('data-quick-row'),'300');
  const row=no=>page.locator('[data-quick-row="'+no+'"] .quick-date-cell');
  assert.equal(await row(417).and(page.locator('.is-reserved')).count(),days);
  assert.equal(await row(418).nth(7).innerText(),'취소 중');
  assert.equal(await row(418).nth(8).getAttribute('data-bookable'),'true');
  assert.equal(await row(419).nth(7).getAttribute('data-bookable'),'true');
  assert.equal(await row(419).nth(8).getAttribute('data-bookable'),'true');
  assert.equal(await row(419).nth(28).getAttribute('data-id'),'right');
  assert.equal(await row(420).nth(7).innerText(),'저장 중');
  const result=await page.evaluate(()=>gridQA.inspect());
  assert.equal(result.rounds,3);assert(result.conflict&&result.free);
  if(!baseline){assert.equal(result.scans,0);assert.equal(labels,days);}
  assert.equal(await page.locator('.quick-date-cell.is-preview').count(),days);
  assert.equal(await row(300).first().evaluate(el=>el.classList.contains('preview-start')),true);
  assert.equal(await row(300).last().evaluate(el=>el.classList.contains('preview-end')),true);
  const samples=[];
  for(let i=0;i<18;i++){
    const metrics=await page.evaluate(()=>gridQA.sample());
    assert.equal(metrics.size,markup.length);
    if(i>=3)samples.push(metrics);
  }
  const median=key=>+samples.map(s=>s[key]).sort((a,b)=>a-b)[7].toFixed(2);
  console.log(baseline?'dev':'candidate',{input:count,cells:121*days,labels,interactionScans:result.scans,
    samples:samples.length,markupMs:median('renderMs'),selectionMs:median('previewMs')});
  const changes=await page.evaluate(()=>gridQA.change());
  console.log('move, remove duplicate versions, refresh',changes);
  if(!baseline)assert.deepEqual(changes,[true,true,true]);
  await context.close();assert.deepEqual(errors,[]);
  return markup;
}
try{
  const before=process.env.RMS_BEFORE_HTML?await check(process.env.RMS_BEFORE_HTML,true):null;
  const after=await check('WIREFRAME/index.html',false);
  if(before)assert(before===after,'rendered markup differs from dev');
  console.log('[ok] grid, KST boundaries, day use, checkout, open stay, move, cancel, optimistic edits, selection and refresh');
}finally{await browser.close();}
