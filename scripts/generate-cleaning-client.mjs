#!/usr/bin/env node
// Production OpenAPI verification and generated operational client types.
import { readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const api='https://aodikrxcczbogjpsjwjt.supabase.co/functions/v1/api';
// The published Swagger can lag the deployed API. Pin generation to the live release contract.
const canonicalOpenApi=api+'/openapi.json';
const args=process.argv.slice(2),sourceIndex=args.indexOf('--source');
const production=args.includes('--production'),checkOnly=args.includes('--check');
if(production===(sourceIndex>=0))throw new Error('Use --source <OpenAPI JSON> for source QA, or --production after rollout.');
const methods=['get','post','put','patch','delete','head','options'];
function assert(ok,copy){if(!ok)throw new Error(copy);}
export function verifyCleaningContract(doc){
  const paths=doc.paths||{},schemas=doc.components?.schemas||{};
  assert(doc.info?.version==='0.6.0','Expected production API version 0.6.0.');
  assert(Object.keys(paths).length===186,'Expected 186 paths.');
  assert(Object.values(paths).reduce((n,p)=>n+Object.keys(p).filter(k=>methods.includes(k)).length,0)===202,'Expected 202 operations.');
  const server=new URL(doc.servers?.[0]?.url||'invalid',canonicalOpenApi).href.replace(/\/+$/u,'');
  assert(server===api||!production&&server==='https://example.supabase.co/functions/v1/api','OpenAPI server URL differs from the documented production API/source export.');
  const request=schemas.PublishCleaningTemplateRequest,response=schemas.PublishedCleaningTemplate;
  assert(request&&response,'Cleaning template schemas are missing.');
  assert(!request.required?.includes('durationMinutes'),'durationMinutes must be optional in requests.');
  const nullable=s=>s?.type==='null'||Array.isArray(s?.type)&&s.type.includes('null')||(s?.anyOf||s?.oneOf||[]).some(nullable);
  assert(nullable(request.properties.durationMinutes)&&nullable(response.properties.durationMinutes),'Request and response durations must be nullable.');
  const numberSchema=request.properties.durationMinutes.anyOf?.find(s=>s.type==='integer');
  assert(numberSchema?.minimum===1&&numberSchema?.maximum===10080,'Duration range must remain 1..10080.');
  for(const name of ['ReservationBookabilityStandardPreviewRequest','ReservationBookabilityLongStayPreviewRequest']){
    const previewRequest=schemas[name],guestCount=previewRequest?.properties?.guestCount;assert(guestCount,`${name}.guestCount is missing.`);assert(!previewRequest.required?.includes('guestCount'),`${name}.guestCount must remain optional for interval-only preview.`);assert(nullable(guestCount),`${name}.guestCount must remain nullable.`);const integerGuestCount=guestCount.anyOf?.find(s=>s.type==='integer')||guestCount;assert(integerGuestCount.type==='integer'||Array.isArray(integerGuestCount.type)&&integerGuestCount.type.includes('integer'),`${name}.guestCount must remain an integer when provided.`);assert(integerGuestCount.minimum===1,`${name}.guestCount minimum must remain 1.`);
  }
  for(const name of ['ReservationStandardCreateRequest','ReservationLongStayCreateRequest','ReservationStandardChangeRequest','ReservationLongStayChangeRequest'])assert(schemas[name]?.required?.includes('guestCount'),`${name}.guestCount must remain required.`);
  const requiredOperations=[
    ['/v1/rooms/candles','get'],['/v1/payroll/remittance-marker','get'],['/v1/payroll/remittance-marker','put'],['/v1/payroll/remittance-marker/reconfirm','post'],['/v1/payroll/work-details','get'],['/v1/payroll/adjustment-book','get'],['/v1/rooms/{roomId}/reports','get'],['/v1/limited/attempts','get'],
    ['/v1/cleaning-history/submissions/{sourceSubmissionId}/supplemental-room-issues','get'],['/v1/cleaning-history/submissions/{sourceSubmissionId}/supplemental-room-issues','post'],
    ['/v1/cleaning-history/{submissionId}','get'],['/v1/attempts/{attemptId}/room-issues','post'],
    ['/v1/assignments','get'],['/v1/assignments/{cleaningTargetId}/history','get'],['/v1/assignments/drafts','post'],['/v1/assignments/preview','post'],['/v1/assignments/commit-impact','get'],['/v1/assignments/commit','post'],['/v1/assignments/{cleaningTargetId}/change','post'],['/v1/assignments/{cleaningTargetId}/unassign','post'],['/v1/assignments/{cleaningTargetId}/cancellation-requests','post'],['/v1/assignment-change-requests','get'],['/v1/assignment-change-requests/{requestId}/decision','post'],
    ['/v1/attempts/current','get'],['/v1/attempts/{attemptId}/lifecycle','post'],['/v1/attempts/{attemptId}/start','post'],['/v1/attempts/{attemptId}/start-with-lease','post'],['/v1/attempts/{attemptId}/complete-field-work','post'],['/v1/attempts/{attemptId}/checkout-not-completed','post'],['/v1/attempts/{attemptId}/bomb-room-reports','post'],['/v1/attempts/{attemptId}/photo-slots','get'],['/v1/attempts/{attemptId}/photo-slots/{slotId}/upload','post'],['/v1/attempts/{attemptId}/photo-slots/{slotId}/photos/{photoItemId}/upload','post'],['/v1/attempts/{attemptId}/photo-slots/{slotId}/photos/{photoItemId}','delete'],['/v1/attempts/{attemptId}/submissions','get'],['/v1/attempts/{attemptId}/submissions','post'],['/v1/photos/{photoId}/content','get'],
    ['/v1/cleaning/performer-corrections','get'],['/v1/cleaning/performer-corrections','post'],['/v1/cleaning/performer-corrections/preview','post'],['/v1/payroll/manual-additions','post'],
    ['/v1/inspections','get'],['/v1/inspections/{submissionId}','get'],['/v1/inspections/{submissionId}/approve','post'],['/v1/inspections/{submissionId}/reject','post'],['/v1/inspections/{submissionId}/bomb-room-decision','post'],['/v1/notifications','get'],['/v1/notifications/{notificationId}/read','post'],
    ['/v1/payroll','get'],['/v1/payroll/entries','get'],['/v1/payroll/start','post'],['/v1/payroll/carry-forward','post'],['/v1/payroll/adjustments/corrections','post'],['/v1/payroll/adjustments/reversals','post'],['/v1/payroll/late-earnings/{earningId}/carry','post'],['/v1/payroll/payment-attempts/{attemptId}/check','post'],['/v1/payroll/payment-attempts/{attemptId}/paid','post'],['/v1/payroll/payment-attempts/{attemptId}/reopen','post'],
    ['/v1/complaints','get'],['/v1/complaints/manual-penalties','post'],['/v1/complaints','post'],['/v1/complaints/{complaintId}','get'],['/v1/complaints/{complaintId}/history','get'],['/v1/complaints/{complaintId}/review','post'],['/v1/complaints/{complaintId}/decision','post'],['/v1/complaints/{complaintId}/corrections','post'],['/v1/complaints/{complaintId}/response','post'],['/v1/complaints/{complaintId}/close','post'],['/v1/complaints/{complaintId}/rework','post'],
    ['/v1/push-subscriptions/config','get'],['/v1/push-subscriptions','post'],['/v1/push-subscriptions/{subscriptionId}/retire','post'],
    ['/v1/room-types','get'],['/v1/reservations/bookability/preview','post'],['/v1/reservations/{reservationId}/room-change/preview','post'],['/v1/reservations/{reservationId}/room-change','post'],['/v1/cleaning-history','get'],['/v1/work-history','get']
  ];
  for(const [path,method] of requiredOperations)assert(paths[path]?.[method],`Missing ${method.toUpperCase()} ${path}`);
  const pinExport=paths['/v1/rooms/pins/export']?.get,pinPreview=paths['/v1/rooms/pins/import/preview']?.post,pinApply=paths['/v1/rooms/pins/import/apply']?.post;
  assert(pinExport?.responses?.['200']?.content?.['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet']?.schema?.format==='binary','PIN export must return a real XLSX binary.');
  for(const operation of [pinExport,pinPreview,pinApply])assert(operation?.['x-required-roles']?.length===1&&operation['x-required-roles'][0]==='admin','PIN transfer must remain admin-only.');
  assert(pinExport.responses['200'].headers?.['Cache-Control']?.schema?.const==='no-store','PIN export must not be cached.');
  assert(pinApply.parameters?.some(item=>item.name==='Idempotency-Key'&&item.required),'PIN apply must require an idempotency key.');
  assert(schemas.Assignment.properties?.planningDate?.format==='date'&&schemas.AssignmentPrestartChangeRequest.properties?.serviceDate?.format==='date','Assignment planning date and change serviceDate contract missing.');
  const batch=paths['/v1/payroll/remittance-markers']?.get,ids=batch?.parameters?.find(item=>item.name==='maidProfileIds');
  assert(batch?.operationId==='listPayrollRemittanceMarkers'&&ids?.in==='query'&&ids.required&&ids.schema?.type==='string'&&ids.schema.minLength===36&&ids.schema.maxLength===369,'Remittance batch must accept one CSV query string, not repeated parameters or an array.');
  assert(new RegExp(ids.schema.pattern).test('10000000-0000-4000-8000-000000000001,10000000-0000-4000-8000-000000000002'),'Remittance CSV must accept multiple UUIDs.');
  const batchSchema=schemas.PayrollRemittanceBatch;
  assert(batch.responses?.['200']?.content?.['application/json']?.schema?.$ref==='#/components/schemas/PayrollRemittanceBatch'&&batchSchema?.required?.includes('weekStart')&&batchSchema.required.includes('markers')&&batchSchema.properties.markers.items.$ref==='#/components/schemas/PayrollRemittanceMarker','Remittance batch must preserve weekStart and the existing marker contract.');
  const supplemental=paths['/v1/cleaning-history/submissions/{sourceSubmissionId}/supplemental-room-issues'],finalize=supplemental.post.requestBody.content['application/json'].schema;
  assert(finalize.required.includes('memo')&&finalize.properties.memo.minLength===1&&finalize.properties.memo.maxLength===500,'Supplemental reports must require a 1..500 character memo.');
  assert(finalize.properties.evidence.minItems===0&&finalize.properties.evidence.maxItems===10&&finalize.properties.expectedEvidenceRevision.minimum===0,'Deployed supplemental reports must allow zero photos and evidence revision zero.');
  assert(finalize.oneOf?.some(branch=>branch.properties?.expectedEvidenceRevision?.const===0&&branch.properties?.evidence?.maxItems===0)&&finalize.oneOf.some(branch=>branch.properties?.expectedEvidenceRevision?.minimum===1&&branch.properties?.evidence?.minItems===1),'Zero-photo and existing-photo finalize revision branches must remain explicit.');
  for(const report of [supplemental.get.responses['200'].content['application/json'].schema.properties.reports.items,supplemental.post.responses['201'].content['application/json'].schema.properties.report,paths['/v1/cleaning-history/submissions/{sourceSubmissionId}/supplemental-room-issues/{reportId}'].get.responses['200'].content['application/json'].schema.properties.report])assert(report.properties.evidence.type==='array'&&report.properties.evidence.minItems===0,'Supplemental response evidence must be an array that can be empty.');
  const idempotentPosts=requiredOperations.filter(([,method])=>method==='post').filter(([path])=>!['/v1/cleaning/performer-corrections/preview','/v1/assignments/preview','/v1/notifications/{notificationId}/read','/v1/reservations/bookability/preview','/v1/reservations/{reservationId}/room-change/preview'].includes(path));
  for(const [path] of idempotentPosts){const parameters=paths[path].post.parameters||[];assert(parameters.some(item=>item.name==='Idempotency-Key'&&item.in==='header'&&item.required===true),`Missing required Idempotency-Key on POST ${path}`);}
  assert(paths['/v1/attempts/{attemptId}/photo-slots/{slotId}/upload'].post.requestBody?.content?.['image/jpeg'],'Photo upload must accept image/jpeg bytes.');
  assert(paths['/v1/attempts/{attemptId}/photo-slots/{slotId}/upload'].post.requestBody?.content?.['image/webp'],'Photo upload must accept image/webp bytes.');
  const photoContent=paths['/v1/attempts/{attemptId}/photo-slots/{slotId}/upload'].post.requestBody?.content||{};
  for(const mime of ['image/jpeg','image/webp','image/heic','image/heif'])assert(photoContent[mime]?.schema?.maxLength===5242880,`Photo upload ${mime} input must allow exactly 5MiB.`);
  assert(paths['/v1/attempts/{attemptId}/photo-slots/{slotId}/upload'].post.description?.includes('300KiB'),'Photo upload must document the 300KiB normalized stored output.');
  const collectionPath=paths['/v1/attempts/{attemptId}/photo-slots/{slotId}/photos/{photoItemId}'],collectionUpload=paths['/v1/attempts/{attemptId}/photo-slots/{slotId}/photos/{photoItemId}/upload']?.post,collectionContent=collectionUpload?.requestBody?.content||{};
  for(const mime of ['image/jpeg','image/webp','image/heic','image/heif'])assert(collectionContent[mime]?.schema?.maxLength===5242880,`Photo collection upload ${mime} input must allow exactly 5MiB.`);
  assert((collectionPath?.delete?.parameters||[]).some(item=>item.name==='Idempotency-Key'&&item.in==='header'&&item.required===true),'Photo collection DELETE must require Idempotency-Key.');
  assert(schemas.AttemptPhotoSlots?.properties?.slots?.items?.properties?.maxPhotos?.enum?.includes(20),'Attempt photo slots must expose maxPhotos 20.');
  assert(schemas.AttemptPhotoSlots?.properties?.slots?.items?.properties?.photos?.items?.$ref?.endsWith('/AttemptPhotoItem'),'Attempt photo slots must expose collection items.');
  for(const upload of [paths['/v1/attempts/{attemptId}/photo-slots/{slotId}/upload'].post,collectionUpload]){
    const snapshotQuery=upload.parameters.find(parameter=>parameter.name==='includePhotoSlots'&&parameter.in==='query');
    assert(snapshotQuery?.required===false&&snapshotQuery.schema?.enum?.length===1&&snapshotQuery.schema.enum[0]===true,'Photo snapshot query must remain optional and true-only.');
  }
  const operation=schemas.PhotoUploadOperation;
  for(const field of ['retentionPolicy','mediaAvailability']){
    assert(operation.required.includes(field)&&nullable(operation.properties[field]),`Pending operation ${field} must be required and nullable.`);
    assert(!nullable(schemas.AttemptPhotoItem.properties[field]),`Stored photo ${field} must remain non-null.`);
  }
  assert(nullable(operation.properties.photoSlots)&&operation.properties.photoSlots.anyOf.some(item=>item.$ref==='#/components/schemas/AttemptPhotoSlots'),'Photo snapshot must use the existing slots projection or null.');
  assert(operation.allOf.some(rule=>rule.if?.properties?.status?.enum?.includes('accepted')&&rule.then?.properties?.mediaAvailability?.type==='string'),'Accepted operation retention must remain non-null.');
  assert(paths['/v1/availability/submissions'].post.description?.includes('어느 요일이든 직접 제출·변경'),'Availability submission must be open on every day and time.');
  assert(paths['/v1/availability/submissions'].post.description?.includes('AVAILABILITY_APPROVAL_REQUIRED(409)'),'Current-week direct submissions must require administrator approval.');
  assert(schemas.ErrorCode?.enum?.includes('AVAILABILITY_APPROVAL_REQUIRED'),'Approval-required error must be present in the typed error contract.');
  assert(nullable(schemas.AvailabilityChangeRequest?.properties?.availabilityVersionId)&&schemas.AvailabilityChangeRequest.properties.sourceVersion.minimum===0,'First current-week request must preserve a null source ID and version zero.');
  for(const name of ['AvailabilityChangeRequestInput','AvailabilityDecisionRequest'])assert(schemas[name]?.properties?.expectedVersion?.minimum===0,`${name} must accept source version zero.`);
  for(const [path,role] of [['/v1/availability/change-requests','maid'],['/v1/availability/change-requests/{requestId}/decision','admin']]){
    const operation=paths[path]?.post;assert(operation?.['x-required-roles']?.length===1&&operation['x-required-roles'][0]===role,`${path} must remain ${role}-only.`);
    assert(operation.parameters?.some(item=>item.name==='Idempotency-Key'&&item.required),`${path} must require an idempotency key.`);
  }
  assert(schemas.ErrorCode?.enum?.includes('AVAILABILITY_WEEK_OUT_OF_RANGE'),'Availability week-range error must be present.');
  assert(!schemas.ErrorCode?.enum?.includes('OUTSIDE_AVAILABILITY_WINDOW'),'Retired availability submission window error remains.');
  return schemas;
}
async function jsonFromProduction(){
  const response=await fetch(canonicalOpenApi,{cache:'no-store',redirect:'error',signal:AbortSignal.timeout(10000)});
  assert(response.ok,'Canonical OpenAPI fetch failed.');return response.json();
}
const doc=production?await jsonFromProduction():JSON.parse(await readFile(args[sourceIndex+1],'utf8'));
const schemas=verifyCleaningContract(doc),needed=new Set();
function type(schema={}){
  if(schema.$ref){const name=schema.$ref.split('/').at(-1);needed.add(name);return name;}
  if(schema.const!==undefined)return JSON.stringify(schema.const);
  if(schema.enum)return schema.enum.map(v=>JSON.stringify(v)).join(' | ');
  if(schema.anyOf||schema.oneOf)return (schema.anyOf||schema.oneOf).map(type).join(' | ');
  if(schema.allOf){const {allOf,...base}=schema;const members=[...(base.type||base.properties?[type({...base,type:base.type||'object'})]:[]),...allOf.map(type).filter(value=>value!=='unknown')];return members.length?members.join(' & '):'unknown';}
  if(Array.isArray(schema.type))return schema.type.map(t=>type({...schema,type:t})).join(' | ');
  if(schema.type==='object')return `{\n${Object.entries(schema.properties||{}).map(([key,value])=>`  ${key}${schema.required?.includes(key)?'':'?'}: ${type(value)}${key==='durationMinutes'&&!schema.required?.includes(key)?' | undefined':''};`).join('\n')}\n}`;
  if(schema.type==='array')return `Array<${type(schema.items)}>`;
  return {integer:'number',number:'number',boolean:'boolean',string:'string',null:'null'}[schema.type]||'unknown';
}
['AssignmentNoShowRequest','AssignmentNoShowReceipt','CleaningPayRequest','CleaningPayResult','CleaningPayHistoryEntry','CleaningRevisionRequest','CleaningRevisionResult','CleaningRevisionReport','CleaningRevisionBombReport','SubmissionCompletion','SubmissionPay','CurrentAttemptBatchRequest','CurrentAttemptBatchResponse','NotificationUnreadCount','ComplaintSourcePage','ManualMaidPenaltyRequest','Complaint','ComplaintHistoryEvent','DeveloperRoomCatalogWorkbook','DeveloperRoomCatalogImportPreview','DeveloperRoomCatalogImportResult','CleaningHistorySubmission','RoomIssueReportEnvelope','ErrorCode','ErrorEnvelope','RoomProjection','RoomTypeCatalogItem','RoomTypeCatalogEnvelope','Reservation','ReservationType','ReservationRangePageEnvelope','ReservationCreateRequest','ReservationStandardCreateRequest','ReservationLongStayCreateRequest','ReservationChangeRequest','ReservationStandardChangeRequest','ReservationLongStayChangeRequest','ReservationBookabilityReasonCode','ReservationBookabilityCandidate','ReservationBookabilityPreviewRequest','ReservationBookabilityStandardPreviewRequest','ReservationBookabilityLongStayPreviewRequest','ReservationBookabilityPreview','ReservationBookabilityPreviewEnvelope','ReservationRoomMovePreviewRequest','ReservationRoomMovePreview','ReservationRoomMoveCommitRequest','ReservationRoomMoveResult','Assignment','AssignmentDraftRequest','AssignmentPreviewRequest','AssignmentPreviewResult','AssignmentCommitImpact','AssignmentCommitRequest','AssignmentCommitResult','AssignmentPrestartChangeRequest','AssignmentPrestartUnassignRequest','AssignmentCancellationRequest','AssignmentCancellationDecisionRequest','AssignmentChangeRequest','AssignmentChangeRequestPage','AttemptLifecycleRequest','AttemptLifecycleImpact','AttemptLifecycleResult','AttemptExecutionRequest','AttemptExecution','AttemptWithOfflineLease','CheckoutIncidentReportRequest','CheckoutIncidentDecisionRequest','CheckoutIncidentEnvelope','AttemptPhotoSlots','AttemptPhotoItem','PhotoUploadResponse','PhotoCollectionDeleteResponse','BombRoomReportRequest','BombRoomReportEnvelope','CreateSubmissionRequest','CleaningSubmission','SubmissionEnvelope','SubmissionListEnvelope','BombRoomDecisionRequest','InspectionDecisionRequest','BombRoomDecisionEnvelope','InspectionDecisionEnvelope','Notification','NotificationEnvelope','NotificationListEnvelope','CleaningHistoryItem','CleaningHistoryPage','WorkHistoryDay','WorkHistoryItem','WorkHistorySummary','WorkHistoryPage','RoomPinRevealRequest','RoomPinReveal','RoomPinRevealEnvelope','PublishCleaningTemplateRequest','PublishedCleaningTemplate','CleaningTemplateRoomTypeState','PayrollAdjustment','PayrollAdjustmentCorrectionRequest','PayrollAdjustmentEntry','PayrollAdjustmentEnvelope','PayrollAdjustmentReason','PayrollAdjustmentReversalRequest','PayrollCorrectionRequest','PayrollCycle','PayrollCycleEnvelope','PayrollEarningCorrectionRequest','PayrollEarningReversalRequest','PayrollEntriesEnvelope','PayrollItem','PayrollLateCarryRequest','PayrollLateEarning','PayrollListEnvelope','PayrollPaymentCheckRequest','PayrollPaymentPaidRequest','PayrollPaymentReopenRequest','PayrollPaymentResult','PayrollPaymentResultEnvelope','PayrollReversalRequest','PayrollStartRequest','PayrollStatus','Complaint','ComplaintCasRequest','ComplaintCategory','ComplaintCreateRequest','ComplaintDecision','ComplaintDecisionRequest','ComplaintEnvelope','ComplaintFinding','ComplaintHistoryEnvelope','ComplaintHistoryEvent','ComplaintListEnvelope','ComplaintMaidResponse','ComplaintResponseRequest','ComplaintReworkDecision','ComplaintReworkEnvelope','ComplaintReworkRequest','ComplaintStatus','WebPushSubscription','WebPushSubscriptionEnvelope','WebPushSubscriptionRegisterRequest','WebPushSubscriptionRetireRequest'].forEach(n=>needed.add(n));
let output=`// Generated from the canonical OpenAPI v0.6.0.\n// Do not edit generated types directly.\n`;
Object.keys(schemas).filter(name=>/^(ManualPayrollAddition|PerformerCorrection|InspectionRejectionRequest|PayrollRemittance|PayrollWork|PayrollAdjustmentBook|RoomCandle|RoomReport|RegisteredRoomReport|LimitedAttempt|CheckoutIncidentList|AssignmentCard|InspectionRecleanRecovery|RoomInitialReadiness|ComplaintAdministrativeClose|RoomPinSheetFullResync)/.test(name)).forEach(name=>needed.add(name));
for(const name of needed){assert(schemas[name],`Missing schema ${name}`);output+=`export type ${name} = ${type(schemas[name])};\n\n`;}
if(checkOnly)assert(await readFile(resolve(root,'WIREFRAME/cleaning-api.d.ts'),'utf8')===output,'Generated client types differ. Regenerate using the same OpenAPI source.');
else await writeFile(resolve(root,'WIREFRAME/cleaning-api.d.ts'),output);
console.log(`[ok] ${production?'Deployed OpenAPI':'Source OpenAPI'}: 186 paths / 202 operations; planning dates, PIN transfer, photo uploads, remittance batch and operational contracts verified. ${checkOnly?'Checked without writes.':'Client types regenerated.'}`);
