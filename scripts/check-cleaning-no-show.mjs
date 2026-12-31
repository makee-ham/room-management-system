// Direct no-show cancellation. Exercise the shipping handlers, including the
// shared request/idempotency layer, with in-memory data and no network.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {webcrypto} from 'node:crypto';
import vm from 'node:vm';
const source=readFileSync(new URL('../WIREFRAME/index.html',import.meta.url),'utf8');
const functions=['cancellationAssignment','canApproveCancellation','decideLiveAssignmentRequest','cleaningAssignmentForTarget','renderAdminChangeRequests','maidCancelCandidate','reviewLiveCancelRequest','saveLiveCancelRequest','noShowCommand','noShowButton','noShowAssignment','reviewNoShow','clearCancelledNoShow','submitNoShow',
  'recallVersion','recallId','liveMode','liveRoleAllowed','cleaningActor','cleaningState','cleaningWorkflowEnabled',
  'currentMaidAssignment','cleaningAttemptForAssignment','cleaningCurrentSubmission','liveMaidAssignmentReadOnly',
  'unfinishedMaidAttempt','liveAssignmentCleaningDate','liveAttemptPhotoPending','mutationApiRequest','apiRequest',
  'revokeMaidAssignment','invalidateLiveCleaningReadModels','reloadLiveCleaningMutationTarget'];
