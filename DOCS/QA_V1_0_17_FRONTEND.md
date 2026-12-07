# 백엔드 v1.0.17 프런트 연결·검수 기록

검수일: 2026-12-07 (한국 시간). 대상: 프런트 #381 최신 인계, 백엔드 v1.0.17 / API 함수 v73 / DB 170. 버전 번호는 백엔드 인계 기준이며, 아래 운영 계약 읽기와 합성 UI 실행은 별도 증거다.

## 운영 빌드·계약 읽기

- 운영 주소: https://room-management-system-prod.vercel.app/
- `build-info.json`: main `1c5aa769901c5896c9d8ac373918c96ee1162297` / 릴리스 #397 / SW `2026-12-07-664`. #389·#395 이후 #396의 담당 정정·추가 급여 연결도 포함돼 있었다.
- 운영 HTML SHA256 `41cd0d930c143f6de8280eaf10e5c4f96cb9dcfdc4ea2bf5734edb2309009558`, SW SHA256 `cb9c1ae3019dd4b0cbd72f26c1d85ff0c165b062aa87937681159f967da049ca`. 작업 시작점 dev `cbad8884753938df19a06e7901471cd543b4608d`의 앱 파일과 바이트 일치.
- 운영 runtime의 `cleaningPerformerCorrections`, `manualPayrollAdditions`, `optionalCleaningWorkflow`는 true. 운영 로그인 화면을 cloud Chrome에서 열었으며 앱 오류는 관찰하지 않았다. 확장 프로그램 자체의 metadata 전송 오류 1건은 앱 오류와 분리했다. 실제 운영 로그인을 하지는 않았다.
- [운영 OpenAPI](https://aodikrxcczbogjpsjwjt.supabase.co/functions/v1/api/openapi.json): 176 paths / 192 operations, OpenAPI 3.1.1, info.version 0.6.0. 원본 응답 SHA256 `38e31e0d00435d3d3cb7718208fcd3e726847ba398da4b3f7b4c45213501994e`.
- [공개 Swagger JSON](https://wrongstory.github.io/room-management-system-backend/openapi.json): SHA256 `8b23d5172b21fca157b521ec5c0923fc9e1c84d7dee03934ac221d21862537fe`. 운영과 paths/components가 동일하다.
- 기존 snapshot과 차이는 `servers[0].description`뿐이었다. 운영 응답을 기존 압축 JSON 형식으로 갱신했다. snapshot SHA256 `1541916b824ecf1fa456c1de2042da680c99e2e15866dea439b478a6ff3937a0`.
- `openapi-typescript@7.13.0`으로 생성 타입을 다시 만들었다. 스키마가 같아 생성 파일은 바이트 동일: `954f3a394da08b459d4a97f72cf6a044af3bf8b591080106bacbc73fc3a0bc9c`. 타입 파일에 불필요한 변경을 만들지 않았다.

## 보완 내용

1. 반려 유형을 유지하면서 500자 설명을 선택 입력으로 받는다. 공백만 있으면 `reasonText`를 생략한다. 본문 줄바꿈과 원문을 보존하고, 화면 문구 교정이 `OPEN`, `원장`, `데모` 같은 사유 속 단어를 바꾸지 않게 했다. 원 제출 상세는 서버에서 재조회한다.
2. 담당 정정의 5분 만료·409 충돌 후 배정/제출을 다시 읽고 선택한 담당자·사유를 보존한 입력 화면으로 돌아간다. 새 미리보기 이후에만 다시 확정한다. 응답 유실은 기존 previewToken·Idempotency-Key로 결과를 확인하며 재시도 중 충돌도 같은 복구 경로를 사용한다.
3. 푸시만 수신했거나 소켓 연결을 놓쳤어도 주급을 갱신하도록 푸시·주기 확인·재접속을 연결했다. 주급 조회 실패는 갱신 대기 상태를 유지한다. 숨겨진 화면에서 받은 변경은 복귀 후 다시 읽는다.
4. 같은 알림의 실시간 신호·푸시가 함께 도착하면 페이지와 SW가 알림 ID의 원자적 재생 기록을 공유한다. 먼저 소리를 요청한 쪽만 재생하고, 나중 푸시는 표시를 유지하면서 `silent`를 요청한다. OS 표시 실패 시 푸시가 얻었던 재생 기록을 해제한다. 실제 소리는 OS의 구현·권한·무음·집중 모드에 좌우되며 실기기 확인은 아래 미실행이다.
5. 추가 급여의 사유·금액·대상/정산 가능/실제 지급 주차를 줄을 나눠 읽을 수 있게 했다. 지급 대상 계산은 계속 서버 `payableAmount`만 사용한다.

## 기능별 합성 검수 결과

로컬 Chromium 158.0.8127.0, Playwright. 브라우저 연결 플러그인이 제공되지 않아 저장소의 브라우저 회귀 검사를 사용했다. 신규 `check-v1017-login-flows.mjs`는 관리자·메이드 A·B를 각각 별도 BrowserContext에서 **로그인 폼으로 로그인**하고 `/auth/me`와 새로고침 세션 복원을 거쳤다. 인증·업무·급여 API와 실시간/푸시 신호는 모두 합성 응답이다. 초기 역할 화면 로드는 검수 대상 주급 화면으로 제한했다. 나머지 기존 회귀 검사는 합성 인증 상태를 주입한다.

| 항목 | 실행 결과·범위 |
|---|---|
| 한글 여러 줄 반려 | 관리자가 `EVIDENCE_INCOMPLETE` + 여러 줄·특수문자 설명을 POST. A가 원 제출과 사진을 열고 브라우저 새로고침 후 동일 원문 재조회. 읽기 전용 확인 |
| 코드만 반려 | 서술형 지원 중에도 공백 설명을 생략하고 `CLEANING_INCOMPLETE`만 전달. 구 API·OpenAPI 조회 실패에서는 기존 코드 선택 유지. 501자 차단, 응답 유실 동일 키/본문, 409 후 최신 검수 조회 |
| 다른 메이드 접근 | B의 원 제출 상세에 합성 서버가 403 반환. 사유/사진이 표시되지 않고 A의 데이터가 B 세션으로 넘어가지 않음. 실제 서버 권한 보장은 미검증 |
| 자정 이월 | 전날 미착수 일반 청소, 진행 중 연박 청소, 미착수 재청소를 오늘 업무에서 기존 회차로 시작/사진/검수 요청. 시작한 작업의 사진·시작 시각 유지. 종료된 회차·반려 원본·과거 날짜 화면은 읽기 전용 |
| 진행 중 A→B | 관리자 배정에서 preview/confirm 경로 사용. 별도 로그인 세션에서 A 업무 제거·B 새 업무 노출을 자동 갱신. B가 새 attempt를 시작하고 그 attempt의 사진 슬롯에만 업로드. 원 제출·검수·사진 메타데이터에 쓰기 없음 |
| 제출·승인 후 정정 | 각 상태의 합성 제출에서 previewToken만 확정 본문으로 전달. 409 후 최신 읽기·담당/사유 보존, 재미리보기, 유실 응답 동일 키 재확인. 변경 이력 GET·다음 페이지·조회 실패 재시도 |
| 지급 후 정정 | 지급 완료 합성 시나리오의 확정 요청 2회가 동일 키/본문, 합성 서버 결과 1건. 프런트의 원 지급 변경 요청 0회. 두 메이드의 차액·실제 반영 차액·정산 주차 표시. 실제 DB 원장/지급 기록 불변성과 exactly-once 처리는 미검증 |
| 청소 0건 추가 급여 | 관리자 계정 목록에서 메이드 선택, 대상 주차의 0건/0원 지급 완료 상태에서 8,000원·사유 등록. 유실 응답 재전송은 같은 키/본문, 합성 추가 항목 1건 |
| 추가 급여 명세 | 관리자와 A 모두 `kind=adjustments`의 `MANUAL_PAYROLL_ADDITION` 조회. 대상 11/30·정산 가능 12/07·paidWeekStart=null을 미지급으로 구분. 원 지급 표시 유지. `payableAmount`와 청소 귀속 금액 구분 |
| 자동 갱신 | 알림함 버튼/수동 새로고침 없이 A 배정 변경·B 새 배정, 양쪽 주급 변경, 미읽음 배지 갱신. 푸시 단독 신호에서도 열린 명세 갱신. 503 후 재접속 복구, hidden 상태 변경 후 visible 복귀 조회 |
| 알림음 중복 | 같은 ID의 실시간→푸시: 페이지 tone 1회·푸시 silent=true. 푸시→실시간: 푸시 silent=false·추가 페이지 tone 0회. 여러 탭 원자적 중복 억제, 끄기, 실패한 OS 표시의 재시도 |
| UI | 360/390/768/1440px 가로 넘침 없음. 주요 입력/확정 버튼, 키보드·포커스·모달·Back을 관련 회귀로 확인. 합성 실행의 앱 console warning/error·pageerror 0. 의도한 403/409/503/응답 유실의 브라우저 네트워크 오류는 분리 |

검수 시나리오를 재현하는 명령:

```sh
node scripts/check-v1017-login-flows.mjs
node scripts/check-performer-and-extra-pay.mjs
RMS_QA_SCOPE=reclean node scripts/check-cleaning-workflow.mjs
RMS_QA_SCOPE=maid-actions node scripts/check-cleaning-workflow.mjs
node scripts/check-lazy-cleaning.mjs
node scripts/check-assignment-live-updates.mjs
RMS_QA_ORIGIN=http://127.0.0.1:4177 node scripts/check-device-push.mjs
```

Playwright/Chromium이 설치된 환경이 필요하다. `check-device-push`는 같은 실행 환경에서 `python3 scripts/serve.py --port 4177`을 먼저 실행한다. 다른 테스트는 요청을 로컬 fixture로 가로챈다.

## 기기별 알림과 미실행 항목

| 환경 | 열린 화면 | 백그라운드·잠금 | 제목·내용/탭 이동 | 알림음·기기 설정 |
|---|---|---|---|---|
| Chromium 합성 세션 | 업무/배지/주급 자동 갱신 PASS | hidden/visible 시뮬레이션 PASS, 실제 OS 잠금 아님 | SW의 7종 typed link, 열린 창 전달/새 창 열기, 안전한 제목·내용 투영 PASS | AudioContext 호출·IndexedDB·silent 옵션 검증. 스피커 측정 없음 |
| iPhone 홈 화면 앱 | 미실행 | 미실행 | 푸시 권한·수신·탭 이동 미실행 | 기기/iOS 버전·알림 허용·음량·무음·집중 모드 미수집 |
| Android | 미실행 | 미실행 | 푸시 권한·수신·탭 이동 미실행 | 기기/OS·브라우저 버전·알림 채널·음량·방해금지 미수집 |

사용자가 **전용 계정·데이터 없음 — 합성 검수 진행**을 선택했다. 운영 업무 변경, 사진 업로드, 지급/추가 급여 저장, 실제 푸시 발송은 0회다. 실제 운영 DB의 자정 처리·인계 이력 보존·양쪽 원장 차액 1회 반영 및 실제 APNs/FCM 전달은 이번 프런트 검수로 완료 처리하지 않는다. 실기기 접근도 없어 모바일 수신·소리를 확인했다고 기록하지 않는다.

## 화면·빌드

- [선택 반려 설명](../WIREFRAME/QA/screenshots/v1017-reject-optional-390.png)
- [A의 새로고침 후 원 제출](../WIREFRAME/QA/screenshots/v1017-maid-reason-refresh-390.png)
- [지급 완료 주차의 미지급 추가 항목](../WIREFRAME/QA/screenshots/v1017-unpaid-addition-390.png)

같은 390px 관리자 반려 모달의 기존 `inspection-written-reason-390.png`와 비교해 기존 하단 확정/취소 위치를 유지하면서 유형 선택과 선택 설명을 추가했다. 사유 원문·주차 표시는 기존 상세/명세 안에서 보완했다.

새 SW는 `2026-12-07-665`. 새 HTML SHA256 `367bee79509431f4cee89c82e3b0a4e721a2cd1f3e7106dc1c347668d45fcba5`, SW SHA256 `bf4e32835e66c0b3161ce167516fbe29e7f7a41c391991004968480685cd10de`. PR/CI/build commit 및 병합 결과는 #381의 완료 댓글에 연결한다. 이 기록의 운영 빌드 확인은 변경 전 #397에 대한 확인이며, 새 코드 운영 배포 완료를 뜻하지 않는다.
