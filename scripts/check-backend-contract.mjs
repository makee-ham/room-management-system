#!/usr/bin/env node

import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import openapiTS, { astToString } from 'openapi-typescript';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const snapshotBytes = await readFile(resolve(root, 'contracts/backend-openapi.json'));
const generated = await readFile(resolve(root, 'src/api/generated/room-management-api.ts'), 'utf8');
const manifest = JSON.parse(await readFile(resolve(root, 'contracts/backend-openapi.manifest.json'), 'utf8'));
const document = JSON.parse(snapshotBytes.toString('utf8'));
const sha256 = (value) => createHash('sha256').update(value).digest('hex');
const assert = (condition, message) => {
  if (!condition) throw new Error(message);
};

const operations = [];
for (const [path, pathItem] of Object.entries(document.paths)) {
  for (const [method, operation] of Object.entries(pathItem)) {
    if (['get', 'post', 'put', 'patch', 'delete'].includes(method)) operations.push({ path, method, operation, pathItem });
  }
}

assert(document.openapi === '3.1.1', `Unexpected OpenAPI version: ${document.openapi}`);
assert(document.info.version === '0.6.0', `Unexpected API version: ${document.info.version}`);
assert(Object.keys(document.paths).length === 186, 'Backend path inventory changed; refresh and review the snapshot.');
assert(operations.length === 202, 'Backend operation inventory changed; refresh and review the snapshot.');
assert(document.servers?.length === 1 && document.servers[0].url === '.', 'Snapshot must contain only the non-secret example server.');
assert(!snapshotBytes.toString('utf8').includes('aodikrxcczbogjpsjwjt'), 'Production project ref must not be committed in the generated contract snapshot.');

const operationIds = operations.map(({ operation }) => operation.operationId);
assert(operationIds.every(Boolean), 'Every operation must define operationId for stable client generation.');
assert(new Set(operationIds).size === operationIds.length, 'operationId values must be unique.');

const requiredAreas = {
  auth: /^\/v1\/auth\//,
  account: /^\/v1\/accounts(?:\/|$)/,
  room: /^\/v1\/rooms(?:\/|$)/,
  reservation: /^\/v1\/reservations(?:\/|$)/,
  availability: /^\/v1\/availability(?:\/|$)/,
  assignment: /^\/v1\/(?:assignments|assignment-change-requests|assignment-preview)(?:\/|$)/,
  attempt: /^\/v1\/(?:attempts|limited\/attempts)(?:\/|$)/,
  submission: /^\/v1\/attempts\/\{attemptId\}\/submissions$/,
  inspection: /^\/v1\/inspections(?:\/|$)/,
  payroll: /^\/v1\/payroll(?:\/|$)/,
  notification: /^\/v1\/(?:notifications|push-subscriptions)(?:\/|$)/,
  pin: /^\/v1\/(?:rooms\/.*pin|room-pin-sheet-sync)(?:\/|$)/,
};
for (const [area, pattern] of Object.entries(requiredAreas)) {
  assert(operations.some(({ path }) => pattern.test(path)), `Required ${area} API area is missing.`);
}

const resolveRef = (schema, seen = new Set()) => {
  if (!schema?.$ref) return schema;
  assert(!seen.has(schema.$ref), `Circular schema reference while resolving ${schema.$ref}`);
  seen.add(schema.$ref);
  return resolveRef(schema.$ref.slice(2).split('/').reduce((value, key) => value[key], document), seen);
};
const operationParameters = ({ operation, pathItem }) => {
  const parameters = new Map();
  for (const parameterInput of [...(pathItem.parameters ?? []), ...(operation.parameters ?? [])]) {
    const parameter = resolveRef(parameterInput);
    parameters.set(`${parameter.in}:${parameter.name}`, parameter);
  }
  return [...parameters.values()];
};
const assertExactOperationSet = (actualOperations, expectedIds, label) => {
  const actualIds = actualOperations.map(({ operation }) => operation.operationId).sort();
  const expected = [...expectedIds].sort();
  assert(
    JSON.stringify(actualIds) === JSON.stringify(expected),
    `${label} operation inventory changed. Expected ${expected.join(', ')}; received ${actualIds.join(', ')}.`,
  );
};
const schemaHasProperty = (schema, property, seen = new Set()) => {
  schema = resolveRef(schema, seen);
  if (!schema || typeof schema !== 'object') return false;
  if (schema.properties && Object.hasOwn(schema.properties, property)) return true;
  return ['allOf', 'anyOf', 'oneOf'].some((key) => schema[key]?.some((item) => schemaHasProperty(item, property, new Set(seen))));
};
const schemaRequiresProperty = (schema, property, seen = new Set()) => {
  schema = resolveRef(schema, seen);
  if (!schema || typeof schema !== 'object') return false;
  if (schema.required?.includes(property)) return true;
  if (schema.allOf?.some((item) => schemaRequiresProperty(item, property, new Set(seen)))) return true;
  for (const key of ['anyOf', 'oneOf']) {
    if (schema[key]?.length && schema[key].every((item) => schemaRequiresProperty(item, property, new Set(seen)))) return true;
  }
  return false;
};

