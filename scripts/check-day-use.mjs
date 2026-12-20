#!/usr/bin/env node
// All reservations, room states and API responses are local synthetic fixtures.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');

const day='2026-12-20',tomorrow='2026-12-21',kst=time=>day+'T'+time+':00+09:00',now=kst('10:00');
const rooms=['211','350','516'].map((roomNumber,i)=>({id:'room-'+roomNumber,roomNumber,roomTypeCode:'standard',
  roomTypeName:'스탠다드',stateVersion:11+i,elevatorZone:'A',serviceDate:day,projectionMode:'LIVE',serverTime:now,evaluatedAt:now,
  occupied:false,cleaningRequired:false,pinSyncStatus:'verified',detailConditionCodes:[],reasonCodes:[],blockingReasonCodes:[],readinessReasonCodes:[]}));
const booking=(id,checkInAt,checkOutAt,extra={})=>({id,roomId:rooms[0].id,reservationType:'day_use',status:'active',guestCount:2,version:7,
  checkInAt,checkOutAt,actualCheckInAt:null,actualCheckoutAt:null,...extra});
const data=[
  booking('second',kst('12:00'),kst('12:37')),
  booking('previous','2026-12-19T16:00:00+09:00',kst('09:00'),{reservationType:'standard'}),
  booking('cancelled',kst('14:00'),kst('14:15'),{status:'cancelled'}),
  booking('long',kst('16:00'),null,{reservationType:'long_stay',roomId:rooms[1].id}),
  booking('first','2026-12-20T00:00:00Z','2026-12-20T03:00:00Z',{actualCheckInAt:kst('09:01')}),
  booking('adjacent',kst('12:00'),kst('16:00'),{roomId:rooms[2].id}),
  booking('night',kst('16:00'),tomorrow+'T11:00:00+09:00',{reservationType:'standard'})
];
const source=await readFile('WIREFRAME/index.html','utf8'),boot='      void bootApplication();';
assert.equal(source.split(boot).length,2);
const html=source.replace(boot,`
      window.qa={
        init:async({rooms,bookings,date,now})=>{
          LIVE_RUNTIME.mode='live';LIVE_RUNTIME.status='ready';
          LIVE_RUNTIME.config={featureFlags:{optionalCleaningWorkflow:false}};
          state.remote=initialRemoteState();
          Object.assign(state.remote.auth,{status:'authenticated',user:{profileId:'admin',displayName:'QA 관리자',role:'admin'}});
          Object.assign(state.remote.rooms,{status:'ready',items:rooms,lastSuccessAt:new Date().toISOString()});
          Object.assign(state.remote.roomTypes,{status:'ready',items:[{code:'standard',baseOccupancy:2,maxOccupancy:4}]});
          Object.assign(state.remote.reservations,{status:'ready',items:[]});
          state.role='admin';state.liveView='quickReservation';state.quickReservationFollowsToday=false;
          state.quickReservationAnchorDate=date;syncAuthState(state);
          apiRequest=async(path,{body,method='GET'}={})=>{
            qa.calls.push({path,body,method});
            if(path.startsWith('/v1/reservations?')){
              const page=new URLSearchParams(path.split('?')[1]).has('cursor');
              return {data:{reservations:page?bookings.slice(3):bookings.slice(0,3),nextCursor:page?null:'page2',serverTime:now}};
            }
            if(path==='/v1/reservations/bookability/preview'){
              const candidates=rooms.map(room=>({roomId:room.id,roomStateVersion:room.stateVersion,intervalBookable:true,checkInReady:false,reasonCodes:[]}));
              return {data:{preview:{...body,candidates}}};
            }
            if(path.startsWith('/v1/reservations/'))return {data:{reservation:bookings.find(item=>item.id===path.split('/').at(-1))}};
            if(path==='/v1/notifications/unread-count')return {data:{unreadCount:0}};
            throw Error('Unexpected fixture request '+path);
          };
          runLiveReservationMutation=async command=>{qa.commands.push(command);};
          await loadLiveReservationCalendar({quiet:true,force:true});render();
        },
        calls:[],commands:[],interval:liveReservationIntervalError,conflict:liveQuickReservationConflict,
        label:liveDayUseLabel,summary:liveRoomReservationSummary,assignmentConflicts:assignmentRoomConflicts,
        payload:liveReservationPayload,preview:liveReservationPreviewInput,
        index:items=>liveQuickRoundIndex(liveQuickActiveReservations({items}),quickWindowDates()),
        clean:(room,assignments,inspections)=>{
          const slice=cleaningState();Object.assign(slice,{status:'ready',assignments,inspections,serviceDate:room.serviceDate});
          const div=document.createElement('div');div.innerHTML=renderLiveRoomCleaningDetailPage(room);
          return [...div.querySelectorAll('[data-cleaning-assignment]')].map(el=>({target:el.dataset.cleaningTarget,
            assignment:el.dataset.cleaningAssignment,inspection:el.querySelector('[data-action="cleaning-inspection-open"]')?.dataset.id,
            text:el.textContent}));
        }
      };`);