function extract(name){
  const match=source.match(new RegExp('^      (?:async )?function '+name+'\\([^]*?(?=\\n      (?:async )?(?:function |const |let |class |//))','m'));
  assert(match,name);return match[0];
}
const uuid=n=>'10000000-0000-4000-8000-'+String(n).padStart(12,'0'),date='2026-12-23';
function fixture(role='admin',stage='in_progress'){
  const row={assignmentId:uuid(1),cleaningTargetId:uuid(2),maidProfileId:uuid(3),roomId:uuid(4),roomNumber:'303',
    targetAssignmentVersion:8,serviceDate:date,planningDate:date,revision:2,cleaningKind:'checkout',isCurrent:true,
    targetStatus:stage==='in_progress'?stage:'notified',notifiedAt:date+'T08:00:00+09:00',endedAt:null,submissionStatus:null,
    attemptStatus:stage,noShowCancellation:{attemptId:stage?uuid(5):null,executionVersion:stage?4:null}};
  const attempt={...row.noShowCancellation,status:stage,assignmentId:row.assignmentId,assignmentRevision:2,maidProfileId:uuid(3)};
  const next={...row,assignmentId:uuid(6),cleaningTargetId:uuid(7),noShowCancellation:null};
  const slice={assignments:[row,next],status:'ready',serviceDate:date,attempts:new Map(stage?[[uuid(1),attempt]]:[]),
    expandedMaidAssignments:new Set([uuid(1)]),maidReads:new Map([[uuid(1),{summaryStatus:'ready'}]]),preview:{},commitImpact:{}};
  for(const key of ['submissions','leases','photoSlots','issueDrafts','manualEdits','instructionEdits','draftSaveResults','draftIdempotencyKeys'])slice[key]=new Map();
  slice.manualEdits.set(row.cleaningTargetId,{});slice.manualEdits.set(next.cleaningTargetId,{});
  const user={role,profileId:role==='maid'?uuid(3):uuid(8),status:'active'};
  const remote={auth:{user,status:'authenticated'},cleaning:slice};
  for(const key of ['rooms','payroll','homeAssignments','workHistory','cleaningHistory','homeInspections'])remote[key]={lastSuccessAt:date};
  const dialog={isConnected:true,querySelectorAll:()=>[]},writes=[],toasts=[];
  const response={status:'cancelled',assignmentId:row.assignmentId,cleaningTargetId:row.cleaningTargetId,attemptId:attempt.attemptId,reasonCode:'GUEST_NO_SHOW'};
  const ctx={state:{remote,role},LIVE_RUNTIME:{mode:'live',authGeneration:1,config:{featureFlags:{optionalCleaningWorkflow:true},apiBaseUrl:'https://demo.invalid'}},
    LIVE_IDEMPOTENCY_KEYS:new Map(),LIVE_PHOTO_QUEUE:[],LIVE_OFFLINE_COMPLETIONS:new Map(),uncertainLiveMutation:null,
    livePinRevealSecret:{assignmentId:uuid(1)},clearLivePinReveal(){ctx.livePinRevealSecret=null;},modalTrigger:null,
    crypto:webcrypto,AbortController,TextEncoder,queueMicrotask,clearTimeout,setTimeout,CSS:{escape:x=>x},
    ApiRequestError:class extends Error{constructor(message,props){super(message);Object.assign(this,props);}},
    liveKstIsoDate:()=>date,liveAssignmentStartLabel:()=>'11:00',esc:x=>x,button:(label,action)=>[label,action].join(' '),
    toast:text=>toasts.push(text),document:{querySelector:s=>s==='#modal-root .modal'?dialog:null},
    showModal:options=>ctx.modal=options,closeModal:()=>dialog.isConnected=false,closeLiveModalBeforeReload:async()=>dialog.isConnected=false,
    render(){},invalidateLiveRoomReads(){},assignmentReadEpoch:0,trackForegroundRequest:()=>()=>{},
    ensureLiveAccessToken:async()=>'test',loadLiveCleaning:async()=>++ctx.loads,loads:0,
    loadLiveMaidCleaning:async opts=>ctx.maidRefresh=opts,apiErrorCopy:()=> 'error',
    fetch:async(url,options)=>{
      writes.push({url,key:options.headers['Idempotency-Key'],method:options.method,body:JSON.parse(options.body)});
      if(ctx.loss)throw Error('transport failure');
      return Response.json(ctx.response,{status:ctx.httpStatus||200});
    },response
  };
  vm.runInNewContext(functions.map(extract).join('\n'),ctx);
  const review=()=>ctx.reviewNoShow(row.assignmentId,null),submit=()=>ctx.submitNoShow(dialog.noShowCommand);
  return {ctx,slice,row,next,attempt,user,review,submit,dialog,writes,toasts};
}
for(const role of ['admin'])for(const stage of [null,'scheduled','in_progress']){
  const f=fixture(role,stage);
  assert.match(f.ctx.noShowButton(f.row),/노쇼로 청소 취소/);
  f.review();assert.match(f.ctx.modal.title,/303호/);assert.match(f.ctx.modal.body,/청소비/);assert.equal(f.writes.length,0);
  await Promise.all([f.submit(),f.submit()]);
  assert.equal(f.writes.length,1);const [write]=f.writes;
  assert.equal(write.url,'https://demo.invalid/v1/assignments/'+uuid(2)+'/cancel-no-show');
  assert.equal(write.method,'POST');assert(write.key);
  assert.deepEqual(write.body,{expectedCurrentAssignmentId:uuid(1),expectedAssignmentVersion:8,expectedAttemptId:stage?uuid(5):null,
    expectedExecutionVersion:stage?4:null,reasonCode:'GUEST_NO_SHOW',confirmed:true});
  assert.equal(f.ctx.loads,1);assert.equal(f.slice.busy,false);assert.equal(f.slice.preview,null);
  assert.deepEqual(f.slice.assignments,[f.next]);assert.deepEqual([...f.slice.manualEdits.keys()],[uuid(7)]);

}
console.log('PASS admin only, assigned / scheduled / in progress, duplicate click, same room second round');
for(const patch of [{noShowCancellation:undefined},{noShowCancellation:null},{noShowCancellation:{}},{targetStatus:'approved'},
    {isCurrent:false},{endedAt:date},{cleaningKind:'reclean'},{cleaningKind:'stayover'},{cleaningKind:'additional'},
    {submissionStatus:'submitted'},{attemptStatus:'submitted'},{attemptStatus:'field_completed'},{attemptStatus:'upload_pending'},
    {attemptStatus:'approved'},{attemptStatus:'rejected'},{attemptStatus:'interrupted'},{targetAssignmentVersion:null}]){
  for(const role of ['admin','maid']){
    const f=fixture(role);Object.assign(f.row,patch);f.review();await f.submit();assert.equal(f.writes.length,0);assert.equal(f.ctx.noShowButton(f.row),'');
  }
}
for(const change of [
  f=>f.user.status='inactive',f=>f.user.role='maid', f=>f.user.profileId=uuid(9), f=>f.row.isCurrent=false,f=>f.row.endedAt=date,
  f=>f.attempt.executionVersion++, f=>f.row.targetAssignmentVersion++, f=>f.attempt.fieldCompletedAt=date,
  f=>f.ctx.LIVE_RUNTIME.authGeneration++, f=>f.ctx.LIVE_OFFLINE_COMPLETIONS.set(uuid(5),{}),
  f=>f.ctx.LIVE_PHOTO_QUEUE.push({attemptId:uuid(5),generation:1}), f=>f.slice.serviceDate='2026-12-22',
  f=>f.slice.submissions.set(uuid(5),[{current:true}]),f=>f.dialog.isConnected=false]){
  const f=fixture();f.review();change(f);await f.submit();assert.equal(f.writes.length,0);assert.equal(f.slice.assignments.length,2);
}
console.log('PASS missing capability, other maid, changed role/session/versions, photos, offline work, late stages');
for(const status of [403,404,409]){
  const f=fixture();f.ctx.httpStatus=status;f.review();await f.submit();
  assert.equal(f.ctx.loads,1);assert.equal(f.ctx.uncertainLiveMutation,null);assert.equal(f.slice.assignments.length,2);
}
for(const outcome of ['lost','wrong-target','server-error']){
  const f=fixture();const original=f.ctx.response;
  if(outcome==='lost')f.ctx.loss=true;
  if(outcome==='wrong-target')f.ctx.response={...original,cleaningTargetId:uuid(9)};
  if(outcome==='server-error')f.ctx.httpStatus=503;
  f.review();await f.submit();assert.equal(f.slice.assignments.length,2);assert(f.ctx.uncertainLiveMutation?.noShow);
  Object.assign(f.ctx,{loss:false,response:original,httpStatus:200});
  await f.ctx.submitNoShow(f.ctx.uncertainLiveMutation.noShow,true);
  assert.equal(f.writes.length,2);assert.deepEqual(f.writes[0],f.writes[1]);assert.equal(f.ctx.uncertainLiveMutation,null);
  assert.deepEqual(f.slice.assignments,[f.next]);
}
const started=fixture('maid','scheduled');
await started.ctx.reloadLiveCleaningMutationTarget('/v1/attempts/'+uuid(5)+'/start-with-lease');
assert.equal(started.ctx.maidRefresh.conflictAssignmentId,uuid(1));
console.log('PASS refresh after start, denied/conflict, uncertain response, verified same-key replay');

