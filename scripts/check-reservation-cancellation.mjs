#!/usr/bin/env node
// Run the live cancellation path against intercepted, synthetic requests only.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const origin = 'http://127.0.0.1:4194';
const now = '2026-12-09T12:00:00+09:00', today = now.slice(0, 10);
const id = n => '84000000-0000-4000-8000-' + String(n).padStart(12, '0');
const room = { id: id(1), roomNumber: '101', roomTypeCode: 'standard', roomTypeName: '스탠다드', stateVersion: 3, occupied: false, allocationReady: true, projectionMode: 'LIVE', detailConditionCodes: [], serviceDate: today };
const base = { id: id(2), roomId: room.id, reservationType: 'standard', status: 'active', guestCount: 2, version: 5, actualCheckInAt: null, actualCheckoutAt: null, checkInAt: '2026-12-09T10:00:00+09:00', checkOutAt: '2026-12-10T11:00:00+09:00' };
const detail = '/v1/reservations/' + base.id, guestName = '합성 고객';
const source = await readFile('WIREFRAME/index.html', 'utf8'), boot = '      void bootApplication();';
assert.equal(source.split(boot).length, 2);
const setup = `      window.qa={
        setup(row){
          LIVE_RUNTIME.authGeneration++;LIVE_RUNTIME.mode='live';LIVE_RUNTIME.status='ready';
          LIVE_RUNTIME.config={apiBaseUrl:'${origin}/qa-api',featureFlags:{optionalCleaningWorkflow:true}};
          uncertainLiveMutation=null;LIVE_IDEMPOTENCY_KEYS.clear();
          state.remote=initialRemoteState();state.role='admin';state.liveView='quickReservation';state.quickReservationAnchorDate='${today}';state.detail=null;rawCloseModal();
          state.remote.auth={...state.remote.auth,status:'authenticated',user:{profileId:'${id(3)}',role:'admin',displayName:'합성 관리자',mustChangePassword:false},session:{accessToken:'synthetic-access',expiresAt:Date.now()+3600000}};
          for(const name of ['rooms','accounts','roomTypes','reservations','notificationBadge','availability'])Object.assign(state.remote[name],{status:'ready',lastSuccessAt:new Date().toISOString()});
          state.remote.rooms.items=[${JSON.stringify(room)}];
          state.remote.roomTypes.items=[{id:'${id(4)}',code:'standard',displayName:'스탠다드',baseOccupancy:2,maxOccupancy:4,active:true}];
          Object.assign(state.remote.reservations,{items:[row],calendarItems:[{...row}],calendarStatus:'ready',calendarRangeKey:liveReservationCalendarRange().key,calendarServerTime:'${now}'});
          syncAuthState(state);render();writePageHistory(historyRouteSnapshot(),'replace');
        },
        create:()=>openLiveReservationCreate('${room.id}',document.activeElement,{checkInAt:'2026-12-12T16:00',checkOutAt:'2026-12-13T11:00'}),
        open:()=>openLiveReservationDetail('${base.id}'),
        review:()=>openLiveReservationCancelReview('${base.id}',5),
        send:()=>cancelLiveReservation('${base.id}',5),
        drop:key=>delete liveReservationById('${base.id}')[key],
        change:()=>LIVE_RUNTIME.authGeneration++,
        current:()=>{const s=state.remote.reservations;return {row:liveReservationById('${base.id}'),calendar:s.calendarItems[0],error:s.mutationError?.code,uncertain:!!uncertainLiveMutation,busy:s.cancelInFlight||s.cancelChecking,bookability:s.bookabilityCache?.size}},
        settled:()=>!qa.current().busy&&state.remote.reservations.status==='ready'&&state.remote.reservations.calendarStatus==='ready'&&state.remote.roomProjection?.status==='ready'
      };`;
