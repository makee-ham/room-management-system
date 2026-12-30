// Generated from the canonical OpenAPI v0.6.0.
// Do not edit generated types directly.
export type AssignmentNoShowRequest = unknown | unknown;

export type AssignmentNoShowReceipt = {
  status: "cancelled";
  cleaningTargetId: string;
  assignmentId: string;
  attemptId: string | null;
  reasonCode: "GUEST_NO_SHOW";
};

export type CleaningPayRequest = {
  expectedRevision: number;
  expectedPayRevision: number;
  expectedAmount: number;
  kind: "total" | "bomb_bonus";
  amount: number;
  reason: string;
};

export type CleaningPayResult = {
  submissionId: string;
  kind: "total" | "bomb_bonus";
  revision: number;
  payRevision: number;
  currentAmount: number;
  bonusStatus: "none" | "pending" | "confirmed" | "declined";
  bonusAmount: number | null;
  previousAmount: number;
  delta: number;
  adjustmentId: string | null;
  availableWeekStart: string | null;
};

export type CleaningPayHistoryEntry = {
  kind?: "total" | "bomb_bonus";
  revision?: number;
  payRevision?: number;
  previousAmount?: number;
  currentAmount?: number;
  reason?: string;
  decidedBy?: string;
  decidedAt?: string;
};

export type CleaningRevisionRequest = {
  expectedRevision: number;
  changes: {
  photoIds: Array<string>;
  candleCount: number;
  roomIssues: Array<CleaningRevisionReport>;
  bombReport: null | CleaningRevisionBombReport;
};
};

export type CleaningRevisionResult = {
  submissionId: string;
  revision: number;
  editableUntil: string;
  canEdit: boolean;
  bombReported: boolean;
};

export type CleaningRevisionReport = {
  memo: string;
  evidencePhotoIds: Array<string>;
};

export type CleaningRevisionBombReport = {
  memo: string;
  evidencePhotoIds: Array<string>;
};

export type SubmissionCompletion = {
  revision: number;
  editableUntil: string;
  canEdit: boolean;
  bombReported: boolean;
} | null;

export type SubmissionPay = {
  payRevision: number;
  currentAmount: number | null;
  bonusStatus: "none" | "pending" | "confirmed" | "declined";
  bonusAmount: number | null;
} | null;

export type CurrentAttemptBatchRequest = {
  assignmentIds: Array<string>;
};

export type CurrentAttemptBatchResponse = {
  items: Array<{
  assignmentId: string;
  assignmentRevision: number;
  attempt: CurrentAttemptSummary | null;
}>;
};

export type NotificationUnreadCount = {
  unreadCount: number;
};

export type ComplaintSourcePage = {
  items: Array<{
  inspectionDecisionId: string;
  submissionId: string;
  roomId: string;
  roomNumber: string;
  maidProfileId: string;
  workDate: string;
  inspectionOutcome: "approved" | "rejected";
  sourceKind: "original" | "inspection_reclean" | "complaint_reclean";
  decidedAt: string;
}>;
  nextAfterDecisionId: string | null;
};

export type ManualMaidPenaltyRequest = {
  maidProfileId: string;
  penaltyScore: number;
  reason: string;
  expectedVersion: 0;
};

export type Complaint = {
  id: string;
  roomId: string | null;
  cleaningTargetId: string | null;
  cleaningAttemptId: string | null;
  submissionId: string | null;
  inspectionDecisionId: string | null;
  originalEarningId: string | null;
  maidProfileId: string;
  category: ComplaintCategory | "manual_penalty";
  reason?: string;
  status: ComplaintStatus;
  version: number;
  currentDecisionId: string | null;
  firstDecidedAt: string | null;
  responseDeadline: string | null;
  receivedAt: string;
  updatedAt: string;
  currentDecision: ComplaintDecision | null;
  maidResponse: ComplaintMaidResponse | null;
  reworkDecision: ComplaintReworkDecision | null;
  administrativeCloseEligibleReasonCode?: ComplaintAdministrativeCloseReason;
  administrativeClosure?: {
  reasonCode: ComplaintAdministrativeCloseReason;
  occurredAt: string;
  actorProfileId?: string;
};
};

export type ComplaintHistoryEvent = {
  reason?: string;
  eventId: number;
  eventType: "received" | "review_started" | "decided" | "acknowledged" | "appealed" | "closed" | "corrected" | "rework_materialized";
  fromStatus?: "received" | "under_review" | "decided" | "acknowledged" | "appealed" | "closed";
  toStatus: ComplaintStatus;
  caseVersion: number;
  occurredAt: string;
  decision?: ComplaintDecision;
  maidResponse?: ComplaintMaidResponse;
  compensationDecisionId?: string;
  administrativeCloseReasonCode?: ComplaintAdministrativeCloseReason;
  actorProfileId?: string;
};

export type DeveloperRoomCatalogWorkbook = unknown | unknown;

export type DeveloperRoomCatalogImportPreview = {
  impactFingerprint: string | null;
  expiresAt: string | null;
  canApply: boolean;
  rows: Array<{
  sheet: "roomTypes" | "rooms";
  rowNumber: number;
  status: "new" | "unchanged" | "error";
  reasonCode: null | "INVALID_ROW" | "DUPLICATE_ROW" | "DUPLICATE_TYPE_CODE" | "DUPLICATE_ROOM_NUMBER" | "TYPE_INACTIVE" | "TYPE_MISMATCH" | "TYPE_NOT_FOUND" | "TYPE_INVALID" | "ROOM_INACTIVE" | "ROOM_TYPE_MISMATCH";
}>;
  counts: {
  newTypes: number;
  newRooms: number;
  unchanged: number;
  errors: number;
};
};

export type DeveloperRoomCatalogImportResult = {
  createdTypes: number;
  createdRooms: number;
  skippedRows: number;
};

export type CleaningHistorySubmission = {
  completion?: SubmissionCompletion;
  pay?: SubmissionPay;
  payHistory?: Array<CleaningPayHistoryEntry> | null;
  version?: number;
  current?: boolean | null;
  currentRevision?: number | null;
  submittedBy?: string;
  performerProfileId?: string;
  performerDisplayName?: string;
  roomNumber?: string | null;
  roomTypeCode?: string | null;
  roomTypeName?: string | null;
  id: string;
  attemptId: string;
  status: "submitted" | "superseded" | "approved" | "rejected";
  inspectionReasonCode?: string | null;
  inspectionReasonText?: string | null;
  roomIssues?: SubmissionRoomIssues;
  fieldCompletedAt: string | null;
  submittedAt?: string;
  candleCount?: number;
  reviewContext: SubmissionReviewContext;
  bombReport?: {
  id?: string;
  memo?: string;
  reportedAt?: string;
  evidencePhotoIds?: Array<string>;
} | null;
  photos: Array<{
  photoId: string;
  slotKey: string;
  label: string | null;
  mediaAvailability: "available" | "expired" | "purged" | "unavailable";
  expiresAt: string | null;
}>;
};

export type RoomIssueReportEnvelope = {
  roomIssue: {
  id: string;
  attemptId: string;
  evidenceCount: number;
};
};

