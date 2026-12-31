import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');
const browser=await chromium.launch({headless:true,executablePath:process.env.RMS_QA_BROWSER_EXECUTABLE});
const html=await readFile('WIREFRAME/index.html','utf8'),day='2026-12-31',origin='http://127.0.0.1:4189/index.html';
const boot='      void bootApplication();';
const hook=`
  LIVE_RUNTIME.mode='live';LIVE_RUNTIME.status='ready';LIVE_RUNTIME.config={featureFlags:{}};
  state.remote=initialRemoteState();
  Object.assign(state.remote.auth,{status:'authenticated',user:{profileId:'qa',displayName:'QA',role:'admin'}});
  state.role='admin';state.liveView='quickReservation';state.quickReservationAnchorDate='2026-12-31';state.quickReservationFollowsToday=false;syncAuthState(state);
  const rooms=Array.from({length:24},(_,i)=>({id:String(300+i),roomNumber:String(300+i),roomTypeId:'A',roomTypeCode:'standard',elevatorZone:'C',stateVersion:1}));
  const items=[{id:'a',roomId:'300',checkInAt:'2026-12-31T16:00:00+09:00',checkOutAt:'2027-01-01T11:00:00+09:00',guestCount:2,actualCheckInAt:null,actualCheckoutAt:null,reservationType:'standard',status:'active',version:1},
    {id:'b',roomId:'302',checkInAt:'2026-12-31T13:00:00+09:00',checkOutAt:'2026-12-31T14:00:00+09:00',guestCount:2,actualCheckInAt:null,actualCheckoutAt:null,reservationType:'day_use',status:'active',version:1}];
  items.push({...items[0],id:'c',roomId:'303'},{...items[1],id:'d',roomId:'303'});
  Object.assign(state.remote.rooms,{status:'ready',items:rooms,lastSuccessAt:new Date().toISOString()});
  Object.assign(state.remote.roomTypes,{status:'ready',items:[{id:'A',code:'standard',baseOccupancy:2,maxOccupancy:3}]});
  const slice=state.remote.reservations;
  loadLiveReservationCalendar=async()=>{Object.assign(slice,{status:'ready',items:[...items],calendarStatus:'ready',calendarRangeKey:liveReservationCalendarRange().key,calendarItems:items});render()};
  loadLiveReservationDetail=async id=>items.find(r=>r.id===id);
  loadLiveRoomReservations=async id=>items.filter(r=>r.roomId===id);
  loadLiveReservationBookability=async()=>({candidates:rooms.map(r=>({roomId:r.id,roomStateVersion:1,intervalBookable:true,checkInReady:true}))});
  window.q={bounds:()=>quickWindowBounds(),leading:()=>quickLeadingDay(document.getElementById('quick-grid-scroller')),leap:()=>quickTwoMonthsLater('2023-12-31'),beyond:()=>quickWindowBounds('2027-03-01').end};
  loadLiveReservationCalendar();`;
try{
for(const width of [1440,390,360,768,1024]){
 const touch=width<750;
 const context=await browser.newContext({serviceWorkers:'block',viewport:{width,height:touch?844:960},timezoneId:'America/New_York',isMobile:touch,hasTouch:touch});
 const page=await context.newPage(),errors=[];page.setDefaultTimeout(2200);
 page.on('pageerror',e=>{console.log(e.message);errors.push(e.message)});
 await context.route('**/*',r=>r.request().url()===origin?r.fulfill({contentType:'text/html',body:html.replace(boot,()=>hook)}):r.abort());
 await page.clock.setFixedTime(new Date(day+'T12:00:00+09:00'));
 await page.goto(origin);await page.waitForTimeout(120);
 const check=async()=>{const a=await page.evaluate(()=>({bounds:q.bounds(),lead:q.leading(),leap:q.leap(),beyond:q.beyond(),w:document.body.scrollWidth,top:document.querySelector('[data-quick-row]')?.getBoundingClientRect().top}));console.log(width,a);assert(a.w<=width&&a.top<420);assert.equal(a.bounds.end,'2027-02-28');assert.equal(a.leap,'2024-02-29');assert.equal(a.beyond,'2027-02-28');return a};
 const act=async s=>{await page.locator(s).first()[touch?'tap':'click']();await page.waitForTimeout(110)};
 const close=async()=>{await act('.modal-head [data-action=close-modal]');await page.locator('.modal').waitFor({state:'detached'})};
 const shot=label=>process.env.RMS_CAPTURE&&page.screenshot({path:'quick-'+label+'-'+width+'.png'});
 await shot('base');assert.equal((await check()).lead,day);
 await act('[data-info-tip][aria-label="간편 예약 사용 안내"]');assert(await page.locator('#info-tip-live-quick-booking').isVisible());await act('[data-info-tip][aria-label="간편 예약 사용 안내"]');
 for(const [n,title] of [[300,'예약 수정'],[301,'예약 등록'],[302,'예약 수정'],[303,'예약 현황']]){
   await act('[data-quick-row="'+n+'"] [data-date="'+day+'"]');await shot('modal'+n);
   assert((await page.locator('#modal-title').innerText()).includes(title));
   if(n===300){assert(await page.locator('[data-action=live-reservation-cancel-review]').isVisible());await act('details:has([data-action=open-live-reservation-room-move]) summary');assert(await page.locator('[data-action=live-reservation-checkout-review]').isVisible())}
   if(n===301)assert.equal(await page.locator('#live-reservation-checkin').inputValue(),day+'T16:00');
   if(n===303)assert.equal(await page.locator('.compact-booking').count(),2);
   await close()
 }
 await act('[data-quick-row="300"] .quick-room-link');assert.equal(await page.locator('#modal-title').innerText(),'300호 · 예약 현황');await close();
 await act('[data-action=quick-reservation-enter-fullscreen]');await act('[data-action=quick-reservation-exit-fullscreen]');
 const next='[data-offset="7"]',prev='[data-offset="-7"]';
 await act(next);assert.equal((await check()).lead,'2027-01-07');
 await page.evaluate(()=>{const box=document.querySelector('#quick-grid-scroller');box.scrollLeft=box.scrollWidth});await page.waitForTimeout(100);
 console.log(await page.evaluate(()=>{const box=document.querySelector('#quick-grid-scroller');return [box.scrollLeft,box.scrollWidth,box.clientWidth,q.leading()]})); assert.equal(await page.locator(next).getAttribute('aria-disabled'),'true');
 const last=await page.evaluate(()=>q.leading());await act(prev);assert((await page.evaluate(()=>q.leading()))<last);
 await act('[data-action=quick-month-today]');await act(prev);assert.equal(await page.evaluate(()=>q.leading()),'2026-12-24');
 assert.deepEqual(errors,[]);await context.close();
}
} finally{await browser.close()}