const browser=await chromium.launch({headless:true});
const page=await browser.newPage({viewport:{width:390,height:900},timezoneId:'America/New_York',locale:'ko-KR',serviceWorkers:'block'});
page.setDefaultTimeout(5000);
const errors=[];
page.on('pageerror',e=>errors.push(e.message));
page.on('console',e=>{if(['error','warning'].includes(e.type()))errors.push(e.text());});
await page.route('**/*',route=>{
  const url=route.request().url();
  if(url==='http://localhost/index.html')return route.fulfill({contentType:'text/html',body:html});
  if(url.endsWith('favicon.ico'))return route.fulfill({status:204});
  errors.push('Unexpected network request '+url);return route.abort();
});
const dialog=page.getByRole('dialog'),field=name=>page.locator('#live-reservation-'+name);
const action=name=>page.locator('[data-action="'+name+'"]');
const fill=async(name,value)=>{await field(name).fill(value);await field(name).dispatchEvent('change');};
const rounds=page.locator('.quick-date-cell[data-room="211"][data-date="'+day+'"]');
const openRounds=async()=>{await rounds.focus();await page.keyboard.press('Enter');await dialog.locator('[data-live-room-reservation-status]').waitFor();};
const close=async()=>{await page.keyboard.press('Escape');await dialog.waitFor({state:'hidden'});};
const checkWidths=async()=>{
  for(const width of [360,390,768,1440]){
    await page.setViewportSize({width,height:900});
    assert(await dialog.evaluate(el=>el.scrollWidth<=el.clientWidth+1&&document.documentElement.scrollWidth<=innerWidth),'dialog overflow '+width);
  }
  await page.setViewportSize({width:390,height:900});
};
try{
  await page.goto('http://localhost/index.html');
  await page.evaluate(value=>qa.init(value),{rooms,bookings:data,date:day,now});
  assert.equal(await page.evaluate(()=>qa.calls.filter(c=>c.path.includes('cursor=page2')).length),1);
  assert.equal(await rounds.innerText(),'3건');
  assert.equal(await page.locator('.quick-date-cell[data-room="211"][data-date="'+tomorrow+'"]').getAttribute('data-bookable'),'true');
  assert.equal(await page.locator('.quick-date-cell[data-room="350"][data-date="'+tomorrow+'"]').getAttribute('data-action'),'open-live-reservation-detail');
  await openRounds();
  const rows=dialog.locator('.reservation-list-row');
  assert.deepEqual(await rows.evaluateAll(elements=>elements.map(el=>el.dataset.id)),['first','second','night']);
  assert.match(await rows.nth(1).innerText(),/대실 · 12:00–12:37 · 37분/);
  assert.doesNotMatch(await rows.nth(1).innerText(),/박|얼리|레이트/);
  await checkWidths();
  await page.screenshot({path:'WIREFRAME/QA/screenshots/day-use-rounds-390.png'});
  await rows.nth(1).click();await field('day-use').waitFor();
  assert(await field('day-use').isChecked());assert(await field('day-use').isDisabled());
  assert.equal(await field('checkout').inputValue(),day+'T12:37');
  await fill('checkout',day+'T12:38');
  await action('submit-live-reservation-update').click();
  await page.waitForFunction(()=>qa.commands.length===1);
  const edit=await page.evaluate(()=>qa.commands[0]);
  assert.equal(edit.path,'/v1/reservations/second');assert.equal(edit.method,'PATCH');assert.equal(edit.body.expectedVersion,7);
  assert.equal(edit.body.checkOutAt,kst('12:38'));assert.equal(edit.body.reservationType,'day_use');
  assert(await page.evaluate(()=>qa.calls.some(c=>c.body?.excludeReservationId==='second'&&c.body.reservationType==='day_use')));
  await close();
  await openRounds();await rows.first().click();await field('day-use').waitFor();
  assert(await field('checkin').evaluate(el=>el.readOnly));
  await fill('checkout',tomorrow+'T00:01');assert(await action('submit-live-reservation-update').isDisabled());
  await fill('checkout',day+'T11:59');await action('submit-live-reservation-update').click();
  assert.equal(await page.evaluate(()=>qa.commands[1].body.checkInAt),data[4].checkInAt);
  assert.equal(await page.evaluate(()=>qa.calls.filter(c=>c.body?.excludeReservationId==='first').length),0);
  await close();
  await openRounds();await dialog.locator('[data-action="open-live-reservation-create"]').click();await field('day-use').check();
  assert.equal(await field('checkin').inputValue(),day+'T16:00');
  assert.equal(await field('checkout').inputValue(),'');
  const create=action('submit-live-reservation-create');
  await fill('checkin',day+'T13:12');
  for(const end of ['',day+'T13:12',day+'T13:11',tomorrow+'T01:00']){
    await fill('checkout',end);assert.equal(await page.evaluate(()=>qa.preview()),null);assert(await create.isDisabled());
  }
  await fill('checkout',day+'T13:13');
  assert.equal(await page.evaluate(()=>qa.preview().checkOutAt),kst('13:13'));
  await fill('checkout',day+'T13:49');
  await page.waitForFunction(()=>!document.querySelector('[data-action="submit-live-reservation-create"]').disabled);
  assert.match(await dialog.locator('[data-stay-summary]').innerText(),/대실 · 13:12–13:49 · 37분/);
  assert.match(await dialog.innerText(),/선택 기간 예약 가능/);assert.match(await dialog.innerText(),/현재 입실 준비 필요/);
  await checkWidths();await page.screenshot({path:'WIREFRAME/QA/screenshots/day-use-form-390.png'});
  await create.click();await page.waitForFunction(()=>qa.commands.length===3);
  const command=await page.evaluate(()=>qa.commands.at(-1));
  assert.equal(command.path,'/v1/reservations');
  assert.deepEqual(command.body,{roomId:'room-211',reservationType:'day_use',checkInAt:kst('13:12'),checkOutAt:kst('13:49'),guestCount:2,guestName:null,expectedRoomVersion:11});
  await field('standard').check();assert.equal(await page.evaluate(()=>qa.preview()),null);
  await field('long-stay').check();assert.equal(await page.evaluate(()=>qa.preview()),null);
  await fill('checkout','');assert.equal(await page.evaluate(()=>qa.preview().checkOutAt),null);
  await close();
  const result=await page.evaluate(({day,data,rooms})=>{
    const early='2026-12-19T15:00:00Z',later='2026-12-19T15:37:00Z';
    const steady=qa.index([{...data[0],roomId:rooms[2].id,_syncState:'saving'},data[0],data[2],data[3]]);
    const summary=qa.summary({...rooms[0],displayReservationId:'second',displayCheckInAt:data[0].checkInAt,displayCheckOutAt:data[0].checkOutAt});
    return [qa.interval('day_use',early,later),qa.interval('day_use','2026-12-19T14:59:00Z',later),
      qa.label({reservationType:'day_use',checkInAt:early,checkOutAt:later}),summary.timing.early,summary.timing.late,summary.stay.label,
      steady.byRoom.has(rooms[0].id),steady.byRoom.get(rooms[2].id).get(day)[0]._syncState,steady.reservations.length,
      !!qa.conflict('516',day,day),!!qa.conflict('211',day,day),!!qa.conflict('211','2026-12-21','2026-12-21')];
  },{day,data,rooms});
  assert.deepEqual(result,['','DAY_USE_DATE_MISMATCH','대실 · 00:00–00:37 · 37분',false,false,'대실 · 12:00–12:37 · 37분',false,'saving',2,false,true,false]);
  const row={roomId:'room-211',roomNumber:'211',maidProfileId:'maid',maidDisplayName:'QA 메이드',serviceDate:day,isCurrent:true,
    cleaningKind:'checkout',sourceKind:'scheduled_checkout',feeSnapshot:16000,attemptStatus:'scheduled'};
  const first={...row,cleaningTargetId:'target-a',assignmentId:'a',availableFrom:kst('11:00'),dueAt:kst('11:30'),attemptStatus:'submitted'};
  const second={...row,cleaningTargetId:'target-b',assignmentId:'b',availableFrom:kst('16:00'),dueAt:null};
  const pairs=await page.evaluate(({first,second,room})=>{
    const conflicts=(a,b)=>qa.assignmentConflicts([a,b]).size;
    const jobs=qa.clean(room,[second,first],[{id:'wrong',reviewContext:{roomNumber:'211',cleaningTargetId:'other'}},
      {id:'evidence-a',reviewContext:{roomNumber:'211',cleaningTargetId:'target-a'}}]);
    return {jobs,checks:[conflicts(second,first),conflicts({...first,dueAt:null},second),conflicts(first,{...second,sourceKind:null}),
      conflicts({...first,dueAt:'2026-12-20T16:01:00+09:00'},second),conflicts(first,{...second,cleaningKind:'additional'})]};
  },{first,second,room:rooms[0]});
  assert.deepEqual(pairs.checks,[0,2,2,2,2]);
  assert.deepEqual(pairs.jobs.map(job=>[job.target,job.assignment,job.inspection]),[['target-a','a','evidence-a'],['target-b','b',undefined]]);
  assert.match(pairs.jobs[0].text,/11:00/);assert.match(pairs.jobs[1].text,/16:00/);
  await openRounds();await page.goBack();await dialog.waitFor({state:'hidden'});
  assert.deepEqual(errors,[]);
  console.log('PASS: KST day-use create/edit, checked-in edit without preview, one-minute interval, overnight/long stay, paginated rounds, checkout plans and exact cleaning target IDs, four widths, keyboard, Escape and Back');
}catch(error){console.error(errors,await dialog.textContent({timeout:300}).catch(()=>''));throw error;}
finally{await browser.close();}