export type ErrorCode = "VALIDATION_ERROR" | "CLEANING_HISTORY_MAID_SCOPE_REQUIRED" | "CLEANING_HISTORY_ACCESS_REQUIRED" | "ACTIVE_SESSION_REQUIRED" | "INVALID_CLEANING_HISTORY_QUERY" | "CLEANING_HISTORY_QUERY_FAILED" | "CLEANING_REVISION_ACCESS_REQUIRED" | "CLEANING_REVISION_CLOSED" | "INVALID_CLEANING_REVISION" | "INVALID_CLEANING_PAY_QUERY" | "CLEANING_PAY_SOURCE_NOT_FOUND" | "CLEANING_PAY_STALE" | "CLEANING_PAY_UNCHANGED" | "CLEANING_BONUS_UNAVAILABLE" | "SUBMISSION_VERSION_CONFLICT" | "PHOTO_MEDIA_UNAVAILABLE" | "PHOTO_EVIDENCE_INCOMPLETE" | "BOMB_REPORT_SEALED" | "SUBMISSION_INVALID_TRANSITION" | "INVALID_ROOM_ISSUE_REPORT" | "INVALID_ROOM_IMPORT" | "DEVELOPER_ROOM_CATALOG_FAILED" | "ROOM_ISSUE_EVIDENCE_INVALID" | "ROOM_ISSUE_REPORT_ACCESS_REQUIRED" | "INVALID_PHONE" | "REQUEST_TOO_LARGE" | "PHOTO_BODY_TIMEOUT" | "MISSING_ACCESS_TOKEN" | "INVALID_ACCESS_TOKEN" | "PROFILE_NOT_FOUND" | "ACCOUNT_INACTIVE" | "ACCOUNT_EXECUTION_LIFECYCLE_REQUIRED" | "ATTEMPT_ACCESS_REQUIRED" | "ATTEMPT_NOT_FOUND" | "ATTEMPT_VERSION_CONFLICT" | "ASSIGNMENT_NOT_NOTIFIED" | "ATTEMPT_INVALID_TRANSITION" | "MAID_ALREADY_IN_PROGRESS" | "ATTEMPT_COMMAND_FAILED" | "ATTEMPT_SUMMARY_QUERY_FAILED" | "PERFORMER_CORRECTION_FAILED" | "PERFORMER_CORRECTION_INVALID" | "PERFORMER_CORRECTION_NOT_FOUND" | "PERFORMER_CORRECTION_CONFLICT" | "PERFORMER_CORRECTION_STALE" | "CAPABILITY_ACCESS_REQUIRED" | "LIMITED_DISCOVERY_LIMIT_EXCEEDED" | "LIMITED_SESSION_LIMIT_EXCEEDED" | "PHOTO_RETENTION_DELETE_PREPARED" | "ACCOUNT_VERSION_CONFLICT" | "CLEANING_WINDOW_NOT_EXPIRED" | "ASSIGNMENT_SCHEDULE_INVALID" | "ROLLOVER_NOT_ALLOWED" | "INVALID_ATTEMPT_COMMAND" | "ATTEMPT_ACTIVATION_NOT_ALLOWED" | "CLEANING_SERVICE_DATE_NOT_DUE" | "CLEANING_SERVICE_DATE_EXPIRED" | "CLEANING_WINDOW_NOT_OPEN" | "CLEANING_WINDOW_EXPIRED" | "CHECKOUT_NOT_MATERIALIZED" | "RECLEAN_MAID_IMMUTABLE" | "RECLEAN_ORIGINAL_MAID_UNAVAILABLE" | "RECLEAN_WINDOW_NOT_AVAILABLE" | "INSPECTION_RECLEAN_RECOVERY_REQUIRED" | "INSPECTION_RECLEAN_RECOVERY_INPUT_INVALID" | "INSPECTION_RECLEAN_RECOVERY_NOT_ALLOWED" | "INSPECTION_RECLEAN_RECOVERY_FAILED" | "PREVIOUS_ROOM_WORKFLOW_ACTIVE" | "SESSION_REVOKED" | "AUTH_CONTEXT_UNAVAILABLE" | "INVALID_CREDENTIALS" | "ACCOUNT_LOCKED" | "LOGIN_RATE_LIMITED" | "LOGIN_CLIENT_ID_UNAVAILABLE" | "LOGIN_RATE_LIMIT_UNAVAILABLE" | "ACTIVITY_LOG_UNAVAILABLE" | "AUTH_LOOKUP_FAILED" | "LOGIN_STATE_UPDATE_FAILED" | "INVALID_CURRENT_PASSWORD" | "AUTH_PASSWORD_CHANGE_FAILED" | "PASSWORD_STATE_INCONSISTENT" | "PASSWORD_STATE_UPDATE_FAILED" | "PASSWORD_CHANGE_RECEIPT_FAILED" | "PASSWORD_CHANGE_IN_PROGRESS" | "PASSWORD_CHANGE_SESSION_MISMATCH" | "PASSWORD_VERIFICATION_RATE_LIMITED" | "PASSWORD_VERIFICATION_RATE_LIMIT_UNAVAILABLE" | "PASSWORD_VERIFICATION_SESSION_REVOKE_FAILED" | "PASSWORD_RESET_STATE_UPDATE_FAILED" | "PASSWORD_CHANGE_REQUIRED" | "ACCOUNT_MANAGER_REQUIRED" | "ADMIN_REQUIRED" | "ASSIGNMENT_ACCESS_REQUIRED" | "ASSIGNMENT_INSTRUCTION_INVALID" | "ASSIGNMENT_NO_SHOW_INVALID" | "ASSIGNMENT_NO_SHOW_CONFLICT" | "ASSIGNMENT_NO_SHOW_FAILED" | "DEVELOPER_REQUIRED" | "DEVELOPER_PROJECTION_FAILED" | "DATABASE_UNREACHABLE" | "MIGRATION_DRIFT" | "RLS_CONFIGURATION_INVALID" | "SCHEDULER_NOT_CONFIGURED" | "SCHEDULER_ACTOR_INVALID" | "SCHEDULER_DEGRADED" | "SCHEDULER_HEARTBEAT_FAILED" | "DIAGNOSTIC_TIMEOUT" | "DIAGNOSTICS_RATE_LIMITED" | "ACCOUNT_NOT_FOUND" | "DEVELOPER_ACCOUNT_PROTECTED" | "LAST_ACTIVE_ADMIN_REQUIRED" | "ACCOUNT_MUST_BE_INACTIVE" | "DEPARTED_ACCOUNT_IMMUTABLE" | "IDEMPOTENCY_KEY_REUSED" | "RESERVED_IDEMPOTENCY_KEY" | "DEACTIVATION_MUST_BE_FINISHED" | "PHONE_ALREADY_REGISTERED" | "LOGIN_ID_CONFLICT" | "PHONE_REQUIRED_FOR_RESET" | "AUTH_USER_CREATE_FAILED" | "AUTH_USER_UPDATE_FAILED" | "AUTH_PASSWORD_RESET_FAILED" | "ACCOUNT_AUTH_STATE_INCONSISTENT" | "ACCOUNT_COMMAND_FAILED" | "FORBIDDEN" | "MAID_REQUIRED" | "AVAILABILITY_ACCESS_REQUIRED" | "ACTIVE_MAID_REQUIRED" | "CLEANING_TARGET_NOT_FOUND" | "ASSIGNMENT_VERSION_CONFLICT" | "ASSIGNMENT_TARGET_STATE_INVALID" | "ASSIGNMENT_SEQUENCE_CONFLICT" | "ASSIGNMENT_NOT_FOUND" | "ASSIGNMENT_IMPACT_CHANGED" | "ASSIGNMENT_DRAFT_STALE_SCHEDULE" | "ASSIGNMENT_AVAILABILITY_REQUIRED" | "ASSIGNMENT_AVAILABILITY_STALE" | "ASSIGNMENT_MAID_UNAVAILABLE" | "ASSIGNMENT_WINDOW_EXPIRED" | "ASSIGNMENT_COMMIT_NOT_ALLOWED" | "ASSIGNMENT_COMMAND_FAILED" | "ASSIGNMENT_PREVIEW_DATE_NOT_ALLOWED" | "ASSIGNMENT_DURATION_POLICY_RETIRED" | "ASSIGNMENT_PREVIEW_LIMIT_EXCEEDED" | "ASSIGNMENT_PREVIEW_FAILED" | "INVALID_ASSIGNMENT_DURATION_POLICY" | "ASSIGNMENT_DURATION_POLICY_VERSION_CONFLICT" | "ACTIVE_ADMIN_REQUIRED" | "AVAILABILITY_APPROVAL_REQUIRED" | "AVAILABILITY_WEEK_OUT_OF_RANGE" | "PAST_AVAILABILITY_DATE_NOT_ALLOWED" | "CHANGE_REQUEST_BEFORE_DEADLINE" | "STALE_VERSION" | "PENDING_CHANGE_REQUEST_EXISTS" | "INVALID_TRANSITION" | "AVAILABILITY_NOT_FOUND" | "CHANGE_REQUEST_NOT_FOUND" | "WEEK_START_MUST_BE_MONDAY" | "AVAILABILITY_DATES_MUST_BE_UNIQUE" | "AVAILABILITY_DATE_OUTSIDE_WEEK" | "AVAILABILITY_COMMAND_FAILED" | "INVALID_GUEST_NAME" | "INVALID_GUEST_COUNT" | "INVALID_RESERVATION_SCHEDULE" | "STANDARD_RESERVATION_REQUIRES_END" | "DAY_USE_RESERVATION_REQUIRES_END" | "DAY_USE_DATE_MISMATCH" | "RESERVATION_TYPE_IMMUTABLE" | "RESERVATION_END_IMMUTABLE" | "BOOKABILITY_RANGE_TOO_LARGE" | "INVALID_ROOM_TYPE_FILTER" | "EXCLUDE_RESERVATION_NOT_FOUND" | "EXCLUDE_RESERVATION_NOT_ELIGIBLE" | "INVALID_RESERVATION_RANGE" | "RESERVATION_RANGE_TOO_LARGE" | "INVALID_RESERVATION_CURSOR" | "RESERVATION_CURSOR_NOT_CONFIGURED" | "INVALID_MOVE_EFFECTIVE_AT" | "RESERVATION_OVERLAP" | "TARGET_ROOM_OVERLAP" | "TARGET_ROOM_BLOCKED" | "TARGET_ROOM_NOT_READY" | "PIN_LEASE_ACTIVE" | "OPEN_ENDED_STAY_REQUIRES_END" | "ROOM_ALLOCATION_BLOCKED" | "RESERVATION_NOT_FOUND" | "CLEANING_REQUEST_NOT_FOUND" | "CLEANING_TEMPLATE_NOT_CONFIGURED" | "INVALID_CLEANING_TEMPLATE" | "INVALID_CLEANING_TEMPLATE_SLOTS" | "CLEANING_TEMPLATE_VERSION_CONFLICT" | "ACTIVE_ACCOUNT_REQUIRED" | "UNSUPPORTED_MEDIA_TYPE" | "IDEMPOTENCY_CONFLICT" | "IDEMPOTENCY_KEY_CONFLICT" | "CLEANING_TEMPLATE_VERSION_EXHAUSTED" | "CLEANING_TEMPLATE_COMMAND_FAILED" | "INVALID_MANUAL_CLEANING_REQUEST" | "ACTIVE_STAY_RESERVATION_REQUIRED" | "STAYOVER_ACCESS_WINDOW_INVALID" | "VACANT_ROOM_REQUIRED" | "RESERVATION_ROOM_MISMATCH" | "NOT_MANUAL_CLEANING_REQUEST" | "REPLAN_REQUIRED" | "CHECKED_OUT_RESERVATION_IMMUTABLE" | "RESERVATION_EXTENSION_ACCESS_CONFLICT" | "RESERVATION_EXTENSION_REPLAN_REQUIRED" | "CHECKOUT_INCIDENT_OPEN" | "OCCUPIED_RESERVATION_SCHEDULE_LOCKED" | "MANUAL_CHECKOUT_REQUIRED" | "SCHEDULE_LOCKED" | "CONFLICT" | "RESERVATION_COMMAND_FAILED" | "RESERVATION_PII_KEY_INVALID" | "RESERVATION_PII_KEYRING_INVALID" | "RESERVATION_PII_DECRYPT_FAILED" | "COMPLAINT_ACCESS_REQUIRED" | "COMPLAINT_MAID_MISMATCH" | "COMPLAINT_NOT_FOUND" | "INVALID_COMPLAINT_CATEGORY" | "INVALID_COMPLAINT_SOURCE_QUERY" | "INVALID_COMPLAINT_FINDING" | "INVALID_COMPLAINT_PENALTY" | "INVALID_REWORK_DECISION" | "INVALID_COMPLAINT_RESPONSE" | "COMPLAINT_APPEAL_REASON_REQUIRED" | "COMPLAINT_APPEAL_REASON_FORBIDDEN" | "COMPLAINT_PERIOD_INVALID" | "COMPLAINT_PAGE_LIMIT_INVALID" | "INVALID_COMPLAINT_CURSOR" | "INVALID_COMPLAINT_REWORK" | "COMPLAINT_COMPENSATION_AMOUNT_INVALID" | "COMPLAINT_SOURCE_NOT_APPROVED" | "COMPLAINT_SOURCE_NOT_INSPECTED" | "COMPLAINT_RESPONSE_REQUIRED" | "INVALID_COMPLAINT_ADMINISTRATIVE_CLOSE_REASON" | "COMPLAINT_ADMINISTRATIVE_CLOSE_NOT_ELIGIBLE" | "COMPLAINT_APPEAL_UNRESOLVED" | "COMPLAINT_RESPONSE_ALREADY_RECORDED" | "COMPLAINT_DECISION_REQUIRED" | "COMPLAINT_REWORK_MAID_UNAVAILABLE" | "COMPLAINT_REWORK_WINDOW_UNAVAILABLE" | "COMPLAINT_REWORK_NOT_CONFIRMED" | "COMPLAINT_REWORK_ALREADY_MATERIALIZED" | "COMPLAINT_REWORK_DECISION_STALE" | "COMPLAINT_REWORK_PRESTART_FROZEN" | "RECLEAN_TEMPLATE_NOT_CONFIGURED" | "COMPLAINT_INVALID_TRANSITION" | "COMPLAINT_COMMAND_FAILED" | "INVALID_INSPECTION_CURSOR" | "INSPECTION_CURSOR_NOT_CONFIGURED" | "INSPECTION_PAGE_LIMIT_INVALID" | "INSPECTION_RESPONSE_TOO_LARGE" | "INVALID_WORK_HISTORY_QUERY" | "INVALID_WORK_HISTORY_CURSOR" | "WORK_HISTORY_ACCESS_REQUIRED" | "WORK_HISTORY_MAID_SCOPE_REQUIRED" | "WORK_HISTORY_MAID_NOT_FOUND" | "WORK_HISTORY_QUERY_FAILED" | "INVALID_ROOM_OPERATION_QUERY" | "INVALID_ROOM_OPERATION_CURSOR" | "ROOM_OPERATION_CURSOR_NOT_CONFIGURED" | "ROOM_OPERATION_PAGE_LIMIT_INVALID" | "ROOM_OPERATION_RESPONSE_TOO_LARGE" | "NOTIFICATION_ACCESS_REQUIRED" | "NOTIFICATION_NOT_FOUND" | "INVALID_NOTIFICATION_CURSOR" | "NOTIFICATION_CURSOR_NOT_CONFIGURED" | "NOTIFICATION_RESPONSE_TOO_LARGE" | "NOTIFICATION_QUERY_FAILED" | "PAYROLL_ACCESS_REQUIRED" | "PAYROLL_MAID_NOT_FOUND" | "PAYROLL_WEEK_MUST_START_MONDAY" | "PAYROLL_PAGE_LIMIT_INVALID" | "PAYROLL_PAGE_KIND_INVALID" | "PAYROLL_CURSOR_INVALID" | "PAYROLL_CURSOR_NOT_CONFIGURED" | "PAYROLL_RESPONSE_TOO_LARGE" | "INVALID_EXPECTED_VERSION" | "PAYROLL_WEEK_NOT_CLOSED" | "PAYROLL_CYCLE_NOT_OPEN" | "NO_PAYROLL_AMOUNT" | "PAYROLL_NONPOSITIVE_REQUIRES_CARRY" | "PAYROLL_POSITIVE_REQUIRES_START" | "PAYROLL_CYCLE_ECONOMICALLY_FROZEN" | "PAYROLL_SOURCE_PAYMENT_UNCERTAIN" | "PAYROLL_SOURCE_ALREADY_REVERSED" | "PAYROLL_ROOT_ENTITLEMENT_NEGATIVE" | "STALE_ADJUSTMENT_VERSION" | "PAYROLL_LATE_EARNING_ALREADY_CARRIED" | "PAYROLL_EARNING_NOT_LATE" | "PAYROLL_LATE_CARRY_TARGET_FROZEN" | "PAYROLL_EARLIER_CARRY_PENDING" | "PAYROLL_PRIOR_LATE_EARNING_PENDING" | "PAYROLL_SOURCE_NOT_FOUND" | "PAYROLL_ADJUSTMENT_INVALID" | "PAYROLL_ADDITION_INVALID" | "PAYROLL_AMOUNT_LIMIT_EXCEEDED" | "PAYROLL_PAYMENT_ATTEMPT_NOT_FOUND" | "PAYROLL_PAYMENT_ATTEMPT_TERMINAL" | "PAYROLL_PAYMENT_TRANSITION_INVALID" | "PAYROLL_PAYMENT_REFERENCE_ALREADY_USED" | "PAYROLL_PAYMENT_REFERENCE_INVALID" | "PAYROLL_PAYMENT_METHOD_INVALID" | "PAYROLL_PAYMENT_REASON_INVALID" | "PAYROLL_PAYMENT_REOPEN_REASON_INVALID" | "PAYROLL_PAYMENT_RESULT_AMOUNT_MISMATCH" | "PAYROLL_COMMAND_FAILED" | "ROOM_NOT_FOUND" | "ROOM_FIXED_MEMO_FORBIDDEN" | "ROOM_FIXED_MEMO_INVALID" | "ROOM_FIXED_MEMO_RESPONSE_INVALID" | "ROOM_TYPE_NOT_FOUND" | "ROOM_TYPE_CAPACITY_INVALID" | "ROOM_TYPE_CAPACITY_ACTIVE_RESERVATION_CONFLICT" | "ROOM_TYPE_CAPACITY_PREVIEW_STALE" | "ROOM_TYPE_VERSION_CONFLICT" | "ROOM_NUMBER_ALREADY_EXISTS" | "ROOM_TYPE_INACTIVE" | "ROOM_INACTIVE" | "ROOM_ALREADY_INACTIVE" | "ROOM_DEACTIVATION_BLOCKED" | "ROOM_DEACTIVATION_PREVIEW_STALE" | "ROOM_VERSION_CONFLICT" | "GUEST_COUNT_EXCEEDS_ROOM_TYPE_CAPACITY" | "ROOM_OPERATION_NOT_FOUND" | "INVALID_ROOM_PIN" | "INVALID_PIN_TRANSFER_REQUEST" | "ROOM_PIN_TRANSFER_NOT_CONFIGURED" | "ROOM_PIN_TRANSFER_STALE" | "ROOM_PIN_TRANSFER_BUSY" | "ROOM_PIN_IMPORT_SOURCE_UNAVAILABLE" | "ROOM_PIN_TRANSFER_FAILED" | "INVALID_PIN_BOOTSTRAP_LIMIT" | "INVALID_PIN_BOOTSTRAP" | "ROOM_PIN_BOOTSTRAP_CONFIG_INVALID" | "ROOM_PIN_BOOTSTRAP_FAILED" | "ROOM_PIN_KEY_UNAVAILABLE" | "ROOM_PIN_CRYPTO_CONFIG_INVALID" | "ROOM_PIN_DECRYPT_FAILED" | "ROOM_PIN_COMMAND_FAILED" | "STALE_PIN_VERSION" | "ROOM_NUMBER_CHANGED" | "ROOM_PIN_REISSUE_REQUIRED" | "ROOM_PIN_MISMATCH_UNRESOLVED" | "SHEET_PIN_CONFIRMATION_NOT_ALLOWED" | "SHEET_PIN_CONFIRMATION_RATE_LIMITED" | "SHEET_PIN_NOT_MATCHED" | "ROOM_PIN_RECOVERY_NOT_CONFIGURED" | "ROOM_PIN_RECOVERY_FAILED" | "WEB_PUSH_TEST_RATE_LIMITED" | "WEB_PUSH_TEST_RESULT_EXPIRED" | "WEB_PUSH_SUBSCRIPTION_NOT_FOUND" | "WEB_PUSH_ACCESS_REQUIRED" | "WEB_PUSH_STALE_VERSION" | "WEB_PUSH_REGISTRATION_EXPIRED" | "INVALID_PIN_CHANGE_REASON" | "PIN_CHANGE_IN_PROGRESS_REQUIRED" | "PIN_CHANGE_IN_PROGRESS" | "PIN_CHANGE_LEASE_EXPIRED" | "PIN_CHANGE_LEASE_NOT_RESOLVABLE" | "PIN_REVEAL_AUTHORIZATION_CHANGED" | "GENERATED_PIN_REVEAL_NOT_ALLOWED" | "GENERATED_PIN_CONFIRMATION_NOT_ALLOWED" | "ROOM_PIN_UNCONFIGURED" | "ROOM_PIN_SHEET_OPERATOR_REQUIRED" | "ROOM_PIN_SHEET_NOT_CONFIGURED" | "ROOM_PIN_SHEET_OPERATION_FAILED" | "ROOM_PIN_SHEET_RESPONSE_TOO_LARGE" | "ROOM_PIN_SHEET_FULL_RESYNC_STALE" | "ROOM_PIN_SHEET_WORKER_BUSY" | "ROOM_PIN_SHEET_FULL_RESYNC_PENDING" | "ROOM_PIN_SHEET_ROOM_MASTER_INVALID" | "PIN_ACCESS_LEASE_REQUIRED" | "PIN_ENTITLEMENT_REQUIRED" | "PIN_ACCESS_REQUIRED" | "SENSITIVE_TEXT_NOT_ALLOWED" | "PIN_MATERIAL_NOT_ALLOWED" | "ROOM_TYPE_CLEANING_FEE_INVALID" | "ROOM_TYPE_CLEANING_FEE_RESPONSE_INVALID" | "ROOM_COMMAND_FAILED" | "ORIGIN_NOT_ALLOWED" | "ROUTE_NOT_FOUND" | "RUNTIME_NOT_CONFIGURED" | "INTERNAL_SERVER_ERROR" | "INVALID_PHOTO_BINARY" | "INVALID_POST_APPROVAL_ROOM_ISSUE" | "PHOTO_DECODER_UNAVAILABLE" | "PHOTO_DECODE_LIMIT_EXCEEDED" | "PHOTO_MEDIA_TYPE_UNSUPPORTED" | "PHOTO_PROVIDER_IDENTITY_CONFLICT" | "PHOTO_STORAGE_QUOTA_EXCEEDED" | "PHOTO_STORAGE_QUOTA_UNAVAILABLE" | "PHOTO_TOO_LARGE" | "PHOTO_UPLOAD_ADMISSION_EXPIRED" | "PHOTO_UPLOAD_FENCE_CONFLICT" | "PHOTO_UPLOAD_LIMIT_EXCEEDED" | "PHOTO_UPLOAD_RATE_LIMITED" | "PHOTO_UPLOAD_TIME_INVALID" | "POST_APPROVAL_ROOM_ISSUE_ACCESS_REQUIRED" | "POST_APPROVAL_ROOM_ISSUE_BODY_TOO_LARGE" | "POST_APPROVAL_ROOM_ISSUE_COMMAND_FAILED" | "POST_APPROVAL_ROOM_ISSUE_DRAFT_CONFLICT" | "POST_APPROVAL_ROOM_ISSUE_EVIDENCE_COMMAND_FAILED" | "POST_APPROVAL_ROOM_ISSUE_EVIDENCE_CONFLICT" | "POST_APPROVAL_ROOM_ISSUE_EVIDENCE_INVALID" | "POST_APPROVAL_ROOM_ISSUE_EVIDENCE_PROJECTION_INVALID" | "POST_APPROVAL_ROOM_ISSUE_EVIDENCE_RETRY_REQUIRED" | "POST_APPROVAL_ROOM_ISSUE_MEDIA_PURGED" | "POST_APPROVAL_ROOM_ISSUE_MEDIA_TYPE_INVALID" | "POST_APPROVAL_ROOM_ISSUE_PROJECTION_INVALID" | "POST_APPROVAL_ROOM_ISSUE_REPORT_SEALED" | "POST_APPROVAL_ROOM_ISSUE_SOURCE_UNAVAILABLE" | "POST_APPROVAL_ROOM_ISSUE_UPLOAD_NOT_ACCEPTED" | "ROOM_READY_CORRECTION_INVALID_INPUT" | "ROOM_READY_CONFIRMATION_REQUIRED" | "ROOM_READY_EARNING_ACKNOWLEDGEMENT_REQUIRED" | "ROOM_READY_CANDLE_CONFIRMATION_REQUIRED" | "ROOM_READY_PREVIEW_STALE" | "ROOM_READY_CORRECTION_BLOCKED" | "ROOM_READY_CORRECTION_LIMIT_EXCEEDED" | "ROOM_READY_CORRECTION_REQUIRED" | "ROOM_READY_CORRECTION_RESPONSE_INVALID" | "CLEANING_DUE_REPLAN_REQUIRED" | "ROOM_INITIAL_READINESS_INVALID_INPUT" | "ROOM_INITIAL_READINESS_NOT_ELIGIBLE" | "ROOM_INITIAL_READINESS_RESPONSE_INVALID" | "ROOM_FIELD_READINESS_INVALID_INPUT" | "ROOM_FIELD_READINESS_NOT_ELIGIBLE" | "ROOM_FIELD_READINESS_BLOCKED" | "ROOM_FIELD_READINESS_RESPONSE_INVALID";