for(const stage of [null,'scheduled','in_progress']){
  const f=fixture('maid',stage),{ctx,row,slice}=f;
  f.review();await f.submit();
  assert.equal(ctx.noShowButton(row),'');assert.equal(f.writes.length,0);
  ctx.reviewLiveCancelRequest(row.assignmentId,null);assert.match(ctx.modal.title,/담당 취소/);
  ctx.document.getElementById=id=>id.endsWith('form')?{dataset:{assignment:row.assignmentId,version:'8'}}:{value:''};
  ctx.response={assignmentId:row.assignmentId,cleaningTargetId:row.cleaningTargetId,status:'pending'};
  ctx.runLiveCleaningMutation=async({path,body,canSend,validateResult})=>{
    const {data}=await ctx.mutationApiRequest(path,{body,canSend,validateResult});slice.changeRequests=[data];
  };
  await ctx.saveLiveCancelRequest(row.assignmentId);
  assert.equal(f.writes.length,1);
  assert.equal(f.writes[0].url,'https://demo.invalid/v1/assignments/'+uuid(2)+'/cancellation-requests');
  assert.deepEqual(f.writes[0].body,{expectedCurrentAssignmentId:uuid(1),expectedAssignmentVersion:8});
  assert.equal(ctx.maidCancelCandidate(row.assignmentId),null);assert.equal(slice.assignments.length,2);
  assert.ok(ctx.livePinRevealSecret);
  slice.changeRequests=[];row.maidProfileId=uuid(8);assert.equal(ctx.maidCancelCandidate(row.assignmentId),null);
}
for(const stage of ['field_completed','submitted','approved','interrupted']){
  const f=fixture('maid',stage);assert.equal(f.ctx.maidCancelCandidate(f.row.assignmentId),null);
}
console.log('PASS maid request only, pending ownership, foreign or completed assignment blocked');