// The live screens depend on these optional strategy values and opaque recall versions.
const schema = document.components.schemas;
for (const [path, role, input, keys] of [
  ['/v1/assignments/{cleaningTargetId}/cancel-no-show', 'admin', 'AssignmentNoShowRequest', ['expectedCurrentAssignmentId','expectedAssignmentVersion','expectedAttemptId','expectedExecutionVersion','reasonCode','confirmed']],
  ['/v1/assignments/{cleaningTargetId}/cancellation-requests', 'maid', 'AssignmentCancellationRequest', ['expectedCurrentAssignmentId','expectedAssignmentVersion']],
  ['/v1/cleaning-history/{submissionId}/revisions', 'maid', 'CleaningRevisionRequest', ['expectedRevision','changes']],
  ['/v1/cleaning-history/{submissionId}/pay-adjustments', 'admin', 'CleaningPayRequest', ['expectedRevision','expectedPayRevision','expectedAmount','kind','amount','reason']],
]) {
  const op = document.paths[path]?.post;
  assert(op?.['x-required-roles']?.join() === role && op.parameters.some(p=>p.name==='Idempotency-Key' && p.in==='header' && p.required), path + ' role or idempotency changed');
  assert(op.requestBody.content['application/json'].schema.$ref === '#/components/schemas/'+input && op.responses['200'] && keys.every(key=>schema[input].required.includes(key)), path + ' required keys changed');
}
for (const key of ['AssignmentCancellationRequest','AssignmentCancellationDecisionRequest','AvailabilityChangeRequestInput']) {
  assert(!schema[key].required.includes('reasonCode'), key + ' must accept an omitted reason');
}
assert(!schema.ComplaintDecision.required.includes('penaltyScore'), 'Maid responses may omit scores');
const penalty = document.paths['/v1/complaints/manual-penalties']?.post;
assert(penalty?.operationId === 'createManualMaidPenalty' && penalty['x-required-roles']?.join() === 'admin', 'Direct penalties require an admin.');
assert(penalty.parameters.some(p => p.in === 'header' && p.name === 'Idempotency-Key' && p.required), 'Direct penalties must be replayable.');
const penaltyFields = schema.ManualMaidPenaltyRequest.properties;
assert(penaltyFields.expectedVersion.const === 0 && penaltyFields.penaltyScore.minimum === 0 && penaltyFields.penaltyScore.maximum === 10 && penaltyFields.reason.maxLength === 500, 'Unexpected direct penalty limits.');
const batch = document.paths['/v1/attempts/current/batch']?.post;
const unread = document.paths['/v1/notifications/unread-count']?.get;
assert(batch?.operationId === 'listCurrentAttemptSummaries' && unread?.operationId === 'getNotificationUnreadCount', 'Missing card or badge read.');
assert(schema.CurrentAttemptBatchRequest.properties.assignmentIds.maxItems === 1000, 'Unexpected batch limit.');
assert(schema.CurrentAttemptBatchResponse.properties.items.items.required.includes('assignmentRevision'), 'Missing outer revision.');
assert(schema.NotificationUnreadCount.required.includes('unreadCount'), 'Missing unread count.');
const strategies = schema.AssignmentPreviewRequest.properties.strategy;
assert(strategies.default === 'proximity' && ['proximity','fee_balance','room_count_balance'].every(value => strategies.enum.includes(value)), 'Assignment preview must accept each displayed strategy.');
const recall = document.paths['/v1/assignments/{cleaningTargetId}/force-recall'];
assert(recall?.get && recall.post, 'Administrator force-recall requires both a fresh candidate and an explicit commit.');
for (const key of ['expectedCurrentAssignmentId','expectedAssignmentVersion','expectedAttemptId','expectedExecutionVersion']) {
  assert(schema.AssignmentForceRecallRequest.required.includes(key), 'Missing force-recall precondition: ' + key);
}
assert(schema.AssignmentForceRecallResult.required.includes('reassignTargetId'), 'Recall must identify the replacement cleaning target.');
const candidates = document.paths['/v1/rooms/recovery-candidates']?.get.responses['200'].content['application/json'].schema;
assert(candidates?.required.includes('candidates') && candidates.required.includes('evaluatedAt'), 'Room recovery list must distinguish an evaluated empty result.');

