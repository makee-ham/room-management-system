#!/usr/bin/env node
import assert from 'node:assert/strict';
import { mkdir, readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');
const origin = 'http://127.0.0.1:4184';
const evidence = process.env.RMS_QA_EVIDENCE || 'WIREFRAME/QA/screenshots';
const id = n => `84000000-0000-4000-8000-${String(n).padStart(12, '0')}`;
const now = '2026-12-09T12:00:00+09:00';
const today = '2026-12-09';
const expires = '2026-12-10T12:00:00+09:00';
const room = { id: id(1), roomNumber: '0101', serviceDate: today, roomTypeCode: 'standard', roomTypeName: '스탠다드 더블 로프트', elevatorZone: 'A', stateVersion: 3, initialReadinessStatus: 'NEEDS_CONFIRMATION', occupied: false, allocationBlocked: false, allocationReady: false, cleaningRequired: false, reservationPhase: 'none', projectionMode: 'LIVE', pinSyncStatus: 'verified', candleCount: 0, readinessReasonCodes: [], arrival: { status: 'NONE' } };
const reservation = { id: id(2), roomId: room.id, status: 'active', actualCheckInAt: null, actualCheckoutAt: null, checkInAt: '2026-12-09T10:00:00+09:00', checkOutAt: '2026-12-10T11:00:00+09:00', guestCount: 2, version: 5, reservationType: 'standard' };
const complaint = { id: id(3), maidProfileId: id(4), category: 'manual_penalty', reason: '합성 확인 자료', status: 'decided', version: 4, maidResponse: null, currentDecision: { penaltyScore: 1, finding: 'confirmed' }, administrativeCloseEligibleReasonCode: 'MAID_DEPARTED' };
const target = { cleaningTargetId: id(5), targetAssignmentVersion: 4, roomId: room.id, roomNumber: room.roomNumber, roomTypeCode: 'standard', roomTypeName: room.roomTypeName, cleaningKind: 'reclean', sourceKind: 'inspection_reclean', feeSnapshot: 0, recleanAssignmentBlockReason: 'RECLEAN_WINDOW_NOT_AVAILABLE', serviceDate: today };
const attempt = { attemptId: id(6), cleaningTargetId: target.cleaningTargetId, maidProfileId: id(11), assignmentId: id(7), assignmentRevision: 3, executionVersion: 2, status: 'field_completed', startedAt: '2026-12-09T10:00:00+09:00', fieldCompletedAt: now, endedAt: null, effectiveAt: now, recordedAt: now, instructionMemo: null };
const grant = { attemptId: attempt.attemptId, assignmentId: attempt.assignmentId, assignmentRevision: attempt.assignmentRevision, capabilityId: id(15), expiresAt: expires, revokedAt: null };
const previousCompletion = '2026-12-01T15:05:00Z';
const replacement = { ...target, cleaningTargetId: id(12), targetAssignmentVersion: 1, sourceKind: 'manual_room_request', cleaningKind: 'additional', recleanAssignmentBlockReason: null, feeSnapshot: 30000 };
const slotId = id(8), photoId = id(9), operationId = id(10);
const source = await readFile('WIREFRAME/index.html', 'utf8');
const boot = '      void bootApplication();';
assert.equal(source.split(boot).length, 2);
const setup = `      window.qa={setup(kind){
        LIVE_RUNTIME.authGeneration++;LIVE_RUNTIME.mode='live';LIVE_RUNTIME.status='ready';
        LIVE_RUNTIME.config={apiBaseUrl:'${origin}/qa-api',featureFlags:{optionalCleaningWorkflow:true,assignmentPlanningDate:true,photoUploadBatch:false,photoThumbnails:false,roomPinTransfer:false}};
        state.remote=initialRemoteState();state.role=kind==='limited'?'maid':'admin';state.liveView=kind==='complaint'?'maids':kind==='reclean'?'cleaning':'rooms';state.cleaningTab='assignment-today';state.adminMaidTab='complaints';state.detail=null;rawCloseModal();
        state.remote.auth={...state.remote.auth,status:'authenticated',user:{profileId:'${id(11)}',role:state.role,displayName:'합성 계정',mustChangePassword:false},session:{accessToken:'synthetic-access',expiresAt:Date.now()+3600000}};
        for(const name of ['rooms','accounts','roomTypes','reservations','notifications','availability','complaints'])Object.assign(state.remote[name],{status:'ready',lastSuccessAt:new Date().toISOString()});
        const room=${JSON.stringify(room)};if(kind==='pin')room.pinSyncStatus='mismatch';
        state.remote.rooms.items=[room];state.remote.reservations.items=[${JSON.stringify(reservation)}];
        liveRoomDetail=kind==='readiness'||kind==='pin'?room:null;
        const cleaning=cleaningState();Object.assign(cleaning,{status:'ready',serviceDate:'${today}',commitImpactStatus:'ready',commitImpact:{remainingUnassignedTargets:[${JSON.stringify(target)}],committableDrafts:[],blockedDrafts:[]}});
        if(kind==='complaint')state.remote.complaints.detail={item:${JSON.stringify(complaint)},history:[]};
        syncAuthState(state);render();writePageHistory(historyRouteSnapshot(),'replace');if(kind==='limited')enterLimitedSession({code:'ACCOUNT_INACTIVE'});
      },cancel:()=>openLiveReservationCancelReview('${reservation.id}',5),
      cancelAllowed:row=>liveReservationCanCancel(row),export:()=>openLiveRoomExport(),
      pinRecovery:()=>openLivePinRecovery('${room.id}'),
      maidCurrent:async()=>{state.role='maid';state.remote.auth.user.role='maid';state.liveView='my';const slice=cleaningState();slice.serviceDate='${today}';await loadLiveMaidCleaning({quiet:true,recheck:false});render();return slice.assignments.map(row=>({targetId:row.cleaningTargetId,planningDate:row.planningDate}));}
      };`;

await mkdir(evidence, { recursive: true });
const browser = await chromium.launch({ headless: true, ...(process.env.RMS_QA_CHROMIUM_EXECUTABLE ? { executablePath: process.env.RMS_QA_CHROMIUM_EXECUTABLE } : {}) });
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: 'ko-KR', serviceWorkers: 'block', reducedMotion: 'reduce' });
const page = await context.newPage();
page.setDefaultTimeout(8_000);
const errors = [], warnings = [], mutations = [], requests = [];
page.on('pageerror', error => errors.push(error.message));
page.on('console', message => { if (['warning', 'error'].includes(message.type()) && !message.text().startsWith('Failed to load resource:')) warnings.push(message.text()); });
await page.clock.setFixedTime(new Date(now));
let approvedMaid = false, verified = false, submitted = false, confirmed = false, closed = false, recovered = false, syncCount = 0, grantKind = 'upload_submit';
function limitedFixture() {
  const evidence = grantKind === 'evidence_upload', field = grantKind === 'finish_current';
  const profileStatus = field ? 'deactivation_pending' : 'upload_only';
  const scopedAttempt = { ...attempt, status: field ? 'in_progress' : evidence ? 'interrupted' : 'field_completed', fieldCompletedAt: field ? null : now, endedAt: evidence ? now : null };
  const capability = { ...grant, kind: grantKind, issuedAt: field ? '2026-12-09T11:00:00+09:00' : now, expiresAt: field ? '2026-12-09T13:00:00+09:00' : expires, allowedActions: field ? ['complete_field_work'] : evidence ? ['upload_evidence', 'validate_evidence'] : ['upload_evidence', 'validate_evidence', 'submit'] };
  return { profileStatus, attempt: scopedAttempt, capability, ...(grantKind === 'upload_submit' ? { submissionRevision: 7 } : {}) };
}
const action = name => page.locator(`[data-action="${name}"]:visible`).first();
function respond(route, value, status = 200) { return route.fulfill({ status, json: value }); }
await page.route('**/*', async route => {
  const request = route.request(), url = new URL(request.url()), path = url.pathname;
  assert.equal(url.origin, origin, 'no external requests');
  if (path === '/index.html') return route.fulfill({ contentType: 'text/html', body: source.replace(boot, setup) });
  if (!path.startsWith('/qa-api/')) return route.fulfill({ status: 204 });
  const api = path.slice(7), method = request.method();
  requests.push(api);
  if (method === 'POST' && api === '/v1/attempts/current/batch') return respond(route, { items: approvedMaid ? [{ assignmentId: attempt.assignmentId, assignmentRevision: 3, attempt: { attemptId: attempt.attemptId, status: 'approved', executionVersion: 3, startedAt: '2026-12-01T14:30:00Z', fieldCompletedAt: previousCompletion } }] : [] });
  if (method === 'POST') {
    const contentType = request.headers()['content-type'] || '';
    const binary = contentType.startsWith('image/');
    const body = binary ? null : request.postDataJSON();
    mutations.push({ api, body, binary, key: request.headers()['idempotency-key'] });
    if (api.endsWith('/initial-readiness/confirm')) { confirmed = true; return respond(route, { confirmation: { roomId: room.id, roomStateVersion: 4, confirmedAt: now } }); }
    if (api.endsWith('/cancel')) return respond(route, { reservation: { ...reservation, status: 'cancelled', version: 6 } });
    if (api.endsWith('/administrative-close')) { closed = true; return respond(route, { complaint: complaintRecord() }); }
    if (api.endsWith('/reclean-recovery')) { recovered = true; return respond(route, { recovery: { action: body.action, cleaningTargetId: target.cleaningTargetId, replacementTargetId: body.action === 'resume_original' ? null : id(12), targetAssignmentVersion: body.action === 'resume_original' ? 5 : 1, availableFrom: now, dueAt: null } }); }
    if (api.endsWith('/full-resync')) return respond(route, { sync: { status: 'pending', roomCount: body.mode === 'full' ? 121 : syncCount, version: 4 } }, 202);
    if (api.endsWith('/pin-changes/prepare')) return respond(route, { change: { roomId: room.id, leaseId: id(13), status: 'prepared', currentPinVersion: 7, proposedPinVersion: 8, expiresAt: expires } });
    if (api.endsWith('/' + id(13) + '/confirm')) return respond(route, { change: { roomId: room.id, leaseId: id(13), status: 'confirmed', pinVersion: 8, confirmedAt: now } });
    if (api.endsWith('/upload')) { verified = true; return respond(route, { operationId, status: 'accepted', photoId, photoVersion: 1, itemRevision: 1, collectionRevision: 1 }); }
    if (api.endsWith('/submissions')) { submitted = true; return respond(route, { submission: { id: id(14), attemptId: attempt.attemptId, currentRevision: 8 } }, 201); }
    throw new Error(`Unexpected synthetic POST ${api}`);
  }
  if (api === '/v1/rooms') return respond(route, { rooms: [{ ...room, ...(confirmed ? { stateVersion: 4, initialReadinessStatus: 'CONFIRMED', allocationReady: true } : {}) }] });
  if (api === '/v1/rooms/' + room.id + '/readiness-resolution') return respond(route, { resolution: { roomId: room.id, roomStateVersion: confirmed ? 4 : 3, evaluatedAt: now, initialReadinessStatus: confirmed ? 'CONFIRMED' : 'NEEDS_CONFIRMATION', fieldReadinessStatus: 'NOT_APPLICABLE', readinessReasonCodes: confirmed ? [] : ['CLEANING_REQUIRED'], allowedActions: confirmed ? [] : ['CONFIRM_INITIAL_READINESS'], activeCleaningTargetIds: [] } });
  if (api.startsWith('/v1/rooms/' + room.id + '/')) return respond(route, api.endsWith('/pin-recovery') ? { recovery: { roomId: room.id, recoveryState: 'unresolved', pinVersion: 7, allowedActions: [] } } : { roomId: room.id, roomStateVersion: 4, items: [], nextCursor: null });
  if (api === '/v1/room-pin-sheet-sync/status') return respond(route, { sync: { pending: 0, failed: 0, operatorBlocked: 0, version: 3 } });
  if (api === '/v1/reservations') return respond(route, { reservations: [] });
  if (api === '/v1/complaints') return respond(route, { complaints: [complaintRecord()], nextCursor: null });
  if (api === '/v1/complaints/' + complaint.id) return respond(route, { complaint: complaintRecord() });
  if (api.endsWith('/history')) return respond(route, { events: closed ? [{ eventType: 'closed', administrativeCloseReasonCode: 'MAID_DEPARTED', occurredAt: now }] : [], nextCursor: null });
  if (api.endsWith('/commit-impact')) return respond(route, { impact: { remainingUnassignedTargets: recovered ? [replacement] : [target], committableDrafts: [], blockedDrafts: [], impactFingerprint: 'a'.repeat(64) } });
  if (api === '/v1/assignments') return respond(route, { assignments: approvedMaid ? [{ ...target, assignmentId: attempt.assignmentId, maidProfileId: id(11), isCurrent: true, revision: 3, notifiedAt: now, planningDate: '2026-12-02', serviceDate: '2026-12-02', targetStatus: 'approved', attemptStatus: 'approved', submissionStatus: 'approved', recleanAssignmentBlockReason: null }] : [] });
  if (api === '/v1/limited/attempts') {
    const fixture = limitedFixture();
    const { attemptId, assignmentId, assignmentRevision, status, executionVersion } = fixture.attempt;
    const { kind, allowedActions, issuedAt, expiresAt } = fixture.capability;
    return respond(route, { profileStatus: fixture.profileStatus, evaluatedAt: now, items: submitted ? [] : [{ attemptId, assignmentId, assignmentRevision, status, executionVersion, kind, allowedActions, issuedAt, expiresAt }] });
  }
  if (api === '/v1/limited/attempts/' + attempt.attemptId) return respond(route, limitedFixture());
  if (api === '/v1/cleaning-history') return respond(route, { items: url.searchParams.get('date') === '2026-12-02' ? [{ attemptId: attempt.attemptId, submissionId: id(16), roomId: room.id, roomNumber: room.roomNumber, cleaningType: 'reclean', fieldCompletedAt: previousCompletion, photos: [] }] : [], nextCursor: null });
  if (api.endsWith('/photo-slots')) {
    const photoItemId = mutations.findLast(row => row.binary)?.api.split('/').at(-2);
    return respond(route, { ...attempt, slots: [{ slotId, slotKey: 'cleaning-proof', required: true, maxPhotos: 20, collectionRevision: verified ? 1 : 0, uploadStatus: verified ? 'verified' : 'empty', photos: verified ? [{ photoItemId, photoId, photoVersion: 1, itemRevision: 1, uploadStatus: 'verified', mediaAvailability: 'available' }] : [] }] });
  }
  return respond(route, { items: [], requests: [], submissions: [], accounts: [], candidates: [], availability: [], notifications: [], unreadCount: 0, nextCursor: null });
});
function complaintRecord() { return closed ? { ...complaint, status: 'closed', version: 5, administrativeCloseEligibleReasonCode: undefined, administrativeClosure: { reasonCode: 'MAID_DEPARTED', occurredAt: now, actorProfileId: id(11) } } : complaint; }
async function setupView(name) { await page.evaluate(name => qa.setup(name), name); }
async function checkWidths(name, capture = false) {
  for (const width of [360, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${name}/${width} horizontal overflow`);
    const actions = page.locator('[role=dialog] button:visible');
    assert(await actions.evaluateAll(buttons => buttons.every(button => button.textContent.trim() || button.getAttribute('aria-label'))), `${name}/${width} missing accessible name`);
    if (capture && [390, 1440].includes(width)) await page.screenshot({ path: `${evidence}/unified-${name}-${width}.png` });
  }
}
async function confirm(name) { await action(name).click(); await page.locator('[role=dialog]').waitFor({ state: 'hidden' }); }
function lastMutation(expectedPath, expectedBody) {
  const command = mutations.at(-1);
  assert(command.api.endsWith(expectedPath), command.api);
  assert.deepEqual(command.body, expectedBody);assert.match(command.key, /^[\w-]{8,128}$/);
}
try {
  await page.goto(origin + '/index.html');
  await setupView('readiness');
  await action('live-initial-readiness-review').click();
  await checkWidths('readiness', true);
  await page.keyboard.press('Escape');
  await page.locator('[role=dialog]').waitFor({ state: 'hidden' });
  await page.waitForFunction(() => document.activeElement.dataset.action === 'live-initial-readiness-review');
  await action('live-initial-readiness-review').click();await confirm('live-connection-confirm');
  lastMutation('/initial-readiness/confirm', { expectedRoomVersion: 3, confirmed: true });
  await action('live-initial-readiness-review').waitFor({ state: 'hidden' });
  await setupView('export');
  assert.equal(await page.evaluate(row => qa.cancelAllowed(row), reservation), true);
  assert.equal(await page.evaluate(row => qa.cancelAllowed(row), { ...reservation, actualCheckInAt: now }), false);
  assert.equal(await page.evaluate(row => qa.cancelAllowed(row), { ...reservation, actualCheckoutAt: now }), false);
  await page.evaluate(() => qa.cancel());await confirm('confirm-live-reservation-cancel');
  lastMutation('/cancel', { expectedVersion: 5, reasonCode: 'GUEST_REQUEST' });

  await setupView('reclean');await action('cleaning-reclean-recovery-review').click();
  await checkWidths('reclean', true);
  await page.locator('#live-reclean-recovery-mode').selectOption('MAID_INJURED');await confirm('cleaning-reclean-recovery-submit');
  lastMutation('/reclean-recovery', { action: 'replace_unavailable', expectedAssignmentVersion: 4, reasonCode: 'MAID_INJURED' });
  await action('cleaning-reclean-recovery-review').waitFor({ state: 'hidden' });
  await page.locator('[data-control="live-assignment-maid"][data-target="' + replacement.cleaningTargetId + '"]').first().waitFor();

  await setupView('complaint');await action('live-complaint-admin-close-review').click();
  await checkWidths('complaint');await confirm('live-complaint-admin-close');
  lastMutation('/administrative-close', { expectedVersion: 4, reasonCode: 'MAID_DEPARTED' });
  await page.getByText('메이드 응답 없이 종결', { exact: false }).first().waitFor();

  await setupView('export');await page.evaluate(() => qa.export());await action('live-pin-sheet-review').click();await confirm('live-connection-confirm');
  lastMutation('/full-resync', { expectedVersion: 3 });await page.locator('#toast-region').getByText('시트에 반영할 변경이 없습니다.').waitFor();
  await page.evaluate(() => qa.export());await page.getByText('비밀번호 시트 복구', { exact: true }).click();
  await page.locator('[data-mode="full"][data-action="live-pin-sheet-review"]').click();await confirm('live-connection-confirm');
  lastMutation('/full-resync', { expectedVersion: 3, mode: 'full' });
  syncCount = 2;
  await page.evaluate(() => qa.export());await action('live-pin-sheet-review').click();await confirm('live-connection-confirm');
  await page.locator('#toast-region').getByText('2개 객실 업데이트를 접수했습니다.', { exact: false }).waitFor();

  await setupView('pin');await page.evaluate(() => qa.pinRecovery());await action('live-recovery-submit').click();
  await page.locator('#live-room-pin-digits').fill('1111');await action('live-pin-prepare').click();
  await action('live-pin-confirm').waitFor();assert.equal(await action('live-pin-rollback').count(), 0);assert(!requests.some(path => path.endsWith('/pin/reveal')));
  lastMutation('/pin-changes/prepare', { pinDigits: '1111', expectedPinVersion: 7, reasonCode: 'ADMIN_PHYSICAL_CHANGE' });
  await confirm('live-pin-confirm');lastMutation(`/${id(13)}/confirm`, { expectedPinVersion: 7 });

  await setupView('limited');await action('limited-detail').click();
  const submit = action('limited-submit');await submit.waitFor();assert(await submit.isDisabled());
  const jpeg = await page.screenshot({ type: 'jpeg' });
  await page.locator('input[data-limited-upload]').setInputFiles({ name: 'synthetic.jpg', mimeType: 'image/jpeg', buffer: jpeg });
  await page.getByText('청소 인증 사진 · 1장 저장 · 필수').waitFor();
  const upload = mutations.at(-1);assert(upload.binary && upload.api.includes('/photos/'));assert(upload.key);
  await checkWidths('limited', true);
  await page.locator('#limited-candle-count').fill('0');await submit.click();
  await page.getByRole('status').filter({ hasText: '검수 요청을 제출했습니다.' }).waitFor();
  const submission = mutations.at(-1);assert(submission.api.endsWith('/submissions'));assert.equal(submission.body.expectedRevision, 7);assert.equal(submission.body.candleCount, 0);assert(submission.key);
  submitted = false;grantKind = 'evidence_upload';verified = false;await setupView('limited');await action('limited-detail').click();
  await page.locator('input[data-limited-upload]').setInputFiles({ name: 'synthetic.jpg', mimeType: 'image/jpeg', buffer: jpeg });
  await page.getByText('청소 인증 사진 · 1장 저장 · 필수').waitFor();
  assert.equal(await page.locator('[data-action="limited-submit"], [data-action="limited-complete"]').count(), 0);
  grantKind = 'finish_current';await setupView('limited');await action('limited-detail').click();
  await action('limited-complete').waitFor();
  assert.equal(await page.locator('[data-limited-upload], [data-action="limited-submit"]').count(), 0);
  await setupView('export');approvedMaid = true;
  assert.deepEqual(await page.evaluate(() => qa.maidCurrent()), [{ targetId: target.cleaningTargetId, planningDate: '2026-12-02' }]);
  await action('cleaning-maid-room-toggle').click();
  await page.getByText('완료 기록을 찾지 못했습니다.', { exact: false }).waitFor({ state: 'hidden' });
  await page.getByText('제출 내역 보기', { exact: true }).waitFor();
  assert.deepEqual(errors, []);assert.deepEqual(warnings, []);
  console.log('PASS: initial readiness, late unentered cancel, reclean recovery, administrative closure, incremental/full PIN sheet, unresolved PIN lease, limited photo/upload CAS submission, cross-date approved reclean, 360/390/768/1440px.');
} catch (error) {
  console.error({ errors, warnings, requests, main: (await page.locator('#app').innerText()).slice(0,500), dialog: await page.locator('#modal-root').innerText(), toast: await page.locator('#toast-region').innerText() });
  throw error;
} finally { await browser.close(); }