const browser = await chromium.launch({ headless: true, ...(process.env.RMS_QA_CHROMIUM_EXECUTABLE ? { executablePath: process.env.RMS_QA_CHROMIUM_EXECUTABLE } : {}) });
const page = await browser.newPage({ locale: 'ko-KR', serviceWorkers: 'block', reducedMotion: 'reduce' });
page.setDefaultTimeout(8_000);
await page.clock.setFixedTime(new Date(now));
let server, nextDetail, hold, outcome;
const writes = [], reads = [], errors = [];
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => { if (['warning','error'].includes(m.type()) && !m.text().startsWith('Failed to load resource:')) errors.push(m.text()); });
await page.route('**/*', async route => {
  const req = route.request(), url = new URL(req.url());
  assert.equal(url.origin, origin);
  if (url.pathname === '/index.html') return route.fulfill({ contentType: 'text/html', body: source.replace(boot, setup) });
  if (!url.pathname.startsWith('/qa-api/')) return route.fulfill({ status: 204 });
  const path = url.pathname.slice(7), json = (value, status = 200) => route.fulfill({ json: value, status });
  if (req.method() === 'POST') {
    const body = req.postDataJSON();
    if (path === '/v1/reservations/bookability/preview') return json({ preview: { ...body, candidates: [{ roomId: room.id, roomStateVersion: 3, intervalBookable: true, checkInReady: true, reasonCodes: [] }] } });
    assert.equal(path, detail + '/cancel');
    const key = req.headers()['idempotency-key'];
    assert.ok(key);assert.equal(req.headers().authorization, 'Bearer synthetic-access');
    assert.deepEqual(body, { expectedVersion: 5, reasonCode: 'GUEST_REQUEST' });
    writes.push({ key, body });
    if (outcome === 'network') return route.abort();
    if (outcome === 'invalid') return json({ reservation: base });
    if (outcome) return json({ error: { code: outcome.code }, requestId: 'qa-' + outcome.status }, outcome.status);
    server = { ...base, status: 'cancelled', version: 6, cancelledAt: now };
    return json({ reservation: server });
  }
  assert.equal(req.method(), 'GET');
  reads.push(path + (url.searchParams.has('from') ? ':calendar' : url.searchParams.has('serviceDate') ? ':date' : ''));
  if (path === detail) {
    const reservation = { ...(nextDetail || server), guestName };
    nextDetail = null;
    if (hold) { const gate = hold;hold = null;gate.started();await gate.wait; }
    return json({ reservation });
  }
  if (path === '/v1/reservations') return json({ reservations: [server], serverTime: now });
  if (path === '/v1/rooms') return json({ rooms: [room] });
  if (path === '/v1/assignments') return json({ assignments: [] });
  if (path === '/v1/assignments/commit-impact') return json({ impact: { serviceDate: today, committableDrafts: [], blockedDrafts: [], remainingUnassignedTargets: [] } });
  if (path === '/v1/inspections') return json({ submissions: [] });
  if (path === '/v1/assignment-change-requests') return json({ requests: [] });
  if (path === '/v1/notifications/unread-count') return json({ unreadCount: 0 });
  errors.push('Unexpected read ' + path);return json({}, 404);
});
const action = name => page.locator('[data-action="' + name + '"]:visible').first();
const review = action('live-reservation-cancel-review'), confirm = action('confirm-live-reservation-cancel');
const get = () => page.evaluate(() => qa.current());
const reset = async () => {
  server = { ...base };nextDetail = null;outcome = null;reads.length = writes.length = 0;
  await page.evaluate(row => qa.setup(row), server);
};
const settle = async () => { await page.waitForFunction(() => qa.settled());return get(); };
const assertRefresh = () => {
  for (const key of [detail, '/v1/reservations', '/v1/reservations:calendar', '/v1/rooms:date']) assert.ok(reads.includes(key), key);
  assert.equal(reads.filter(key=>key==='/v1/rooms'||key==='/v1/rooms:date').length,1,'One dated request refreshes both room models');
};
function pauseDetail() {
  let started, release;
  const start = new Promise(resolve => { started = resolve; });
  hold = { started, wait: new Promise(resolve => { release = resolve; }) };
  return { start, release };
}
try {
  await page.goto(origin + '/index.html');
  await reset();await page.evaluate(()=>qa.create());
  await page.locator('#live-reservation-type').selectOption('day_use');
  assert.equal(await page.locator('#live-reservation-checkin').inputValue(),'2026-12-12T13:00');
  assert.equal(await page.locator('#live-reservation-checkout').inputValue(),'2026-12-12T17:00');
  await page.locator('#live-reservation-type').selectOption('long_stay');
  assert.equal(await page.locator('#live-reservation-checkout').inputValue(),'');
  await page.keyboard.press('Escape');
  for (const width of [360, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });await reset();
    nextDetail = { ...base, actualCheckInAt: undefined };
    await page.evaluate(() => qa.open());
    assert.ok(await page.locator('#live-reservation-type').isDisabled());
    assert.equal(await page.locator('#live-reservation-guests').inputValue(),'2');
    assert.ok(await page.locator('.modal').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
    assert.equal(reads.filter(path => path === detail).length, 2);
    await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
    await review.focus();assert(await review.evaluate(button=>button===document.activeElement));await review.press('Enter');
    await confirm.waitFor();assert.equal(await confirm.innerText(), '예약 취소');
    assert.match(await page.locator('.modal').innerText(), /같은 객실의 다른 예약/);
    await page.waitForFunction(() => document.querySelector('.modal').contains(document.activeElement));assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.keyboard.press('Escape');await confirm.waitFor({ state: 'hidden' });
    assert.equal(writes.length, 0);
  }
  await reset();await page.evaluate(() => qa.open());
  server = { ...base, actualCheckInAt: now, version: 6 };
  await page.evaluate(() => {qa.drop('actualCheckInAt');return qa.open();});
  assert.equal(reads.filter(path => path === detail).length, 2);
  assert.equal(await review.count(), 0);
  await reset();delete server.actualCheckoutAt;await page.evaluate(() => qa.open());
  assert.equal(reads.filter(path => path === detail).length, 2);
  assert.equal(await review.count(), 0);assert.match(await page.locator('.modal').innerText(), /실제 입실·퇴실 기록을 확인하지 못했습니다/);
  for (const step of ['review', 'send']) {
    await reset();delete server.actualCheckInAt;
    await page.evaluate(step => {qa.drop('actualCheckInAt');return qa[step]();}, step);
    assert.equal(reads.filter(path => path === detail).length, 1);
    assert.equal(await confirm.count(), 0);assert.equal(writes.length, 0);
    assert.match(await page.locator('#toast-region').innerText(), /실제 입실·퇴실 기록을 확인하지 못했습니다/);
  }
  await reset();await page.evaluate(() => qa.open());
  await page.evaluate(() => qa.drop('actualCheckoutAt'));await review.click();await confirm.waitFor();
  assert.equal(reads.filter(path => path === detail).length, 2);
  server = { ...base, actualCheckInAt: now, version: 6 };
  await page.evaluate(() => qa.drop('actualCheckInAt'));await confirm.click();
  await page.waitForFunction(() => qa.current().row.version === 6);
  assert.equal(writes.length, 0);assert.ok(!('guestName' in (await get()).row));
  for (const state of [{ actualCheckInAt: now }, { actualCheckoutAt: now }, { version: 6 }, { status: 'checked_out' }, { status: 'cancelled' }]) {
    await reset();await page.evaluate(() => qa.review());
    server = { ...base, ...state };await page.evaluate(() => {qa.drop('actualCheckoutAt');return qa.send();});
    assert.equal(writes.length, 0);assert.equal(await confirm.count(), 0);
  }
  for (const invalidate of ['close', 'session']) {
    await reset();await page.evaluate(() => qa.review());
    const gate = pauseDetail(), pending = page.evaluate(() => {qa.drop('actualCheckInAt');return qa.send();});
    await gate.start;
    if (invalidate === 'close') await page.keyboard.press('Escape');else await page.evaluate(() => qa.change());
    gate.release();await pending;assert.equal(writes.length, 0);
  }
  for (const code of ['STALE_VERSION','RESERVATION_CANCELLATION_NOT_ALLOWED','CLEANING_WORKFLOW_CANCEL_CONFLICT','VALIDATION_ERROR']) {
    await reset();outcome = { code, status: code === 'VALIDATION_ERROR' ? 422 : 409 };
    server = { ...base, version: 6, actualCheckInAt: code === 'RESERVATION_CANCELLATION_NOT_ALLOWED' ? now : null };
    await page.evaluate(() => qa.send());
    const result = await settle();assertRefresh();
    const copy = await page.locator('#toast-region').innerText();
    if (code === 'RESERVATION_CANCELLATION_NOT_ALLOWED') assert.match(copy, /현재 예약 상태에서는 취소할 수 없습니다/);
    if (code === 'STALE_VERSION') assert.match(copy, /최신/);
    if (code === 'CLEANING_WORKFLOW_CANCEL_CONFLICT') assert.match(copy, /청소 업무/);
    assert.equal(result.error, code);assert.equal(result.uncertain, false);
    assert.equal(result.row.version, 6);assert.equal(result.row._syncState, undefined);assert.equal(result.calendar.version, 6);
    assert.equal(writes.length, 1);
    if (code === 'CLEANING_WORKFLOW_CANCEL_CONFLICT') assert.ok(reads.includes('/v1/inspections'));
  }
  for (const status of [401, 403]) {
    await reset();outcome = { status, code: 'HTTP_' + status };
    await page.evaluate(() => qa.send());
    assert.equal((await get()).error, outcome.code);
    assert.equal(reads.includes(detail), false, 'Denied cancellations must not load private details');
  }
  for (const failure of ['network','invalid',{ status: 503, code: 'UNAVAILABLE' }]) {
    await reset();outcome = failure;
    // A lost response can hide a committed cancellation. Its receipt must still reuse the original key.
    if (failure.status === 503) server = { ...base, status: 'cancelled', version: 6, cancelledAt: now };
    // Keep a stale detail response pending while the operator explicitly confirms the result.
    const gate = pauseDetail();
    await page.evaluate(() => Promise.all([qa.send(),qa.send()]));await gate.start;
    assert.equal((await settle()).uncertain, true);assertRefresh();assert.equal(writes.length, 1);
    if (failure.status === 503) assert.equal((await get()).row.status, 'cancelled');
    await page.evaluate(() => qa.send());assert.equal(writes.length, 1);
    outcome = null;await action('confirm-uncertain-live-mutation').click();
    await page.waitForFunction(() => !qa.current().uncertain);await settle();
    gate.release();await page.waitForLoadState('networkidle');
    assert.equal(writes.length, 2);assert.deepEqual(writes[0], writes[1]);
    const result = await get();
    assert.equal(result.row.status, 'cancelled');assert.equal(result.calendar.status, 'cancelled');assert.equal(result.bookability, 0);
    assert.ok(!JSON.stringify(result).includes(guestName));
  }
  await reset();outcome = 'network';await page.evaluate(() => qa.send());await settle();
  reads.length = 0;
  outcome = { status: 409, code: 'CLEANING_WORKFLOW_CANCEL_CONFLICT' };
  await action('confirm-uncertain-live-mutation').click();
  await page.waitForFunction(() => !qa.current().uncertain);await settle();
  assert.deepEqual(writes[0], writes[1]);assertRefresh();assert.ok(reads.includes('/v1/inspections'));
  assert.equal((await get()).error, outcome.code);
  assert.ok(!await page.evaluate(name => JSON.stringify([localStorage, sessionStorage, location.href, history.state]).includes(name), guestName));
  assert.deepEqual(errors, []);
  console.log('PASS: cancellation actuals, 4 widths, keyboard, stale reads, 409/422 refresh, explicit same-key replay after network/invalid/503.');
} finally { await browser.close(); }