export type ErrorEnvelope = {
  error: {
  code: ErrorCode;
  message: string;
};
  requestId: string;
};

export type RoomProjection = {
  arrival: RoomArrival | null;
  id: string;
  roomNumber: string;
  roomTypeCode: string;
  roomTypeName: string;
  elevatorZone: "A" | "B" | "C" | null;
  dataStatus: "verified" | "verification_required";
  stateVersion: number;
  serviceDate: string;
  projectionMode: RoomProjectionMode;
  detailConditionCodes: Array<RoomDetailConditionCode>;
  evaluatedAt: string;
  reservationPhase: "none" | "upcoming" | "current";
  serverTime: string;
  occupancyStatus: RoomOccupancyStatus;
  reservationLifecycle: RoomReservationLifecycle;
  readinessStatus: RoomReadinessStatus;
  primaryDisplayStatus: RoomPrimaryDisplayStatus;
  canonicalPrimaryDisplayStatus: RoomPrimaryDisplayStatus;
  initialReadinessStatus: "FIRST_USE_READY" | "NEEDS_CONFIRMATION" | "CONFIRMED" | "NOT_APPLICABLE" | null;
  displayStatusOverride: RoomPrimaryDisplayStatus | null;
  nextReservationId: string | null;
  nextCheckInAt: string | null;
  nextCheckOutAt: string | null;
  displayReservationId: string | null;
  displayCheckInAt: string | null;
  displayCheckOutAt: string | null;
  displayGuestCount: number | null;
  displayBaseOccupancy: number;
  blockingReasonCodes: Array<RoomBlockingReasonCode>;
  readinessReasonCodes: Array<RoomReadinessReasonCode>;
  occupied: boolean;
  cleaningRequired: boolean;
  candleCount: number;
  pinSyncStatus: "verified" | "mismatch" | "unconfigured";
  allocationBlocked: boolean;
  allocationReady: boolean;
  reasonCodes: Array<RoomReasonCode>;
};

export type RoomTypeCatalogItem = {
  id: string;
  code: string;
  displayName: string;
  baseCleaningFee: number;
  baseOccupancy: number;
  maxOccupancy: number;
  active: boolean;
  version: number;
  roomCount: number;
};

export type RoomTypeCatalogEnvelope = {
  items: Array<RoomTypeCatalogItem>;
};

