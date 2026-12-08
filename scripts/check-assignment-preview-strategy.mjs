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
  return { serviceDate: date, loadRevision: 1, previewRequest: null,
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
  render() {}, toast: text => message.push(text),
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
  sourceBetween('function isRejectedAssignmentRound(', 'function liveAssignmentRoomsCanSave('),
  sourceBetween('async function previewLiveAssignments(', 'function demoInstructionEditor('),
  sourceBetween('async function saveAndNotifyLiveAssignments(', 'function openLiveAssignmentManagement('),
  sourceBetween('function resetLiveCleaningDate(', "document.addEventListener('change',event=>"),
  '({preview:previewLiveAssignments, save:saveAndNotifyLiveAssignments, date:resetLiveCleaningDate})',
].join('\n'), bindings);
const payloads = () => requests.map(r => ({...r.body}));

// Repeated previews for the same day use the same strategy. Only the latest request owns the result.
const first = api.preview();
const second = api.preview();
const third = api.preview();
assert.deepEqual(payloads(), Array.from({length:3}, () => ({serviceDate:today,strategy:'balanced_zone_fee'})));
await api.save();
assert.deepEqual(saved, []);
answer(requests[0], 'older');
await first;
assert.equal(slice.busy, true);
assert.equal(slice.preview, null);
answer(requests[2], 'latest');
await third;
requests[1].reject(new Error('stale preview failure'));
await second;
assert.equal(slice.error, null);
assert.equal(slice.preview.proposedAssignments[0].maidProfileId, 'latest');
assert.equal(message.length, 0);

// Recalculating discards unsaved suggestions. Saving uses only the newly reviewed rows.
const recalculated = api.preview();
assert.equal(slice.preview, null);
await api.save();
assert.deepEqual(saved, []);
answer(requests.at(-1), 'reviewed');
await recalculated;
assert.equal(saved.length, 0);
await api.save();
assert.deepEqual(saved, ['reviewed']);

// Switching days releases an in-flight read; its failure must not unlock or overwrite tomorrow's new read.
const previousDay = api.preview();
const previous = requests.at(-1);
api.date(tomorrow);
assert.equal(slice.busy, false);
const nextDay = api.preview();
previous.reject(new Error('old day failure'));
await previousDay;
assert.equal(slice.busy, true);
assert.equal(slice.error, null);
answer(requests.at(-1), 'tomorrow');
await nextDay;
assert.equal(slice.preview.serviceDate, tomorrow);
assert.deepEqual({...requests.at(-1).body}, {serviceDate:tomorrow,strategy:'balanced_zone_fee'});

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
slice.busy = true;
await api.preview();
assert.equal(requests.length, numberOfRequests);
console.log('PASS: fixed balanced strategy, repeated previews, stale success/failure, switching days/accounts, retry, reviewed-only save');

slice=reset(today);
slice.assignments=[{cleaningTargetId:'past',roomId:'room',maidProfileId:'previous',isCurrent:true,targetStatus:'rejected'}];
const retryPreview=api.preview();
requests.at(-1).resolve({data:{serviceDate:today,fixedAssignments:[{cleaningTargetId:'past',roomId:'room',maidProfileId:'previous'}],proposedAssignments:[
  {cleaningTargetId:'retry',roomId:'room',maidProfileId:'next'},
  {cleaningTargetId:'past',roomId:'room',maidProfileId:'previous'},
]}});
await retryPreview;
assert.deepEqual(Array.from(slice.preview.proposedAssignments,row=>row.cleaningTargetId),['retry']);
assert.equal(slice.preview.blockedTargets.length,0);