function pendingRequest(stage=null){
  const f=fixture('admin',stage),{ctx,row,slice}=f;
  const request={requestId:uuid(12),assignmentId:row.assignmentId,cleaningTargetId:row.cleaningTargetId,
    status:'pending',requestType:'cancel_assignment',maidProfileId:row.maidProfileId,reasonCode:'PERSONAL_REASON',
    requestedAt:date,reasonDetail:'추가 설명'};
  row.maidDisplayName='QA 메이드';slice.changeRequests=[request];
  Object.assign(ctx,{liveKstDateTimeLabel:x=>x,CLEANING_CHANGE_REASON_LABELS:{PERSONAL_REASON:'개인 사유'}});
  ctx.runLiveCleaningMutation=async({path,body,canSend,validateResult})=>{
    ctx.response={...request,status:body.decision,decision:body.decision,...ctx.override};
    ctx.beforeSend?.();
    return ctx.mutationApiRequest(path,{body,canSend,validateResult});
  };
  const send=decision=>ctx.decideLiveAssignmentRequest(request.requestId,decision,8);
  return {...f,request,send};
}
for(const stage of [null,'scheduled','in_progress']){
  const f=pendingRequest(stage),markup=f.ctx.renderAdminChangeRequests();
  assert.match(markup,/303호 · QA 메이드/);assert.match(markup,/추가 설명/);
  assert.equal(markup.includes('cleaning-change-request-approve'),!stage);
  assert.match(markup,/cleaning-change-request-reject/);
  await f.send('approved');
  if(stage){assert.equal(f.writes.length,0);await f.send('rejected');}
  assert.equal(f.writes.length,1);
  assert.equal(f.writes[0].url,'https://demo.invalid/v1/assignment-change-requests/'+uuid(12)+'/decision');
  assert.deepEqual(f.writes[0].body,{expectedCurrentAssignmentId:uuid(1),expectedAssignmentVersion:8,decision:stage?'rejected':'approved'});
}
for(const change of [f=>f.row.maidProfileId=uuid(14),f=>f.row.assignmentId=uuid(6),f=>f.row.targetAssignmentVersion++,
  f=>f.row.attemptStatus='in_progress',f=>f.row.isCurrent=false,f=>f.user.role='maid',f=>f.user.status='inactive',
  f=>f.request.status='superseded',f=>f.request.maidProfileId=uuid(14)]){
  const f=pendingRequest();f.ctx.beforeSend=()=>change(f);
  await assert.rejects(f.send('approved'),e=>e.code==='SESSION_CHANGED');assert.equal(f.writes.length,0);
}
{
  const f=pendingRequest();f.row.assignmentId=uuid(7);
  assert.doesNotMatch(f.ctx.renderAdminChangeRequests(),/cleaning-change-request-(approve|reject)/);
  await f.send('rejected');assert.equal(f.writes.length,0);assert.equal(f.ctx.loads,1);
}
{
  const f=pendingRequest('in_progress');f.ctx.override={requestId:uuid(20)};
  await assert.rejects(f.send('rejected'),e=>e.code==='INVALID_RESPONSE');
  assert.equal(f.ctx.uncertainLiveMutation.path,'/v1/assignment-change-requests/'+uuid(12)+'/decision');
}
console.log('PASS administrator pending request identification, stale changes, decision permissions and receipt validation');