export type Reservation = {
  id: string;
  roomId: string;
  reservationType: ReservationType;
  checkInAt: string;
  checkOutAt: string | null;
  guestCount: number;
  status: ReservationStatus;
  preparationObligationId: string;
  checkoutObligationId: string | null;
  version: number;
  roomStateVersion?: number;
  actualCheckInAt: string | null;
  actualCheckoutAt: string | null;
  cancelledAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type ReservationType = "standard" | "long_stay" | "day_use";

export type ReservationRangePageEnvelope = {
  reservations: Array<Reservation>;
  nextCursor: string | null;
  serverTime: string;
};

export type ReservationCreateRequest = ReservationStandardCreateRequest | ReservationDayUseCreateRequest | ReservationLongStayCreateRequest;

export type ReservationStandardCreateRequest = {
  roomId: string;
  reservationType: "standard";
  checkInAt: string;
  checkOutAt: string;
  guestCount: number;
  guestName?: string | null;
  expectedRoomVersion: number;
};

export type ReservationLongStayCreateRequest = {
  roomId: string;
  reservationType: "long_stay";
  checkInAt: string;
  checkOutAt: string | null;
  guestCount: number;
  guestName?: string | null;
  expectedRoomVersion: number;
};

export type ReservationChangeRequest = ReservationStandardChangeRequest | ReservationDayUseChangeRequest | ReservationLongStayChangeRequest;

export type ReservationStandardChangeRequest = {
  roomId: string;
  reservationType: "standard";
  checkInAt: string;
  checkOutAt: string;
  guestCount: number;
  guestName?: string | null;
  expectedVersion: number;
  reasonCode: ReasonCode;
};

export type ReservationLongStayChangeRequest = {
  roomId: string;
  reservationType: "long_stay";
  checkInAt: string;
  checkOutAt: string | null;
  guestCount: number;
  guestName?: string | null;
  expectedVersion: number;
  reasonCode: ReasonCode;
};

export type ReservationBookabilityReasonCode = "RESERVATION_OVERLAP" | "OCCUPIED" | "RESERVATION_CURRENT" | "CLEANING_REQUIRED" | "CANDLE_PRESENT" | "OPERATION_BLOCKED" | "ROOM_ISSUE_BLOCKED" | "DATA_UNCONFIRMED" | "PIN_MISMATCH" | "PIN_UNCONFIGURED" | "GUEST_COUNT_EXCEEDS_ROOM_TYPE_CAPACITY";

export type ReservationBookabilityCandidate = {
  roomId: string;
  roomNumber: string;
  roomTypeId: string;
  roomStateVersion: number;
  intervalBookable: boolean;
  checkInReady: boolean;
  reasonCodes: Array<ReservationBookabilityReasonCode>;
  evaluatedAt: string;
};

export type ReservationBookabilityPreviewRequest = ReservationBookabilityStandardPreviewRequest | ReservationBookabilityDayUsePreviewRequest | ReservationBookabilityLongStayPreviewRequest;

export type ReservationBookabilityStandardPreviewRequest = {
  reservationType: "standard";
  checkInAt: string;
  checkOutAt: string;
  guestCount?: number | null;
  excludeReservationId?: string | null;
  roomTypeIds?: Array<string>;
};

export type ReservationBookabilityLongStayPreviewRequest = {
  reservationType: "long_stay";
  checkInAt: string;
  checkOutAt: string | null;
  guestCount?: number | null;
  excludeReservationId?: string | null;
  roomTypeIds?: Array<string>;
};

export type ReservationBookabilityPreview = {
  reservationType: ReservationType;
  checkInAt: string;
  checkOutAt: string | null;
  guestCount: number | null;
  excludeReservationId: string | null;
  evaluatedAt: string;
  candidates: Array<ReservationBookabilityCandidate>;
  commitAuthority: "CREATE_OR_CHANGE_REVALIDATES";
};

export type ReservationBookabilityPreviewEnvelope = {
  preview: ReservationBookabilityPreview;
};

export type ReservationRoomMovePreviewRequest = {
  targetRoomId: string;
  effectiveAt?: string;
  reasonCode: ReservationRoomMoveReasonCode;
  expectedReservationVersion: number;
  expectedSourceRoomVersion: number;
  expectedTargetRoomVersion: number;
};

export type ReservationRoomMovePreview = {
  mode: ReservationRoomMoveMode;
  eligible: boolean;
  rejectionReasonCodes: Array<ReservationRoomMoveRejectionReasonCode>;
  blockingReasonCodes: Array<ReservationRoomMoveBlockingReasonCode>;
  warnings: Array<string>;
  targetBlockReasonCodes: Array<RoomBlockingReasonCode>;
  sourceOutcome: ReservationRoomMoveOutcome;
  targetOutcome: ReservationRoomMoveOutcome;
  impactFingerprint: string;
  evaluatedAt: string;
  expiresAt: string;
  effectiveAt: string;
  reservationId: string;
  reservationVersion: number;
  stayId: string;
  stayVersion: number;
  sourceSegmentId: string;
  sourceSegmentVersion: number;
  sourceRoomId: string;
  sourceRoomVersion: number;
  targetRoomId: string;
  targetRoomVersion: number;
  reservationType: ReservationType;
  checkInAt: string;
  checkOutAt: string | null;
  guestCount: number;
  preparationObligationId: string;
  checkoutObligationId: string | null;
  checkoutObligationVersion: number | null;
  plannedCheckoutTargetId: string | null;
  plannedCheckoutTargetVersion: number | null;
};

export type ReservationRoomMoveCommitRequest = {
  targetRoomId: string;
  expectedReservationVersion: number;
  expectedSourceRoomVersion: number;
  expectedTargetRoomVersion: number;
  evaluatedAt: string;
  expiresAt: string;
  effectiveAt: string;
  impactFingerprint: string;
  reasonCode: ReservationRoomMoveReasonCode;
};

export type ReservationRoomMoveResult = {
  reservation: Reservation;
  mode: ReservationRoomMoveMode;
  evaluatedAt: string;
  expiresAt: string;
  effectiveAt: string;
  movedAt: string;
  sourceRoomId: string;
  targetRoomId: string;
  sourceRoomVersion: number;
  targetRoomVersion: number;
  plannedCheckoutTargetId: string | null;
  plannedCheckoutTargetVersion: number | null;
  sourceOutcome: ReservationRoomMoveOutcome;
  targetOutcome: ReservationRoomMoveOutcome;
  stay?: ReservationRoomMoveStay;
  segments?: Array<ReservationRoomMoveSegment>;
  sourceCleaningTargetId?: string;
  pinAccessEndsAt?: string;
};

export type Assignment = {
  assignmentId: string;
  cleaningTargetId: string;
  roomId: string | null;
  roomNumber: string | null;
  maidProfileId: string;
  maidDisplayName: string;
  serviceDate: string;
  sequenceNumber: number;
  revision: number;
  isCurrent: boolean;
  planningDate?: string;
  targetAssignmentVersion: number;
  availableFrom: string | null;
  dueAt: string | null;
  notifiedAt: string | null;
  endedAt: string | null;
  createdAt: string;
  instructionMemo: string | null;
};

export type AssignmentDraftRequest = {
  instructionMemo?: string | null;
  cleaningTargetId: string;
  maidProfileId: string;
  sequenceNumber: number;
  expectedAssignmentVersion: number;
};

export type AssignmentPreviewRequest = {
  serviceDate: string;
  strategy?: "proximity" | "fee_balance" | "room_count_balance" | "balanced_zone_fee";
  previewSeed?: string;
};

export type AssignmentPreviewResult = {
  serviceDate: string;
  previewSeed: string;
  durationPolicy: null;
  durationPolicyStatus: "retired";
  durationPolicyRequired: false;
  decisionReady: true;
  inputFingerprint: string;
  fixedAssignments: Array<AssignmentPreviewRow>;
  proposedAssignments: Array<AssignmentPreviewRow>;
  remainingUnassignedTargets: Array<AssignmentPreviewRemainingTarget>;
  diagnostics: AssignmentPreviewDiagnostics;
  blockedTargets: Array<AssignmentPreviewBlockedTarget>;
  maidSummaries: Array<{
  maidProfileId: string;
  totalFee: number;
  fixedCount: number;
  proposedCount: number;
}>;
  objectiveScore: {
  completedTargetCount: number;
  feeSpread: number;
  feeDeviation: string;
  routeScore: {
  zoneChanges: number;
  floorDistance?: number;
  roomDistance: number;
};
};
};

export type AssignmentCommitImpact = {
  serviceDate: string;
  impactFingerprint: string;
  committableDrafts: Array<AssignmentCommitCandidate>;
  blockedDrafts: Array<AssignmentCommitBlockedCandidate>;
  remainingUnassignedTargets: Array<AssignmentCommitUnassignedTarget>;
};

export type AssignmentCommitRequest = {
  serviceDate: string;
  expectedImpactFingerprint: string;
  items: Array<AssignmentCommitItem>;
};

export type AssignmentCommitResult = {
  serviceDate: string;
  impactFingerprint: string;
  notifiedAssignments: Array<AssignmentNotified>;
  remainingDrafts: Array<AssignmentCommitCandidate>;
  blockedDrafts: Array<AssignmentCommitBlockedCandidate>;
  unassignedTargets: Array<AssignmentCommitUnassignedTarget>;
};

export type AssignmentPrestartChangeRequest = {
  expectedCurrentAssignmentId: string;
  expectedAssignmentVersion: number;
  reasonCode?: "MAID_UNAVAILABLE" | "SCHEDULE_CHANGED" | "SEQUENCE_CHANGED" | "OPERATIONAL_CHANGE";
  instructionMemo?: string | null;
  serviceDate?: string;
  maidProfileId: string;
  sequenceNumber: number;
  availableFrom?: string;
  dueAt?: string;
};

export type AssignmentPrestartUnassignRequest = {
  expectedCurrentAssignmentId: string;
  expectedAssignmentVersion: number;
  reasonCode?: "MAID_UNAVAILABLE" | "SCHEDULE_CHANGED" | "SEQUENCE_CHANGED" | "OPERATIONAL_CHANGE";
};

export type AssignmentCancellationRequest = {
  expectedCurrentAssignmentId: string;
  expectedAssignmentVersion: number;
  reasonCode?: "PERSONAL_REASON" | "HEALTH_REASON" | "MAID_UNAVAILABLE" | "OPERATIONAL_CHANGE";
  reasonDetail?: string;
};

export type AssignmentCancellationDecisionRequest = {
  expectedCurrentAssignmentId: string;
  expectedAssignmentVersion: number;
  reasonCode?: "APPROVED" | "REJECTED" | "OPERATIONAL_CHANGE" | "MAID_UNAVAILABLE";
  decision: "approved" | "rejected";
};

export type AssignmentChangeRequest = {
  requestId: string;
  cleaningTargetId: string;
  assignmentId: string;
  maidProfileId: string;
  requestType: "cancel_assignment";
  reasonCode: string;
  reasonDetail: string | null;
  status: "pending" | "approved" | "rejected" | "superseded";
  sourceAssignmentRevision: number;
  sourceTargetAssignmentVersion: number;
  requestedAt: string;
  decision: "approved" | "rejected" | null;
  decisionReasonCode: string | null;
  decidedAt: string | null;
};

export type AssignmentChangeRequestPage = {
  requests: Array<AssignmentChangeRequest>;
  nextCursor: string | null;
};

export type AttemptLifecycleRequest = {
  expectedExecutionVersion: number;
  expectedAssignmentId: string;
  expectedAssignmentRevision: number;
  expectedProfileVersion: number;
  action: "allow_finish";
  reasonCode: "DEACTIVATION_FINISH_CURRENT";
  payload: {

};
} | {
  expectedExecutionVersion: number;
  expectedAssignmentId: string;
  expectedAssignmentRevision: number;
  expectedProfileVersion: number;
  action: "allow_upload";
  reasonCode: "DEACTIVATION_UPLOAD_ONLY";
  payload: {

};
} | {
  expectedExecutionVersion: number;
  expectedAssignmentId: string;
  expectedAssignmentRevision: number;
  expectedProfileVersion: number;
  action: "interrupt_handover";
  reasonCode: "ADMIN_HANDOVER" | "DEACTIVATION_HANDOVER";
  payload: {
  maidProfileId: string;
  sequenceNumber: number;
  serviceDate: string;
  availableFrom: string;
  dueAt: string;
  deactivateOld: boolean;
};
};

export type AttemptLifecycleImpact = {
  attempt: AttemptExecution;
  capability: AttemptCapability | null;
  profileStatus: "active" | "deactivation_pending" | "upload_only" | "inactive" | "departed";
  profileVersion: number;
  targetAssignmentVersion: number;
};

export type AttemptLifecycleResult = {
  attempt: AttemptExecution;
  capability: AttemptCapability | null;
  profileStatus: "active" | "deactivation_pending" | "upload_only" | "inactive" | "departed";
  nextAttempt: AttemptExecution | null;
  profileVersion: number;
  effectiveAt: string;
  recordedAt: string;
};

export type AttemptExecutionRequest = {
  expectedExecutionVersion: number;
  expectedAssignmentId: string;
  expectedAssignmentRevision: number;
};

export type AttemptExecution = {
  attemptId: string;
  cleaningTargetId: string;
  assignmentId: string;
  maidProfileId: string;
  assignmentRevision: number;
  executionVersion: number;
  status: "scheduled" | "in_progress" | "field_completed" | "upload_pending" | "submitted" | "approved" | "rejected" | "interrupted" | "superseded";
  startedAt: string | null;
  fieldCompletedAt: string | null;
  endedAt: string | null;
  effectiveAt: string;
  recordedAt: string;
  instructionMemo: string | null;
};

export type AttemptWithOfflineLease = {
  attempt: AttemptExecution;
  lease: OfflineWorkLease;
  serverTime: string;
};

export type CheckoutIncidentReportRequest = {
  expectedExecutionVersion: number;
  expectedAssignmentId: string;
  expectedAssignmentRevision: number;
};

export type CheckoutIncidentDecisionRequest = {
  expectedVersion: number;
  expectedImpactFingerprint: string;
  decision: "EXTEND_CHECKOUT" | "CONFIRM_DEPARTED" | "FALSE_REPORT";
  reasonCode: "GUEST_STILL_PRESENT_EXTENDED" | "GUEST_DEPARTURE_CONFIRMED" | "REPORT_FALSE_CONFIRMED";
  newCheckoutAt: string | null;
  reassignment: CheckoutIncidentReassignment;
};

export type CheckoutIncidentEnvelope = {
  incident: CheckoutIncident;
};

export type AttemptPhotoSlots = {
  attemptId: string;
  assignmentId: string;
  assignmentRevision: number;
  slots: Array<{
  slotId: string;
  slotKey: string;
  required: boolean;
  displayOrder: number;
  maxPhotos: 1 | 10 | 20;
  currentRevision: number;
  collectionRevision: number | null;
  photoCount: number;
  uploadStatus: "missing" | "cleared" | "verified" | "pending" | "failed" | "purged" | "expired" | "unavailable";
  photoId: string | null;
  photos: Array<AttemptPhotoItem>;
  retentionPolicy?: "cleaning_submission" | "room_issue" | "complaint" | "interruption" | "sync_conflict" | "mixed" | "orphan" | "legacy_upload";
  retentionStartsAt?: string | null;
  expiresAt?: string | null;
  purgedAt?: string | null;
  mediaAvailability?: "available" | "purged" | "unavailable";
}>;
};

export type AttemptPhotoItem = {
  photoItemId: string | null;
  itemRevision: number;
  displayOrder: number;
  photoId: string | null;
  photoVersion: number;
  uploadStatus: "verified" | "pending" | "failed" | "purged" | "expired" | "unavailable";
  retentionPolicy: "cleaning_submission" | "room_issue" | "complaint" | "interruption" | "sync_conflict" | "mixed" | "orphan" | "legacy_upload";
  retentionStartsAt: string | null;
  expiresAt: string | null;
  purgedAt: string | null;
  mediaAvailability: "available" | "purged" | "unavailable";
};

export type PhotoUploadResponse = PhotoUploadOperation & {

};

export type PhotoCollectionDeleteResponse = {
  attemptId: string;
  targetSlotId: string;
  photoItemId: string;
  collectionRevision: number;
  itemRevision: number;
  deleted: true;
};

export type BombRoomReportRequest = {
  evidencePhotoIds: Array<string>;
  memo: string;
};

export type BombRoomReportEnvelope = {
  bombReport: {
  id: string;
  attemptId: string;
  evidenceCount: number;
  reportedAt: string;
};
};

export type CreateSubmissionRequest = {
  clientSubmissionId: string;
  expectedRevision: number;
  candleCount: number;
};

export type CleaningSubmission = {
  completion?: SubmissionCompletion;
  pay?: SubmissionPay;
  id: string;
  attemptId: string;
  version: number;
  status: "submitted" | "superseded" | "approved" | "rejected";
  submittedBy: string;
  submittedAt: string;
  currentRevision: number;
  current: boolean;
  photoCount: number;
  candleCount: number;
  bombReportId?: string | null;
  roomIssues?: SubmissionRoomIssues;
  bombDecision?: "approved" | "rejected" | null;
  inspectionDecision?: "approved" | "rejected" | null;
  inspectionReasonCode?: string | null;
  inspectionReasonText?: string | null;
  decidedAt?: string | null;
  bombReport?: {
  id: string;
  attemptId: string;
  memo: string;
  evidenceCount: number;
  evidencePhotoIds: Array<string>;
  reportedAt: string;
};
  photos?: Array<SubmissionPhotoBinding>;
  photoSlots?: Array<SubmissionPhotoSlot>;
  reviewContext?: SubmissionReviewContext;
};

export type SubmissionEnvelope = {
  submission: CleaningSubmission;
};

export type SubmissionListEnvelope = {
  submissions: Array<CleaningSubmission>;
};

export type BombRoomDecisionRequest = {
  decision: "approved" | "rejected";
  reasonCode: "BOMB_CONFIRMED" | "BOMB_NOT_CONFIRMED" | "BOMB_EVIDENCE_INSUFFICIENT";
};

export type InspectionDecisionRequest = {
  reasonCode: "QUALITY_OK";
};

export type BombRoomDecisionEnvelope = {
  bombDecision: {
  id: string;
  submissionId: string;
  decision: "approved" | "rejected";
  reasonCode: string;
  decidedAt: string;
};
};

export type InspectionDecisionEnvelope = {
  inspection: unknown | unknown;
};

export type Notification = {
  id: string;
  category: string;
  title: string;
  body: string;
  roomId: string | null;
  cleaningTargetId: string | null;
  deepLink: {
  kind: "cleaningTarget" | "assignmentRequest" | "submission" | "complaintCase" | "payrollCycle" | "payrollProfile" | "availabilityRequest";
  entityId: string;
} | null;
  groupId: string | null;
  requiresAction: boolean;
  readAt: string | null;
  resolvedAt: string | null;
  occurredAt: string;
};

export type NotificationEnvelope = {
  notification: Notification;
};

export type NotificationListEnvelope = {
  notifications: Array<Notification>;
  nextCursor: string | null;
};

export type CleaningHistoryItem = {
  submissionVersion?: number | null;
  currentRevision?: number | null;
  completion?: SubmissionCompletion;
  pay?: SubmissionPay;
  submissionId: string | null;
  attemptId: string;
  cleaningTargetId: string;
  roomId: string;
  roomNumber: string | null;
  roomTypeCode: string | null;
  roomTypeName: string | null;
  performerProfileId: string;
  performerDisplayName: string;
  cleaningKind: "checkout" | "stayover" | "additional" | "reclean";
  originalServiceDate: string;
  serviceDate: string;
  startedAt: string | null;
  fieldCompletedAt: string;
  submittedAt: string | null;
  inspectionStatus: "not_submitted" | "pending" | "approved" | "rejected";
  decidedAt: string | null;
  photoCount: number;
  mediaAvailability: "not_submitted" | "available" | "purged" | "unavailable";
  expiresAt: string | null;
  baseFeeSnapshot: number;
  earningTotalAmount: number | null;
};

export type CleaningHistoryPage = {
  date: string;
  fromDate: string;
  toDate: string;
  items: Array<CleaningHistoryItem>;
  nextCursor: string | null;
};

export type WorkHistoryDay = {
  date: string;
  availableSubmitted: boolean;
  assignmentNotified: boolean;
  fieldCompleted: boolean;
};

export type WorkHistoryItem = {
  maidProfileId: string;
  maidDisplayName: string;
  maidDisplayNameSource: "current_profile";
  availabilitySubmittedAt: string | null;
  availabilityCurrentVersion: number | null;
  availabilityVersionCount: number;
  days: Array<WorkHistoryDay>;
};

export type WorkHistorySummary = {
  maidCount: number;
  availabilityMaidCount: number;
  availabilityDayCount: number;
  notifiedMaidCount: number;
  notifiedDayCount: number;
  fieldCompletedMaidCount: number;
  fieldCompletedDayCount: number;
};

export type WorkHistoryPage = {
  weekStart: string;
  weekEnd: string;
  timezone: "Asia/Seoul";
  summary: WorkHistorySummary;
  items: Array<WorkHistoryItem>;
  nextCursor: string | null;
};

export type RoomPinRevealRequest = {
  assignmentId?: string;
  attemptId?: string;
  accessLeaseId?: string;
};

export type RoomPinReveal = {
  roomId: string;
  credential: string;
  pinVersion: number;
  clearAfterSeconds: number;
  expiresAt: string;
};

export type RoomPinRevealEnvelope = {
  pin: RoomPinReveal;
};

export type PublishCleaningTemplateRequest = {
  roomTypeCode: CatalogRoomTypeCode;
  cleaningKind: "checkout";
  expectedVersion: number;
  durationMinutes?: number | null | undefined;
  slots: CheckoutCleaningTemplateV9Slots | CatalogCheckoutCriteriaSlots | CheckoutCleaningTemplateV8Slots | CheckoutCleaningTemplateLegacyReplaySlots;
};

export type PublishedCleaningTemplate = {
  id: string;
  version: number;
  status: "published";
  durationMinutes: number | null;
  slots: Array<CleaningTemplateSlot>;
  publishedAt: string;
  createdAt: string;
};

export type CleaningTemplateRoomTypeState = {
  roomTypeCode: CatalogRoomTypeCode;
  roomTypeName: string;
  cleaningKind: "checkout";
  configured: boolean;
  expectedVersion: number;
  currentPublished: PublishedCleaningTemplate | null;
};

export type PayrollAdjustment = {
  adjustmentId: string;
  maidProfileId: string;
  bookVersion: number;
  availableWeekStart: string;
  amount: number;
  currency: "KRW";
  reasonCode: PayrollAdjustmentReason;
  manualAdditionId?: string;
  rootEarningId?: string;
  correctionOfEarningId?: string;
  correctionOfAdjustmentId?: string;
  reversalOfEarningId?: string;
  reversalOfAdjustmentId?: string;
  lateCarriedEarningId?: string;
  alreadyClaimed: boolean;
  createdAt: string;
};

export type PayrollAdjustmentCorrectionRequest = {
  sourceAdjustmentId: string;
  amount: number;
  expectedVersion: number;
};

export type PayrollAdjustmentEntry = {
  adjustmentId: string;
  availableWeekStart: string;
  amount: number;
  reasonCode: PayrollAdjustmentReason;
  reason?: string;
  weekStart?: string;
  paidWeekStart?: string | null;
  alreadyClaimed: boolean;
};

export type PayrollAdjustmentEnvelope = {
  adjustment: PayrollAdjustment;
};

export type PayrollAdjustmentReason = "earning_correction" | "adjustment_correction" | "earning_reversal" | "adjustment_reversal" | "late_earning_carry" | "performer_transfer_out" | "performer_transfer_in" | "MANUAL_PAYROLL_ADDITION";

export type PayrollAdjustmentReversalRequest = {
  sourceAdjustmentId: string;
  expectedVersion: number;
};

export type PayrollCorrectionRequest = PayrollEarningCorrectionRequest | PayrollAdjustmentCorrectionRequest;

export type PayrollCycle = {
  cycleId: string | null;
  maidProfileId: string;
  weekStart: string;
  status: PayrollStatus;
  version: number;
  lockedAmount: number | null;
  paymentStartedAt: string | null;
  itemCount: number;
  accrualAmount?: number | null;
  expectedAmount?: number | null;
  performerAccrualAmount?: number;
  performerExpectedAmount?: number;
  pendingAmount?: number | null;
  pendingCount?: number | null;
  totalAmount: number;
  items: Array<PayrollItem>;
  itemsNextCursor: string | null;
  lateEarningCount: number;
  lateEarningAmount: number;
  lateEarnings: Array<PayrollLateEarning>;
  lateEarningsNextCursor: string | null;
  offsetSettled: boolean;
  adjustmentAmount: number;
  carryInAmount: number;
  carryOutAmount: number;
  payableAmount: number;
  adjustmentCount: number;
  paymentAttemptId: string | null;
  paymentAttemptNumber: number | null;
  paidAt: string | null;
  checkReasonCode: "TRANSFER_RESULT_UNCERTAIN" | null;
  lastReopenReasonCode: "NO_TRANSFER_CONFIRMED" | null;
};

export type PayrollCycleEnvelope = {
  payroll: PayrollCycle;
};

export type PayrollEarningCorrectionRequest = {
  sourceEarningId: string;
  amount: number;
  expectedVersion: number;
};

export type PayrollEarningReversalRequest = {
  sourceEarningId: string;
  expectedVersion: number;
};

export type PayrollEntriesEnvelope = {
  kind: "items" | "lateEarnings" | "adjustments";
  entries: Array<PayrollItem | PayrollLateEarning | PayrollAdjustmentEntry>;
  nextCursor: string | null;
};

export type PayrollItem = {
  earningId: string;
  earnedOn: string;
  amount: number;
  alreadyClaimed: boolean;
};

export type PayrollLateCarryRequest = {
  expectedVersion: number;
};

export type PayrollLateEarning = {
  earningId: string;
  earnedOn: string;
  amount: number;
};

export type PayrollListEnvelope = {
  payroll: Array<PayrollCycle>;
  nextCursor: string | null;
};

export type PayrollPaymentCheckRequest = {
  expectedVersion: number;
  reasonCode: "TRANSFER_RESULT_UNCERTAIN";
};

export type PayrollPaymentPaidRequest = {
  expectedVersion: number;
  paymentMethod: "bank_transfer";
  providerReferenceId: string;
};

export type PayrollPaymentReopenRequest = {
  expectedVersion: number;
  reasonCode: "NO_TRANSFER_CONFIRMED";
};

export type PayrollPaymentResult = {
  paymentResultId: string;
  paymentAttemptId: string;
  payrollCycleId: string;
  resultType: "check" | "paid" | "reopened";
  beforeStatus: "paying" | "check";
  afterStatus: "check" | "paid" | "open";
  cycleVersion: number;
  lockedAmount: number;
  paymentMethod?: "bank_transfer";
  providerReferenceId?: string;
  reasonCode?: "TRANSFER_RESULT_UNCERTAIN" | "NO_TRANSFER_CONFIRMED";
  occurredAt: string;
};

export type PayrollPaymentResultEnvelope = {
  paymentResult: PayrollPaymentResult;
};

export type PayrollReversalRequest = PayrollEarningReversalRequest | PayrollAdjustmentReversalRequest;

export type PayrollStartRequest = {
  maidProfileId: string;
  weekStart: string;
  expectedVersion: number;
};

export type PayrollStatus = "open" | "paying" | "check" | "paid";

export type ComplaintCasRequest = {
  expectedVersion: number;
};

export type ComplaintCategory = "cleanliness_general" | "bathroom_cleanliness" | "bedding_quality" | "trash_not_removed" | "amenity_missing" | "damage_or_loss" | "odor_or_smoke" | "access_or_handover";

export type ComplaintCreateRequest = {
  originalEarningId: string;
  category: ComplaintCategory;
  expectedVersion: 0;
};

export type ComplaintDecision = {
  id: string;
  complaintId: string;
  decisionVersion: number;
  decisionKind: "initial" | "correction";
  priorDecisionId: string | null;
  finding: ComplaintFinding;
  penaltyScore?: number;
  reworkRequired: boolean;
  decidedAt: string;
};

export type ComplaintDecisionRequest = {
  expectedVersion: number;
  finding: ComplaintFinding;
  penaltyScore: number;
  reworkRequired: boolean;
};

export type ComplaintEnvelope = {
  complaint: Complaint;
};

export type ComplaintFinding = "confirmed" | "unverifiable" | "false";

export type ComplaintHistoryEnvelope = {
  events: Array<ComplaintHistoryEvent>;
  nextCursor: string | null;
};

export type ComplaintListEnvelope = {
  complaints: Array<Complaint>;
  nextCursor: string | null;
};

export type ComplaintMaidResponse = {
  id: string;
  complaintId: string;
  decisionId: string;
  maidProfileId: string;
  responseType: "acknowledged" | "appealed";
  appealReasonCode: "work_completed_as_required" | "evidence_misinterpreted" | "not_responsible" | "timeline_mismatch" | null;
  respondedAt: string;
};

export type ComplaintResponseRequest = {
  expectedVersion: number;
  responseType: "acknowledged";
} | {
  expectedVersion: number;
  responseType: "appealed";
  appealReasonCode: "work_completed_as_required" | "evidence_misinterpreted" | "not_responsible" | "timeline_mismatch";
};

export type ComplaintReworkDecision = {
  view: "originalMaid";
  sameMaid: boolean;
  sourceDecisionIsCurrent: boolean;
} | {
  view: "assigneeMaid";
  id: string;
  reworkCleaningTargetId: string;
  compensationAmount: number;
  currency: "KRW";
  sourceDecisionIsCurrent: boolean;
} | {
  view: "admin";
  id: string;
  complaintId: string;
  sourceComplaintDecisionId: string;
  currentComplaintDecisionId: string;
  sourceDecisionIsCurrent: boolean;
  originalCleaningTargetId: string;
  reworkCleaningTargetId: string;
  originalMaidProfileId: string;
  assigneeMaidProfileId: string;
  sameMaid: boolean;
  originalBaseFeeSnapshot: number;
  compensationAmount: number;
  currency: "KRW";
  sourceCaseVersion: number;
  decisionVersion: 1;
  decidedAt: string;
};

export type ComplaintReworkEnvelope = {
  complaint: Complaint;
  reworkDecision: ComplaintReworkDecision;
  assignment: {
  id: string;
  cleaningTargetId: string;
  maidProfileId: string;
  sequenceNumber: number;
  revision: number;
  serviceDate: string;
  availableFrom: string;
  dueAt: string | null;
};
};

export type ComplaintReworkRequest = {
  expectedVersion: number;
  complaintDecisionId: string;
  assigneeMaidProfileId: string;
  compensationAmount: number;
};

export type ComplaintStatus = "received" | "under_review" | "decided" | "acknowledged" | "appealed" | "closed";

export type WebPushSubscription = {
  id: string;
  version: number;
  status: "active" | "retired";
  createdAt: string;
  updatedAt: string;
  retiredAt: string | null;
};

export type WebPushSubscriptionEnvelope = {
  subscription: WebPushSubscription;
};

export type WebPushSubscriptionRegisterRequest = {
  bindingProof: string;
  subscription: CurrentBrowserPushSubscription;
  expectedCurrent?: {
  subscriptionId: string;
  version: number;
};
};

export type WebPushSubscriptionRetireRequest = {
  expectedVersion: number;
};

export type PayrollRemittanceBatch = {
  weekStart: string;
  markers: Array<PayrollRemittanceMarker>;
};

export type PayrollRemittanceBasis = {
  accrualAmount: number;
  totalAmount: number;
  adjustmentAmount: number;
  carryInAmount: number;
  carryOutAmount: number;
  payableAmount: number;
  lateEarningAmount: number;
  lockedAmount: number | null;
};

export type PayrollRemittanceMarker = {
  maidProfileId: string;
  weekStart: string;
  marked: boolean;
  version: number;
  lastChangedBy: string | null;
  lastChangedAt: string | null;
  confirmedBy: string | null;
  confirmedAt: string | null;
  needsReconfirmation: boolean;
  basis: PayrollRemittanceBasis;
  confirmedBasis: PayrollRemittanceBasis | null;
  basisFingerprint: string;
  canSet: boolean;
  canClear: boolean;
  canReconfirm: boolean;
  setBlockedReason: null | "ADMIN_REQUIRED" | "PAYROLL_WEEK_NOT_CLOSED" | "NO_PAYROLL_AMOUNT";
};

export type PayrollRemittanceSetInput = {
  maidProfileId: string;
  weekStart: string;
  expectedVersion: number;
  expectedBasisFingerprint: string;
  marked: boolean;
};

export type PayrollRemittanceReconfirmInput = {
  maidProfileId: string;
  weekStart: string;
  expectedVersion: number;
  expectedBasisFingerprint: string;
};

export type PayrollRemittanceHistoryEvent = {
  revisionId: string;
  version: number;
  eventType: "marked" | "cleared" | "reconfirmed";
  marked: boolean;
  actorProfileId: string;
  occurredAt: string;
  basis: PayrollRemittanceBasis;
};

export type PayrollRemittanceHistory = {
  maidProfileId: string;
  weekStart: string;
  entries: Array<PayrollRemittanceHistoryEvent>;
  nextCursor: string | null;
};

export type CheckoutIncidentListItem = {
  incidentId: string;
  status: "open";
  roomId: string;
  roomNumber: string;
  cleaningTargetId: string;
  assignmentId: string;
  attemptId: string;
  reportedAt: string;
  serviceDate: string;
  allowedDecisions: Array<"EXTEND_CHECKOUT" | "CONFIRM_DEPARTED" | "FALSE_REPORT">;
};

export type CheckoutIncidentListEnvelope = {
  items: Array<CheckoutIncidentListItem>;
  nextCursor: string | null;
};

export type InspectionRejectionRequest = {
  reasonCode: "QUALITY_REWORK" | "EVIDENCE_INCOMPLETE" | "CLEANING_INCOMPLETE";
  reasonText?: string;
};

export type RoomPinSheetFullResyncRequest = {
  expectedVersion: number;
  mode?: "full";
};

export type RoomPinSheetFullResyncAccepted = {
  status: "pending";
  roomCount: number;
  version: number;
};

export type InspectionRecleanRecoveryRequest = {
  action: "resume_original";
  expectedAssignmentVersion: number;
} | {
  action: "replace_unavailable";
  expectedAssignmentVersion: number;
  reasonCode: "MAID_DEPARTED" | "MAID_INJURED" | "MAID_UNAVAILABLE";
};

export type InspectionRecleanRecoveryResult = {
  recovery: {
  action: "resume_original" | "replace_unavailable";
  cleaningTargetId: string;
  replacementTargetId: string | null;
  targetAssignmentVersion: number;
  availableFrom: string;
  dueAt: string | null;
};
};

export type LimitedAttemptDiscoveryItem = {
  attemptId: string;
  assignmentId: string;
  assignmentRevision: number;
  executionVersion: number;
  status: "in_progress" | "field_completed" | "upload_pending" | "interrupted";
  kind: "finish_current" | "upload_submit" | "evidence_upload";
  allowedActions: Array<"complete_field_work" | "upload_evidence" | "validate_evidence" | "submit">;
  issuedAt: string;
  expiresAt: string;
};

export type LimitedAttemptDiscovery = {
  profileStatus: "active" | "deactivation_pending" | "upload_only";
  evaluatedAt: string;
  items: Array<LimitedAttemptDiscoveryItem>;
};

export type LimitedAttempt = {
  submissionRevision?: number;
  attempt: AttemptExecution;
  capability: AttemptCapability | null;
  profileStatus: "active" | "deactivation_pending" | "upload_only";
};

export type LimitedAttemptLifecycleResult = AttemptLifecycleResult & {
  profileStatus?: "active" | "deactivation_pending" | "upload_only";
};

export type PerformerCorrectionPreviewInput = AssignmentPerformerCorrectionPreviewInput | SubmissionPerformerCorrectionPreviewInput;

export type PerformerCorrectionConfirmInput = {
  previewToken: string;
};

export type PerformerCorrectionPreview = {
  targetId: string;
  assignmentId: string;
  submissionId: string | null;
  previousMaidProfileId: string;
  maidProfileId: string;
  previousDelta: number;
  newDelta: number;
  sourceWeekStart: string;
  settlementWeekStart: string;
  stage: "unstarted" | "in_progress" | "field_completed" | "submitted" | "rejected" | "approved" | "paid";
  previewToken: string;
  expiresAt: string;
  canConfirm: true;
};

export type PerformerCorrectionReceipt = {
  targetId: string;
  assignmentId: string;
  submissionId: string | null;
  previousMaidProfileId: string;
  maidProfileId: string;
  previousDelta: number;
  newDelta: number;
  sourceWeekStart: string;
  settlementWeekStart: string;
  stage: "unstarted" | "in_progress" | "field_completed" | "submitted" | "rejected" | "approved" | "paid";
  correctionId: string;
  operationalAssignmentId: string | null;
};

export type PerformerCorrectionHistoryItem = {
  targetId: string;
  assignmentId: string;
  submissionId: string | null;
  previousMaidProfileId: string;
  maidProfileId: string;
  previousDelta: number;
  newDelta: number;
  sourceWeekStart: string;
  settlementWeekStart: string;
  stage: "unstarted" | "in_progress" | "field_completed" | "submitted" | "rejected" | "approved" | "paid";
  correctionId: string;
  revision: number;
  reason: string;
  recordedAt: string;
  postedPreviousDelta: number;
  postedNewDelta: number;
  lastPostedWeekStart: string | null;
};

export type PerformerCorrectionHistory = {
  items: Array<PerformerCorrectionHistoryItem>;
  hasMore: boolean;
  nextBeforeRevision: number | null;
};

export type AssignmentCard = {
  recleanAssignmentBlockReason?: "RECLEAN_ORIGINAL_MAID_UNAVAILABLE" | "RECLEAN_WINDOW_NOT_AVAILABLE" | "CLEANING_TEMPLATE_NOT_CONFIGURED" | null;
  cleaningKind: "checkout" | "stayover" | "additional" | "reclean";
  sourceKind: string | null;
  roomTypeSnapshot: AssignmentRoomTypeSnapshot | null;
  roomTypeCode: string | null;
  roomTypeName: string | null;
  elevatorZone: string | null;
  feeSnapshot: number;
  originalServiceDate: string;
  effectiveServiceDate: string | null;
  rolloverCount: number;
  rolloverReason: string | null;
  canCancel: boolean;
  cancelReasonCode: "NOT_MANUAL_CLEANING_REQUEST" | "CLEANING_REQUEST_CANCEL_CONFLICT" | "ASSIGNMENT_NOT_CURRENT" | "ADMIN_REQUIRED" | "CAPABILITY_UNAVAILABLE" | null;
  noShowCancellation?: null | {
  attemptId: null;
  executionVersion: null;
} | {
  attemptId: string;
  executionVersion: number;
};
  checkoutInstructions?: Array<{
  slotKey: "cleaning-proof" | "bomb-proof" | "issue-proof";
  description: string;
}>;
  recleanInstructions?: string;
  instructionMemo: string | null;
  assignmentId: string;
  cleaningTargetId: string;
  roomId: string | null;
  roomNumber: string | null;
  maidProfileId: string;
  maidDisplayName: string;
  serviceDate: string;
  sequenceNumber: number;
  revision: number;
  isCurrent: boolean;
  targetAssignmentVersion: number;
  planningDate?: string;
  durationMinutes: number | null;
  targetStatus: "unassigned" | "draft_assigned" | "notified" | "in_progress" | "upload_pending" | "inspection_pending" | "approved" | "rejected" | "cancelled" | null;
  attemptStatus: "scheduled" | "in_progress" | "field_completed" | "upload_pending" | "submitted" | "approved" | "rejected" | "interrupted" | "superseded" | null;
  submissionStatus: "submitted" | "superseded" | "approved" | "rejected" | null;
  scheduleSnapshot: AssignmentScheduleSnapshot | null;
  currentDeparture: AssignmentCurrentDeparture | null;
  availableFrom: string | null;
  dueAt: string | null;
  notifiedAt: string | null;
  endedAt: string | null;
  createdAt: string;
};

export type RoomInitialReadinessRequest = {
  expectedRoomVersion: number;
  confirmed: true;
};

export type RoomInitialReadinessReceipt = {
  roomId: string;
  roomStateVersion: number;
  confirmedAt: string;
};

export type RoomCandleItem = {
  roomId: string;
  roomNumber: string;
  count: number;
  roomStateVersion: number;
};

export type RoomCandlePage = {
  items: Array<RoomCandleItem>;
  nextCursor: string | null;
};

export type RoomCandleRequest = {
  expectedRoomVersion: number;
  reasonCode: RoomCommandReasonCode;
  count: number;
  physicallyVerified?: boolean;
};

export type RegisteredRoomReport = {
  id: string;
  attemptId: string;
  kind: "room_issue" | "bomb_room";
  memo: string;
  reportedAt: string;
  status: "open" | "resolved" | "reported" | "pending" | "approved" | "rejected";
  sealedSubmissionId: string | null;
  evidence: Array<RegisteredReportEvidence>;
};

export type RoomReportsEnvelope = {
  roomId: string;
  roomStateVersion: number;
  evaluatedAt: string;
  items: Array<RegisteredRoomReport>;
  hasMore: boolean;
  nextCursor: string | null;
};

export type ComplaintAdministrativeCloseReason = "MAID_INACTIVE" | "MAID_DEPARTED";

export type ComplaintAdministrativeCloseRequest = {
  expectedVersion: number;
  reasonCode: ComplaintAdministrativeCloseReason;
};

export type ManualPayrollAdditionRequest = {
  maidProfileId: string;
  weekStart: string;
  amount: number;
  reason: string;
};

export type ManualPayrollAdditionEnvelope = {
  addition: {
  id: string;
  maidProfileId: string;
  weekStart: string;
  amount: number;
  reason: string;
  availableWeekStart: string;
};
};

export type PayrollWorkSummary = {
  cycleId: string | null;
  cycleStatus: PayrollStatus;
  cycleVersion: number;
  accrualAmount: number;
  expectedAmount: number;
  performerAccrualAmount: number | null;
  performerExpectedAmount: number | null;
  pendingAmount: number;
  pendingCount: number;
  totalAmount: number;
  lateEarningAmount: number;
  adjustmentAmount: number;
  carryInAmount: number;
  carryOutAmount: number;
  payableAmount: number;
  offsetSettled: boolean;
  lockedAmount: number | null;
};

export type PayrollWorkEarning = {
  entryId: string;
  entryDate: string;
  cleaningTargetId: string;
  assignmentId: string;
  attemptId: string;
  submissionId: string | null;
  inspectionDecisionId: string | null;
  roomNumber: string | null;
  roomTypeCode: string | null;
  roomTypeName: string | null;
  cleaningKind: "checkout" | "stayover" | "additional" | "reclean";
  sourceKind: "scheduled_checkout" | "manual_checkout" | "stayover_request" | "manual_room_request" | "inspection_reclean" | "post_approval_complaint_reclean";
  fieldCompletedAt: string | null;
  feeSnapshot: number;
  attemptStatus: "scheduled" | "in_progress" | "field_completed" | "upload_pending" | "submitted" | "approved" | "rejected" | "interrupted" | "superseded";
  submissionStatus: "submitted" | "superseded" | "approved" | "rejected" | null;
  inspectionDecision: "approved" | "rejected" | null;
  earningId: string;
  earnedOn: string;
  earningSource: "cleaning" | "compensation";
  baseAmount: number;
  bombRoomBonus: number;
  totalAmount: number;
  itemContributionAmount: number;
  lateContributionAmount: number;
  alreadyClaimed: boolean;
  lateCarried: boolean;
};

export type PayrollWorkWorkflow = {
  entryId: string;
  entryDate: string;
  cleaningTargetId: string;
  assignmentId: string;
  attemptId: string;
  submissionId: string | null;
  inspectionDecisionId: string | null;
  roomNumber: string | null;
  roomTypeCode: string | null;
  roomTypeName: string | null;
  cleaningKind: "checkout" | "stayover" | "additional" | "reclean";
  sourceKind: "scheduled_checkout" | "manual_checkout" | "stayover_request" | "manual_room_request" | "inspection_reclean" | "post_approval_complaint_reclean";
  fieldCompletedAt: string | null;
  feeSnapshot: number;
  attemptStatus: "scheduled" | "in_progress" | "field_completed" | "upload_pending" | "submitted" | "approved" | "rejected" | "interrupted" | "superseded";
  submissionStatus: "submitted" | "superseded" | "approved" | "rejected" | null;
  inspectionDecision: "approved" | "rejected" | null;
  earningId: null;
  baseAmount: null;
  bombRoomBonus: null;
  totalAmount: null;
  expectedContributionAmount: number;
  pendingContributionAmount: number;
  includedInPendingCount: boolean;
  expectedBaseContributionAmount: number;
  expectedBombContributionAmount: number;
};

export type PayrollWorkDetailsEnvelope = {
  weekStart: string;
  maidProfileId: string;
  kind: "earnings" | "workflow";
  summary: PayrollWorkSummary;
  entries: Array<PayrollWorkEarning | PayrollWorkWorkflow>;
  nextCursor: string | null;
};

export type PayrollAdjustmentBook = {
  maidProfileId: string;
  weekStart: string;
  currentBookVersion: number;
};

export type PayrollAdjustmentBookEnvelope = {
  adjustmentBook: PayrollAdjustmentBook;
};

export type CurrentAttemptSummary = {
  attemptId: string;
  status: "scheduled" | "in_progress" | "field_completed" | "upload_pending" | "submitted" | "approved" | "rejected" | "interrupted";
  executionVersion: number;
  startedAt: string | null;
  fieldCompletedAt: string | null;
};

export type SubmissionRoomIssues = Array<{
  id?: string;
  memo?: string;
  reportedAt?: string;
  evidencePhotoIds?: Array<string>;
}>;

export type SubmissionReviewContext = {
  cleaningTargetId: string;
  cleaningKind: "checkout" | "stayover" | "additional" | "reclean";
  roomNumber: string;
  serviceDate: string;
  maidProfileId: string;
};

export type RoomArrival = {
  status: "NONE" | "SCHEDULED" | "CHECKIN_PENDING" | "CHECKED_IN" | "ROOM_MOVE_PENDING";
  checkInReady: boolean | null;
  reasonCodes: Array<"OCCUPIED" | "RESERVATION_CURRENT" | "CLEANING_REQUIRED" | "CANDLE_PRESENT" | "OPERATION_BLOCKED" | "ROOM_ISSUE_BLOCKED" | "DATA_UNCONFIRMED" | "PIN_MISMATCH" | "CHECKOUT_NOT_COMPLETED" | "ROOM_INACTIVE" | "OCCUPANCY_CORRECTION_REQUIRES_REVIEW" | "STAY_SEGMENT_REQUIRES_REVIEW"> | null;
  actualCheckInAt: string | null;
  actualCheckInSource?: "OPERATOR_CONFIRMED" | "SCHEDULER_PROCESSING_TIME" | "LEGACY_UNVERIFIED" | null;
  actualCheckInRecordedAt?: string | null;
  recordedAt: string | null;
};

export type RoomProjectionMode = "LIVE" | "PAST_END_OF_DAY" | "FUTURE_START_OF_DAY";

export type RoomDetailConditionCode = "CHECKOUT_INSPECTION_REQUIRED" | "EXTRA_GUESTS" | "VACANT" | "CANDLE_PRESENT" | "ROOM_ISSUE_PRESENT" | "EARLY_CHECK_IN" | "LATE_CHECK_OUT" | "DATA_VERIFICATION_REQUIRED" | "PIN_SYNC_WARNING";

export type RoomOccupancyStatus = "VACANT" | "OCCUPIED";

export type RoomReservationLifecycle = "NONE" | "FUTURE" | "RESERVATION_PRESENT" | "ARRIVAL_PENDING" | "OCCUPIED";

export type RoomReadinessStatus = "READY" | "CLEANING_REQUIRED" | "CHECKIN_BLOCKED";

export type RoomPrimaryDisplayStatus = "BLOCKED" | "OCCUPIED" | "ARRIVAL_PENDING" | "RESERVATION_PRESENT" | "CLEANING_REQUIRED" | "READY";

export type RoomBlockingReasonCode = "CANDLE_PRESENT" | "OPERATION_BLOCKED" | "ROOM_ISSUE_BLOCKED" | "DATA_UNCONFIRMED";

export type RoomReadinessReasonCode = "OCCUPANCY_CORRECTION_REQUIRES_REVIEW" | "STAY_SEGMENT_REQUIRES_REVIEW" | "CANDLE_PRESENT" | "OPERATION_BLOCKED" | "ROOM_ISSUE_BLOCKED" | "DATA_UNCONFIRMED" | "CLEANING_REQUIRED" | "PIN_MISMATCH" | "PIN_UNCONFIGURED";

export type RoomReasonCode = "OCCUPIED" | "RESERVATION_CURRENT" | "CLEANING_REQUIRED" | "CANDLE_PRESENT" | "OPERATION_BLOCKED" | "ROOM_ISSUE_BLOCKED" | "DATA_UNCONFIRMED";

export type ReservationStatus = "active" | "cancelled" | "checked_out";

export type ReservationDayUseCreateRequest = {
  roomId: string;
  reservationType: "day_use";
  checkInAt: string;
  checkOutAt: string;
  guestCount: number;
  guestName?: string | null;
  expectedRoomVersion: number;
};

export type ReservationDayUseChangeRequest = {
  roomId: string;
  reservationType: "day_use";
  checkInAt: string;
  checkOutAt: string;
  guestCount: number;
  guestName?: string | null;
  expectedVersion: number;
  reasonCode: ReasonCode;
};

export type ReasonCode = string;

export type ReservationBookabilityDayUsePreviewRequest = {
  reservationType: "day_use";
  checkInAt: string;
  checkOutAt: string;
  guestCount?: number | null;
  excludeReservationId?: string | null;
  roomTypeIds?: Array<string>;
};

export type ReservationRoomMoveReasonCode = "GUEST_REQUEST" | "ROOM_UNAVAILABLE" | "OPERATIONAL_ADJUSTMENT";

export type ReservationRoomMoveMode = "BEFORE_CHECKIN" | "DURING_STAY";

export type ReservationRoomMoveRejectionReasonCode = "RESERVATION_NOT_ACTIVE" | "SAME_ROOM" | "INVALID_MOVE_EFFECTIVE_AT" | "OPEN_ENDED_STAY_REQUIRES_END" | "CLEANING_WORKFLOW_PUBLIC" | "PLANNED_CHECKOUT_NOT_PRIVATE" | "CLEANING_WORKFLOW_ASSIGNED" | "CLEANING_WORKFLOW_NOTIFIED" | "CLEANING_WORKFLOW_STARTED" | "ACTIVE_PIN_ACCESS_EXISTS" | "TARGET_ROOM_BLOCKED" | "TARGET_ROOM_NOT_READY" | "RESERVATION_OVERLAP";

export type ReservationRoomMoveBlockingReasonCode = "RESERVATION_VERSION_CONFLICT" | "SOURCE_ROOM_VERSION_CONFLICT" | "TARGET_ROOM_VERSION_CONFLICT" | "TARGET_ROOM_OVERLAP" | "ROOM_CHANGE_PREVIEW_STALE" | "CLEANING_ASSIGNMENT_LOCKED" | "PIN_LEASE_ACTIVE" | "TARGET_ROOM_BLOCKED" | "TARGET_ROOM_NOT_READY";

export type ReservationRoomMoveOutcome = {
  occupancyStatus: RoomOccupancyStatus;
  readinessStatus: RoomReadinessStatus;
  stateVersion: number;
};

export type ReservationRoomMoveStay = {
  id: string;
  version: number;
  currentRoomId: string;
};

export type ReservationRoomMoveSegment = {
  id: string;
  roomId: string;
  startsAt: string;
  endsAt: string | null;
};

export type AssignmentPreviewRow = {
  recleanAssignmentBlockReason?: "RECLEAN_ORIGINAL_MAID_UNAVAILABLE" | "RECLEAN_WINDOW_NOT_AVAILABLE" | "CLEANING_TEMPLATE_NOT_CONFIGURED" | null;
  cleaningKind: string | null;
  sourceKind: string | null;
  roomTypeSnapshot: AssignmentRoomTypeSnapshot | null;
  roomTypeCode: string;
  roomTypeName: string | null;
  elevatorZone: string;
  feeSnapshot: number;
  originalServiceDate: string | null;
  effectiveServiceDate: string | null;
  rolloverCount: number | null;
  rolloverReason: "ROLLED_OVER_UNASSIGNED" | "ROLLED_OVER_NOT_STARTED" | null;
  canCancel: boolean;
  cancelReasonCode: "NOT_MANUAL_CLEANING_REQUEST" | "CLEANING_REQUEST_CANCEL_CONFLICT" | "ASSIGNMENT_NOT_CURRENT" | "ADMIN_REQUIRED" | "CAPABILITY_UNAVAILABLE" | null;
  cleaningTargetId: string;
  roomId: string;
  roomNumber: string;
  maidProfileId: string;
  maidDisplayName: string;
  proposedSequenceNumber: number;
  serviceDate: string;
  expectedAssignmentVersion: number;
  targetAssignmentVersion: number;
  expectedAvailabilityVersion: number | null;
  durationMinutes: null;
  availableFrom: string;
  dueAt: string | null;
};

export type AssignmentPreviewRemainingTarget = {
  recleanAssignmentBlockReason?: "RECLEAN_ORIGINAL_MAID_UNAVAILABLE" | "RECLEAN_WINDOW_NOT_AVAILABLE" | "CLEANING_TEMPLATE_NOT_CONFIGURED" | null;
  cleaningKind: string | null;
  sourceKind: string | null;
  roomTypeSnapshot: AssignmentRoomTypeSnapshot | null;
  roomTypeCode: string | null;
  roomTypeName: string | null;
  elevatorZone: string | null;
  feeSnapshot: number | null;
  originalServiceDate: string | null;
  effectiveServiceDate: string | null;
  rolloverCount: number | null;
  rolloverReason: "ROLLED_OVER_UNASSIGNED" | "ROLLED_OVER_NOT_STARTED" | null;
  canCancel: boolean;
  cancelReasonCode: "NOT_MANUAL_CLEANING_REQUEST" | "CLEANING_REQUEST_CANCEL_CONFLICT" | "ASSIGNMENT_NOT_CURRENT" | "ADMIN_REQUIRED" | "CAPABILITY_UNAVAILABLE" | null;
  cleaningTargetId: string;
  roomId: string;
  roomNumber: string;
  serviceDate: string;
  targetAssignmentVersion: number;
  expectedAssignmentVersion: number;
  durationMinutes: null;
  availableFrom: string;
  dueAt: string | null;
  reason: "NO_ELIGIBLE_MAID" | "RECLEAN_MAID_UNAVAILABLE";
  reasonCodes: Array<"NO_ACTIVE_MAID" | "AVAILABILITY_NOT_SUBMITTED" | "NO_AVAILABLE_MAID" | "FIXED_ASSIGNMENT_CONFLICT" | "RECLEAN_MAID_UNAVAILABLE" | "RECLEAN_MAID_FIXED_ASSIGNMENT_CONFLICT" | "NO_FEASIBLE_ASSIGNMENT">;
};

export type AssignmentPreviewDiagnostics = {
  evaluatedAt: string;
  activeMaidCount: number;
  submittedAvailabilityMaidCount: number;
  availableMaidCount: number;
  fixedExcludedMaidCount: number;
  eligibleMaidCount: number;
  fixedExclusions: Array<{
  maidProfileId: string;
  cleaningTargetId: string;
  reasonCodes: Array<"FIXED_SEQUENCE_CONFLICT" | "FIXED_SERVICE_DATE_MISMATCH" | "FIXED_ASSIGNMENT_VERSION_MISMATCH" | "FIXED_SCHEDULE_MISMATCH" | "FIXED_SOURCE_BLOCKED" | "FIXED_ATTEMPT_OWNER_MISMATCH" | "FIXED_ATTEMPT_WORKFLOW_UNRESOLVED">;
}>;
};

export type AssignmentPreviewBlockedTarget = {
  recleanAssignmentBlockReason?: "RECLEAN_ORIGINAL_MAID_UNAVAILABLE" | "RECLEAN_WINDOW_NOT_AVAILABLE" | "CLEANING_TEMPLATE_NOT_CONFIGURED" | null;
  cleaningKind: string | null;
  sourceKind: string | null;
  roomTypeSnapshot: AssignmentRoomTypeSnapshot | null;
  roomTypeCode: string | null;
  roomTypeName: string | null;
  elevatorZone: string | null;
  feeSnapshot: number | null;
  originalServiceDate: string | null;
  effectiveServiceDate: string | null;
  rolloverCount: number | null;
  rolloverReason: "ROLLED_OVER_UNASSIGNED" | "ROLLED_OVER_NOT_STARTED" | null;
  canCancel: boolean;
  cancelReasonCode: "NOT_MANUAL_CLEANING_REQUEST" | "CLEANING_REQUEST_CANCEL_CONFLICT" | "ASSIGNMENT_NOT_CURRENT" | "ADMIN_REQUIRED" | "CAPABILITY_UNAVAILABLE" | null;
  cleaningTargetId: string;
  roomId: string;
  roomNumber: string;
  serviceDate: string;
  targetAssignmentVersion: number;
  expectedAssignmentVersion: number;
  durationMinutes: null;
  availableFrom: string;
  dueAt: string | null;
  reason: string;
};

export type AssignmentCommitCandidate = {
  recleanAssignmentBlockReason?: "RECLEAN_ORIGINAL_MAID_UNAVAILABLE" | "RECLEAN_WINDOW_NOT_AVAILABLE" | "CLEANING_TEMPLATE_NOT_CONFIGURED" | null;
  cleaningKind: string | null;
  sourceKind: string | null;
  roomTypeSnapshot: AssignmentRoomTypeSnapshot | null;
  roomTypeCode: string | null;
  roomTypeName: string | null;
  elevatorZone: string | null;
  feeSnapshot: number | null;
  originalServiceDate: string | null;
  effectiveServiceDate: string | null;
  rolloverCount: number | null;
  rolloverReason: "ROLLED_OVER_UNASSIGNED" | "ROLLED_OVER_NOT_STARTED" | null;
  canCancel: boolean;
  cancelReasonCode: "NOT_MANUAL_CLEANING_REQUEST" | "CLEANING_REQUEST_CANCEL_CONFLICT" | "ASSIGNMENT_NOT_CURRENT" | "ADMIN_REQUIRED" | "CAPABILITY_UNAVAILABLE" | null;
  instructionMemo: string | null;
  assignmentId: string;
  cleaningTargetId: string;
  roomId: string;
  roomNumber: string;
  maidProfileId: string;
  maidDisplayName: string;
  serviceDate: string;
  sequenceNumber: number;
  revision: number;
  targetAssignmentVersion: number;
  expectedAvailabilityVersion: number;
  availableFrom: string | null;
  dueAt: string | null;
};

export type AssignmentCommitBlockedCandidate = {
  recleanAssignmentBlockReason?: "RECLEAN_ORIGINAL_MAID_UNAVAILABLE" | "RECLEAN_WINDOW_NOT_AVAILABLE" | "CLEANING_TEMPLATE_NOT_CONFIGURED" | null;
  cleaningKind: string | null;
  sourceKind: string | null;
  roomTypeSnapshot: AssignmentRoomTypeSnapshot | null;
  roomTypeCode: string | null;
  roomTypeName: string | null;
  elevatorZone: string | null;
  feeSnapshot: number | null;
  originalServiceDate: string | null;
  effectiveServiceDate: string | null;
  rolloverCount: number | null;
  rolloverReason: "ROLLED_OVER_UNASSIGNED" | "ROLLED_OVER_NOT_STARTED" | null;
  canCancel: boolean;
  cancelReasonCode: "NOT_MANUAL_CLEANING_REQUEST" | "CLEANING_REQUEST_CANCEL_CONFLICT" | "ASSIGNMENT_NOT_CURRENT" | "ADMIN_REQUIRED" | "CAPABILITY_UNAVAILABLE" | null;
  instructionMemo: string | null;
  assignmentId: string;
  cleaningTargetId: string;
  roomId: string;
  roomNumber: string;
  maidProfileId: string;
  maidDisplayName: string;
  serviceDate: string;
  sequenceNumber: number;
  revision: number;
  targetAssignmentVersion: number;
  currentAvailabilityVersion: number | null;
  reasonCodes: Array<string>;
  availableFrom: string | null;
  dueAt: string | null;
};

export type AssignmentCommitUnassignedTarget = {
  recleanAssignmentBlockReason?: "RECLEAN_ORIGINAL_MAID_UNAVAILABLE" | "RECLEAN_WINDOW_NOT_AVAILABLE" | "CLEANING_TEMPLATE_NOT_CONFIGURED" | null;
  cleaningKind: string | null;
  sourceKind: string | null;
  roomTypeSnapshot: AssignmentRoomTypeSnapshot | null;
  roomTypeCode: string | null;
  roomTypeName: string | null;
  elevatorZone: string | null;
  feeSnapshot: number | null;
  originalServiceDate: string | null;
  effectiveServiceDate: string | null;
  rolloverCount: number | null;
  rolloverReason: "ROLLED_OVER_UNASSIGNED" | "ROLLED_OVER_NOT_STARTED" | null;
  canCancel: boolean;
  cancelReasonCode: "NOT_MANUAL_CLEANING_REQUEST" | "CLEANING_REQUEST_CANCEL_CONFLICT" | "ASSIGNMENT_NOT_CURRENT" | "ADMIN_REQUIRED" | "CAPABILITY_UNAVAILABLE" | null;
  cleaningTargetId: string;
  roomId: string;
  roomNumber: string;
  serviceDate: string;
  status: "unassigned";
  targetAssignmentVersion: number;
  availableFrom: string | null;
  dueAt: string | null;
};

export type AssignmentCommitItem = {
  cleaningTargetId: string;
  expectedAssignmentVersion: number;
  expectedAvailabilityVersion: number;
};

export type AssignmentNotified = {
  assignmentId: string;
  cleaningTargetId: string;
  roomId: string;
  roomNumber: string;
  maidProfileId: string;
  maidDisplayName: string;
  serviceDate: string;
  sequenceNumber: number;
  revision: number;
  targetAssignmentVersion: number;
  expectedAvailabilityVersion: number;
  availableFrom: string | null;
  dueAt: string | null;
  notifiedAt: string;
};

export type AttemptCapability = {
  capabilityId: string;
  attemptId: string;
  assignmentId: string;
  assignmentRevision: number;
  kind: "finish_current" | "upload_submit" | "evidence_upload";
  allowedActions: Array<"complete_field_work" | "upload_evidence" | "validate_evidence" | "submit">;
  issuedAt: string;
  expiresAt: string;
  revokedAt: string | null;
};

export type OfflineWorkLease = {
  leaseId: string;
  version: 1;
  attemptId: string;
  assignmentId: string;
  assignmentRevision: number;
  issuedAt: string;
  expiresAt: string;
  metadataExpiresAt: string;
  allowedActions: Array<"complete_field_work">;
};

export type CheckoutIncidentReassignment = {
  maidProfileId: string;
  sequenceNumber: number;
  serviceDate: string;
  availableFrom: string;
  dueAt: string;
};

export type CheckoutIncident = {
  incidentId: string;
  reservationId: string;
  roomId: string;
  cleaningTargetId: string;
  assignmentId: string;
  attemptId: string;
  reportedBy: string;
  reasonCode: "GUEST_STILL_PRESENT";
  status: "open" | "resolved";
  version: number;
  impactFingerprint: string;
  reportedAt: string;
  resolvedAt?: string | null;
  currentDecisionId?: string | null;
  decision?: CheckoutIncidentDecision | null;
};

export type PhotoUploadOperation = {
  operationId: string;
  objectId: string;
  attemptId: string;
  targetSlotId: string;
  photoItemId: string | null;
  status: "reserved" | "provider_succeeded" | "reconciliation_pending" | "accepted" | "compensation_pending" | "compensated";
  leaseVersion: number;
  leaseExpiresAt: string | null;
  photoId: string | null;
  photoVersion: number | null;
  collectionRevision: number | null;
  itemRevision: number | null;
  uploadedAt: string | null;
  purgeAfter: string | null;
  retentionPolicy: "cleaning_submission" | "room_issue" | "complaint" | "interruption" | "sync_conflict" | "mixed" | "orphan" | "legacy_upload" | null;
  retentionStartsAt: string | null;
  expiresAt: string | null;
  purgedAt: string | null;
  mediaAvailability: "available" | "purged" | "unavailable" | null;
  compensationAllowed: boolean;
  quotaWarning?: boolean;
  photoSlots?: AttemptPhotoSlots | null;
};

export type SubmissionPhotoBinding = {
  photoId: string;
  photoItemId?: string | null;
  itemRevision?: number | null;
  photoDisplayOrder?: number | null;
  targetPhotoSlotId: string;
  slotKey: string;
  label: string;
  displayOrder: number;
  required: boolean;
  photoVersion: number;
  retentionPolicy: "cleaning_submission" | "room_issue" | "complaint" | "interruption" | "sync_conflict" | "mixed" | "orphan" | "legacy_upload";
  retentionStartsAt: string | null;
  expiresAt: string | null;
  purgedAt: string | null;
  mediaAvailability: "available" | "purged" | "unavailable";
};

export type SubmissionPhotoSlot = {
  targetPhotoSlotId: string;
  slotKey: string;
  label: string;
  displayOrder: number;
  required: boolean;
  photos: Array<{
  photoId: string;
  photoItemId: string | null;
  itemRevision: number | null;
  displayOrder: number;
  photoVersion: number;
  retentionPolicy: "cleaning_submission" | "room_issue" | "complaint" | "interruption" | "sync_conflict" | "mixed" | "orphan" | "legacy_upload";
  retentionStartsAt: string | null;
  expiresAt: string | null;
  purgedAt: string | null;
  mediaAvailability: "available" | "purged" | "unavailable";
}>;
};

export type CatalogRoomTypeCode = string;

export type CheckoutCleaningTemplateV9Slots = Array<CheckoutCleaningTemplateV9Slot>;

export type CatalogCheckoutCriteriaSlots = Array<CatalogCheckoutCriteriaSlot>;

export type CheckoutCleaningTemplateV8Slots = Array<CheckoutCleaningTemplateV8Slot>;

export type CheckoutCleaningTemplateLegacyReplaySlots = Array<CleaningTemplateSlot>;

export type CleaningTemplateSlot = {
  slotKey: string;
  displayOrder: number;
  required: boolean;
  label: string;
  maxPhotos?: number;
  description?: string;
  section?: string;
  instanceKey?: string;
};

export type CurrentBrowserPushSubscription = {
  endpoint: string;
  expirationTime: number | null;
  keys: {
  p256dh: string;
  auth: string;
};
};

export type AssignmentPerformerCorrectionPreviewInput = {
  assignmentId: string;
  maidProfileId: string;
  reason: string;
};

export type SubmissionPerformerCorrectionPreviewInput = {
  submissionId: string;
  maidProfileId: string;
  reason: string;
};

export type AssignmentRoomTypeSnapshot = {
  code: string | null;
  name: string | null;
  elevatorZone: string | null;
};

export type AssignmentScheduleSnapshot = {
  capturedAt: string;
  scheduleRevision: number;
  scheduleReasonCode: string;
  sourceReservationVersion: number | null;
  plannedCheckoutAt: string | null;
  actualCheckoutAt: string | null;
  plannedRoomDepartureAt: string | null;
  actualRoomDepartureAt: string | null;
  nextCheckInAt: string | null;
  nextRoomArrivalAt: string | null;
  nextArrivalKind: "check_in" | "room_move" | null;
  isEarlyCheckIn: boolean | null;
  isLateCheckout: boolean | null;
  isScheduleUpdated: boolean;
};

export type AssignmentCurrentDeparture = {
  evaluatedAt: string;
  actualCheckoutAt: string | null;
  actualRoomDepartureAt: string | null;
};

export type RoomCommandReasonCode = string;

export type RegisteredReportEvidence = {
  photoId: string;
  readState: "available" | "expired" | "purged" | "unavailable";
  retentionPolicy: "legacy_upload" | "cleaning_submission" | "room_issue" | "complaint" | "interruption" | "sync_conflict" | "mixed" | "orphan";
  retentionStartsAt: string | null;
  expiresAt: string | null;
  purgedAt: string | null;
  mediaAvailability: "available" | "purged" | "unavailable";
};

export type CheckoutIncidentDecision = {
  decisionId: string;
  incidentId: string;
  incidentVersion: number;
  decision: "EXTEND_CHECKOUT" | "CONFIRM_DEPARTED" | "FALSE_REPORT";
  reasonCode: string;
  decidedBy: string;
  decidedAt: string;
  newCheckoutAt?: string;
  nextAssignmentId: string;
  nextAttemptId?: string;
};

export type CheckoutCleaningTemplateV9Slot = {
  slotKey: "cleaning-proof";
  displayOrder: 0;
  required: true;
  label: "청소 사진";
  maxPhotos: 20;
} | {
  slotKey: "bomb-proof";
  displayOrder: 1;
  required: false;
  label: "폭탄방 증빙";
  maxPhotos: 10;
} | {
  slotKey: "issue-proof";
  displayOrder: 2;
  required: false;
  label: "특이사항 증빙";
  maxPhotos: 10;
};

export type CatalogCheckoutCriteriaSlot = {
  slotKey: "cleaning-proof";
  displayOrder: 0;
  required: true;
  label: "청소 사진";
  maxPhotos: 20;
  description: string;
} | {
  slotKey: "bomb-proof";
  displayOrder: 1;
  required: false;
  label: "폭탄방 증빙";
  maxPhotos: 10;
  description?: string;
} | {
  slotKey: "issue-proof";
  displayOrder: 2;
  required: false;
  label: "특이사항 증빙";
  maxPhotos: 10;
  description?: string;
};

export type CheckoutCleaningTemplateV8Slot = CleaningTemplateSlot & {

};