const memoBatch=document.paths['/v1/rooms/fixed-memos/batch']?.post;
const memoIds=memoBatch?.requestBody.content['application/json'].schema.properties.roomIds;
assert(memoBatch?.operationId==='getRoomFixedMemosBatch' && memoBatch['x-required-roles']?.join()==='admin' &&
  memoIds.minItems===1 && memoIds.maxItems===50 && memoIds.uniqueItems && memoIds.items.format==='uuid','Administrator fixed memo batch contract changed.');
for(const [key,method] of [['readiness-resolution','get'],['readiness/confirm','post']]){
  assert(document.paths['/v1/rooms/{roomId}/'+key]?.[method]?.['x-required-roles']?.join()==='admin','Field readiness must be limited to admins.');
}
assert(schema.RoomFieldReadinessRequest.required.includes('expectedRoomVersion') &&
  schema.RoomFieldReadinessRequest.properties.confirmed.const===true,'Field confirmation needs the current room version and explicit confirmation.');
for(const action of ['Create','Change','BookabilityPreview']){
  const variants=schema['Reservation'+action+'Request'].oneOf.map(resolve=>resolveRef(resolve));
  assert(variants.some(v=>v.properties.reservationType?.const==='day_use'&&v.required.includes('checkOutAt')),'Missing day use dates for '+action);
}
const allowedWithoutIdempotency = new Set([
  "confirmAssignmentDurationPolicy",
  "login",
  "listCurrentAttemptSummaries",
  "getRoomFixedMemosBatch",
  "markNotificationRead",
  "previewAssignments",
  "previewCleaningPerformerCorrection",
  "previewDeveloperRoomCatalogImport",
  "previewDeveloperRoomDeactivation",
  "previewDeveloperRoomTypeCapacity",
  "previewReservationBookability",
  "previewReservationRoomMove",
  "previewRoomPinImport",
  "previewRoomReadyCorrection",
  "revealRoomPin",
  "runDeveloperDiagnostics",
  "syncOfflineCompletion"
]);
for (const entry of operations.filter(({ method }) => method !== 'get')) {
  const { method, operation } = entry;
  const parameters = operationParameters(entry);
  assert(
    allowedWithoutIdempotency.has(operation.operationId) || parameters.some((parameter) => parameter.name === 'Idempotency-Key' && parameter.in === 'header' && parameter.required === true),
    `${method.toUpperCase()} ${operation.operationId} is missing Idempotency-Key.`,
  );
}

const casOperations = operations.filter(({ operation }) => schemaHasProperty(resolveRef(operation.requestBody)?.content?.['application/json']?.schema, 'expectedVersion'));
assertExactOperationSet(casOperations, [
  "administrativelyCloseComplaint",
  "cancelManualCleaningRequest",
  "cancelReservation",
  "carryForwardPayrollCycle",
  "carryLatePayrollEarning",
  "changeDeveloperRoomTypeCapacity",
  "changeReservation",
  "changeRoomMasterData",
  "closeComplaint",
  "confirmAssignmentDurationPolicy",
  "correctComplaintDecision",
  "createComplaint",
  "createManualMaidPenalty",
  "deactivateDeveloperRoom",
  "decideAvailabilityChange",
  "decideCheckoutIncident",
  "decideComplaint",
  "manualCheckoutReservation",
  "materializeComplaintRework",
  "previewDeveloperRoomDeactivation",
  "previewDeveloperRoomTypeCapacity",
  "publishCleaningTemplate",
  "publishRecleanTemplate",
  "reconfirmPayrollRemittanceMarker",
  "recordPayrollCorrection",
  "recordPayrollPaymentCheck",
  "recordPayrollPaymentPaid",
  "reopenPayrollPaymentAttempt",
  "requestAvailabilityChange",
  "requestCurrentDeviceTestPush",
  "requestRoomPinSheetFullResync",
  "respondComplaint",
  "retireWebPushSubscription",
  "reversePayrollSource",
  "setPayrollRemittanceMarker",
  "setRoomFixedMemo",
  "setRoomTypeCleaningFee",
  "startComplaintReview",
  "startPayrollCycle",
  "submitAvailability"
], 'CAS');
for (const { method, operation } of casOperations) {
  const requestSchema = resolveRef(operation.requestBody)?.content?.['application/json']?.schema;
  assert(schemaRequiresProperty(requestSchema, 'expectedVersion'), `${method.toUpperCase()} ${operation.operationId} must require expectedVersion.`);
}

