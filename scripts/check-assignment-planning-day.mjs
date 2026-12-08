import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const html=readFileSync('WIREFRAME/index.html','utf8');
const rejectionSource=html.slice(html.indexOf('      function isRejectedAssignmentRound('),html.indexOf('      function assignmentRoomConflicts('));
const source=rejectionSource+html.slice(html.indexOf('      function liveAssignmentCleaningDate('),html.indexOf('      function liveAssignmentScheduleBadges('));
const today='2026-11-06',tomorrow='2026-11-07';
let slice;
const api=vm.runInNewContext(source+';({includes:liveAssignmentInPlanningDay,rows:liveAssignmentRows,date:liveAssignmentCleaningDate})',{
  liveKstIsoDate:()=>today,addIsoDays:()=>tomorrow,cleaningState:()=>slice,
});
for(const status of ['field_completed','upload_pending','submitted']){
  assert.equal(api.includes({serviceDate:'2026-11-05',attemptStatus:status},tomorrow),false);
  assert.equal(api.includes({serviceDate:today,attemptStatus:status},tomorrow),false);
  assert.equal(api.includes({serviceDate:tomorrow,attemptStatus:status},tomorrow),true);
  assert.equal(api.includes({serviceDate:'2026-11-05',attemptStatus:status},today),true);
  assert.equal(api.includes({attemptStatus:status},tomorrow),true,'missing date is not inferred');
}
for(const status of ['scheduled','in_progress','interrupted','rejected','approved','superseded',null,undefined]){
  assert.equal(api.includes({serviceDate:today,attemptStatus:status},tomorrow),true,'only physical completion workflow states are excluded');
}
assert.equal(api.date({serviceDate:'2026-10-08',planningDate:tomorrow}),tomorrow);
assert.equal(api.date({serviceDate:today}),today,'legacy API date remains supported');
assert.equal(api.date({}),null,'missing date is not inferred');
assert.equal(api.includes({serviceDate:'2026-10-08',planningDate:tomorrow,attemptStatus:'submitted'},tomorrow),true);
assert.equal(api.includes({serviceDate:'2026-10-08',planningDate:today,attemptStatus:'submitted'},tomorrow),false);
const old={cleaningTargetId:'old',serviceDate:today,attemptStatus:'submitted',isCurrent:true,roomNumber:'142',maidProfileId:'a',feeSnapshot:30000};
slice={serviceDate:tomorrow,assignments:[old],manualEdits:new Map(),draftSaveResults:new Map(),preview:{proposedAssignments:[{cleaningTargetId:'new-a',roomNumber:'117',maidProfileId:'a',feeSnapshot:50000},{cleaningTargetId:'new-b',roomNumber:'623',maidProfileId:'b',feeSnapshot:48000}]}};
const rows=api.rows();assert.equal(rows.length,2);assert.equal(Math.abs(rows[0].feeSnapshot-rows[1].feeSnapshot),2000);assert.equal(slice.assignments[0],old,'source history is untouched');
slice.serviceDate=today;assert.equal(api.rows().length,3,'today retains unresolved workflow');
console.log('PASS: tomorrow physical-completion scope, unknown-status/date conservatism, actual fee totals and immutable history');

// The server retains the current assignment revision of each rejected round for history.
const rejected={...old,cleaningTargetId:'checkout',targetStatus:'rejected'};
const rejectedReclean={...rejected,cleaningTargetId:'first-reclean',cleaningKind:'reclean',targetStatus:null,attemptStatus:'rejected'};
const active={...rejectedReclean,cleaningTargetId:'next-reclean',targetStatus:'notified',attemptStatus:'scheduled'};
slice={...slice,assignments:[active,rejected,rejectedReclean],preview:null,manualEdits:new Map([['checkout',{...rejected,serviceDate:today,targetStatus:'draft_assigned'}]])};
assert.deepEqual(Array.from(api.rows(),row=>row.cleaningTargetId),['next-reclean']);
assert.equal(slice.assignments.length,3);
console.log('PASS: only the active round remains in planning after multiple rejections and stale local edits');
