// Isolated requests exercise the same preview and save handlers as the admin screen.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../WIREFRAME/index.html', import.meta.url), 'utf8');
function sourceBetween(start, end) {
  const first = html.indexOf(start);
  const last = html.indexOf(end, first);
  assert(first >= 0 && last > first, start);
  return html.slice(first, last);
}

const today = '2026-12-04';
const tomorrow = '2026-12-05';
const requests = [];
const saved = [];
const message = [];
let slice = reset(today);
function reset(date) {
  return { serviceDate: date, loadRevision: 1, previewStrategy: 'balanced_zone_fee', previewRequest: null,
    preview: null, busy: false, error: null, assignments: [], manualEdits: new Map(),
    draftSaveResults: new Map(), draftIdempotencyKeys: new Map(), commitImpact: { committableDrafts: [] } };
}
function answer(request, maid, date = request.body.serviceDate) {
  request.resolve({data: {serviceDate: date, inputFingerprint: 'fingerprint-' + maid,
    proposedAssignments: [{roomId: 'room', cleaningTargetId: 'target', maidProfileId: maid,
      expectedAssignmentVersion: 2, proposedSequenceNumber: 1}]}});
}
class FixtureError extends Error {
  constructor(text, details) { super(text); Object.assign(this, details); }
}
const runtime = {authGeneration: 1};
const bindings = {
  LIVE_RUNTIME: runtime, cleaningState: () => slice, cleaningActor: role => role !== 'maid',
  document: {activeElement: null}, render() {}, toast: text => message.push(text),
  apiErrorCopy: error => error.message, uncertainLiveMutation: null, noticeLiveOperationalDay: () => false,
  ApiRequestError: FixtureError, liveInstructionEdit: () => null,
  liveAssignmentRows: () => slice.preview?.proposedAssignments || [], liveAssignmentRoomsCanSave: () => true,
  apiRequest(path, {method, body}) {
    assert.equal(method, 'POST');
    assert.equal(path, '/v1/assignments/preview');
    const pending = Promise.withResolvers();
    requests.push({...pending, body});
    return pending.promise;
  },
  async saveLiveAssignmentDraftRows(rows) {
    saved.push(...rows.map(row => row.maidProfileId));
    for (const row of rows) slice.draftSaveResults.set(row.cleaningTargetId, {status: 'success'});
  },
};
const api = vm.runInNewContext([
  sourceBetween('const ASSIGNMENT_STRATEGIES =', 'function renderLiveRandomAssignmentCard'),
  sourceBetween('function assignmentRoomConflicts(', 'function liveAssignmentRoomsCanSave('),
  sourceBetween('async function previewLiveAssignments(', 'function demoInstructionEditor('),
  sourceBetween('async function saveAndNotifyLiveAssignments(', 'function openLiveAssignmentManagement('),
  sourceBetween('function resetLiveCleaningDate(', "document.addEventListener('change',event=>"),
  '({preview:previewLiveAssignments, save:saveAndNotifyLiveAssignments, date:resetLiveCleaningDate})',
].join('\n'), bindings);
const payloads = () => requests.map(r => ({...r.body}));

// Three requests for the same date, including an A→B→A transition. Only the last A owns the state.
const first = api.preview();
const second = api.preview('fee_balance');
const third = api.preview('balanced_zone_fee');
assert.deepEqual(payloads(), ['balanced_zone_fee','fee_balance','balanced_zone_fee'].map(strategy => ({serviceDate:today,strategy})));
await api.save();
assert.deepEqual(saved, []);
answer(requests[0], 'old-proximity');
await first;
assert.equal(slice.busy, true);
assert.equal(slice.preview, null);
answer(requests[2], 'new-proximity');
await third;
requests[1].reject(new Error('stale fee failure'));
await second;
assert.equal(slice.error, null);
assert.equal(slice.preview.proposedAssignments[0].maidProfileId, 'new-proximity');
assert.equal(message.length, 0);

// Changing the strategy drops unsaved auto suggestions immediately and can save only the newly reviewed rows.
const nearby=api.preview('proximity');
assert.deepEqual({...requests.at(-1).body},{serviceDate:today,strategy:'proximity'});
answer(requests.at(-1),'nearby');
await nearby;
const countRequest = api.preview('room_count_balance');
assert.equal(slice.preview, null);
await api.save();
assert.deepEqual(saved, []);
answer(requests.at(-1), 'count-recommendation');
await countRequest;
assert.deepEqual({...requests.at(-1).body}, {serviceDate:today,strategy:'room_count_balance'});
assert.equal(saved.length, 0);
await api.save();
assert.deepEqual(saved, ['count-recommendation']);

// Switching days releases an in-flight read; its failure must not unlock or overwrite tomorrow's new read.
const previousDay = api.preview('fee_balance');
const previous = requests.at(-1);
api.date(tomorrow);
assert.equal(slice.previewStrategy, 'balanced_zone_fee');
assert.equal(slice.busy, false);
const nextDay = api.preview('fee_balance');
previous.reject(new Error('old day failure'));
await previousDay;
assert.equal(slice.busy, true);
assert.equal(slice.error, null);
answer(requests.at(-1), 'tomorrow');
await nextDay;
assert.equal(slice.preview.serviceDate, tomorrow);
assert.deepEqual({...requests.at(-1).body}, {serviceDate:tomorrow,strategy:'fee_balance'});

// A mismatched server day, a failed read, and an account switch all fail closed.
const wrongDay = api.preview();
answer(requests.at(-1), 'wrong day', today);
await wrongDay;
assert.equal(slice.preview, null);
assert.equal(slice.error?.code, 'INVALID_RESPONSE');
const failed = api.preview();
requests.at(-1).reject(new Error('current failure'));
await failed;
assert.equal(slice.preview, null);
assert.equal(slice.error.message, 'current failure');
const oldSession = api.preview();
runtime.authGeneration++;
slice = reset(tomorrow);
answer(requests.at(-1), 'other user');
await oldSession;
assert.equal(slice.preview, null);
const numberOfRequests = requests.length;
await api.preview('invalid strategy');
slice.busy = true;
await api.preview('fee_balance');
assert.equal(requests.length, numberOfRequests);
console.log('PASS: four strategies, stale success/failure, A→B→A, switching days/accounts, retry, reviewed-only save');