const cursorOperations = operations.filter((entry) => operationParameters(entry).some((parameter) => parameter.name === 'cursor' && parameter.in === 'query'));
assertExactOperationSet(cursorOperations, [
  "listAssignmentChangeRequests",
  "listCheckoutIncidents",
  "listCleaningHistory",
  "listComplaintHistory",
  "listComplaints",
  "listDeveloperActivityEvents",
  "listDeveloperAuditEvents",
  "listNotifications",
  "listOfflineQuarantines",
  "listPayrollCycles",
  "listPayrollEntries",
  "listPayrollRemittanceMarkerHistory",
  "listPayrollWorkDetails",
  "listPendingInspections",
  "listReservations",
  "listRoomCandles",
  "listRoomIssues",
  "listRoomOperationBlocks",
  "listRoomReports",
  "listWorkHistory"
], 'cursor');

const errorEnvelopeRef = '#/components/schemas/ErrorEnvelope';
const allowedWithoutStandardErrors = new Set(['getHealth', 'getOpenApiDocument', 'getSwaggerUi']);
for (const { path, method, operation } of operations) {
  const errorResponses = Object.entries(operation.responses ?? {}).filter(([status]) => Number(status) >= 400);
  assert(
    allowedWithoutStandardErrors.has(operation.operationId) || errorResponses.length > 0,
    `${method.toUpperCase()} ${path} has no standard error response.`,
  );
  for (const [status, responseInput] of errorResponses) {
    const response = resolveRef(responseInput);
    const responseRef = response.content?.['application/json']?.schema?.$ref;
    const previewConflict = operation.operationId === 'previewAssignments' && status === '409' && responseRef === '#/components/schemas/AssignmentPreviewUnconfirmed';
    const roomMoveConflict=['previewReservationRoomMove','commitReservationRoomMove'].includes(operation.operationId)&&status==='409'&&responseRef==='#/components/schemas/RoomChangeConflictEnvelope';
    assert(responseRef === errorEnvelopeRef || previewConflict || roomMoveConflict, `${method.toUpperCase()} ${path} ${status} lost the stable error envelope.`);
  }
}

assertExactOperationSet(operations.filter(entry=>entry.method!=='get'&&!operationParameters(entry).some(p=>p.in==='header'&&p.name==='Idempotency-Key'&&p.required===true)), [...allowedWithoutIdempotency], 'Non-idempotent exceptions');

for(const name of ['ErrorEnvelope','RoomChangeConflictEnvelope']){const envelope=document.components.schemas[name];assert(envelope?.required?.includes('error')&&envelope.required.includes('requestId')&&envelope.properties.requestId.type==='string'&&envelope.properties.error.required.includes('code')&&envelope.properties.error.required.includes('message')&&envelope.properties.error.properties.code.$ref==='#/components/schemas/ErrorCode', 'Stable error envelope weakened: '+name);}

const forbiddenPropertyNames = new Set(['serviceRoleKey', 'supabaseServiceRoleKey', 'pinPlaintext', 'pinHash', 'pinCiphertext', 'accessTokenHash', 'refreshTokenHash']);
const visitProperties = (value, location = '#') => {
  if (!value || typeof value !== 'object') return;
  if (value.properties) {
    for (const key of Object.keys(value.properties)) assert(!forbiddenPropertyNames.has(key), `Forbidden sensitive field ${key} exposed at ${location}.`);
  }
  for (const [key, child] of Object.entries(value)) visitProperties(child, `${location}/${key}`);
};
visitProperties(document.components?.schemas);

assert(manifest.backendSourceCommit === '7bb034dc16c32d3f530c9f2361b651a2a1591c5e', 'Backend source commit identity changed without regeneration review.');
assert(manifest.snapshotSha256 === sha256(snapshotBytes), 'OpenAPI snapshot hash does not match the manifest.');
assert(manifest.generatedSha256 === sha256(generated), 'Generated TypeScript hash does not match the manifest.');
assert(manifest.pathCount === Object.keys(document.paths).length && manifest.operationCount === operations.length, 'Manifest inventory is stale.');
assert(generated === ('/**\n * This file was auto-generated by openapi-typescript.\n * Do not make direct changes to the file.\n */\n\n' + astToString(await openapiTS(document))), 'Generated TypeScript is stale; run npm run contract:generate.');

process.stdout.write(`Contract check passed: ${manifest.pathCount} paths / ${manifest.operationCount} operations / ${casOperations.length} CAS commands / ${cursorOperations.length} cursor lists.\n`);
