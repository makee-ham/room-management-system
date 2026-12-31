# 클릭형 와이어프레임 QA

## 2026-12-31 객실 현황 기본 탭 변경

- 관리자 객실 현황에 처음 진입하면 전체 객실이 열린다. 오늘 입실은 관리자가 탭을 눌러 전환한다. 청소 화면은 유지했다.
- 합성 자료로 당일 입실 예약이 있어도 별도 클릭 없이 전체 121실이 표시되는지, 오늘 입실 전환과 상세 보기, 검색·필터·내보내기가 작동하는지 확인했다. 실제 운영 데이터는 변경하지 않았다.
- 합성 화면 [객실 PC](QA/screenshots/v30-rooms-1440.png) · [객실 모바일](QA/screenshots/v30-rooms-390.png)

## 2026-12-31 객실 현황 상단 메뉴 통일

- 간편 예약과 같은 상단 바에 알림과 로그아웃을 표시하고, 내보내기는 객실 검색창 오른쪽에 배치했다. 객실 날짜 선택, 알림 개수와 내보내기 범위 선택을 유지했다.
- 격리한 Chrome과 합성 자료로 객실 360·390·1440px에서 상단 버튼 순서와 개수, 날짜 버튼, 내보내기 위치와 필터 CSV를 확인했다. 청소 배정은 4개 폭에서 필터·근무표·메모·제출 내역을 확인했다. 운영 데이터 변경과 Drive 쓰기는 실행하지 않았다.
- 합성 화면 [객실 PC](QA/screenshots/v29-rooms-1440.png) · [객실 모바일](QA/screenshots/v29-rooms-390.png)

## 2026-12-31 관리자 알림·청소·내보내기 정리

- 알림은 객실 현황을 포함해 상단에서 열고 모바일 하단에는 주요 메뉴 5개를 표시한다.
- 청소는 오늘 배정·내일 배정·청소 기록을 우선 표시한다. 미처리 검수는 필요할 때 표시한다. 날짜와 배정 상태별 필터, 근무표, 자동 배정, 배정 통보, 메이드별 금액·호실, 유형별 필터와 객실 추가를 한 표로 묶었다. 작업 메모·담당 변경·청소 취소는 기존 권한을 유지하고 완료 건은 청소 대상 ID로 제출 내역을 확인한다.
- 내보내기를 열 때 현재 객실 탭을 선택한다. 이 뷰만 내보내기는 현재 탭의 검색·필터에 적용한다. 일반 현황의 엑셀·CSV, 관리자 전용 전체 비밀번호 엑셀, Google Drive 업데이트와 전체 복구를 구분한다. Drive 가져오기는 기능 설정을 따른다.
- 격리한 Chrome에서 admin-board, no-show, assignment-list, check-room-board-performance 및 check-room-memo-batch를 실행했다. 화면 폭 360·390·768·1440px, 필터, 메모, 주간 근무표, 완료 제출 조회, 노쇼 권한, 내보내기 범위와 필터 CSV를 합성 자료로 확인했다. 운영 계정·DB 변경, 실물 도어락, 실제 비밀번호 다운로드와 Drive 쓰기는 시험하지 않았다.
- 합성 화면 [청소 PC](QA/screenshots/v28-cleaning-1440.png) · [청소 모바일](QA/screenshots/v28-cleaning-390.png) · [내보내기](QA/screenshots/v28-export-390.png)

## 2026-12-30 객실 현황·전체 상세·내 업무 시안 적용

- 관리자 기본 화면은 오늘 입실이다. 전체 객실 탭에서 유형·조건·호실 정렬, 호실·유형·메모 검색을 사용한다. 호실은 전체 상세, 일정은 예약 현황, 상태는 상태 변경과 청소 요청으로 연결한다. 오늘 입실의 필터를 적용한 내보내기와 객실 메모 수정을 합성 자료로 확인했다.
- 전체 상세에 객실 정보, 예약 정보, 객실 상태, 고정 메모, 특이사항을 PC 두 열과 모바일 한 열로 배치했다. 현재 날짜와 상태 버전이 일치하는 경우에만 조회한 객실에 오늘의 상태 정보를 보완한다. 다른 호실의 예약은 표시하지 않는다.
- 메이드가 본인에게 통보된 유효한 배정에서 객실을 펼치지 않고 비밀번호를 직접 조회하거나 청소를 시작할 수 있다. 기존의 1건·최대 30초 조회 및 회수 규칙을 유지했다. 다건 상시 조회는 wrongstory/room-management-system-backend#726에서 별도 협의 중이다.
- 합성 Chrome 검사로 모바일·PC 화면, 배정 목록에서 명시적 비밀번호 조회·숨김, 시작 1회와 제출 열기, 노쇼 권한, 사진 및 신고, 간편예약 날짜 경계를 확인했다. 운영 계정·업무 데이터 변경이나 현장 도어락 확인은 하지 않았다.
- [오늘 입실](QA/screenshots/v27-today-1440.png) · [전체 상세 PC](QA/screenshots/v27-detail-1440.png) · [전체 객실](QA/screenshots/v27-all-390.png) · [전체 상세 모바일](QA/screenshots/v27-detail-390.png) · [내 업무](QA/screenshots/v27-assignment-390.png)

## 2026-12-30 관리자·메이드 시안 및 운영 API 연결 점검

- 객실 현황의 오늘 입실, 입실 전·특이사항 필터, 호실 정렬과 메모 편집, 해당 뷰 CSV를 합성 관리자 세션에서 확인했다. 특이사항 원문과 PIN은 일반 객실 파일에 넣지 않는다.
- 간편 예약은 7일 전부터 기준일 두 달 뒤까지 표시한다. 12월 31일 기준 다음 해 2월 28일, 구간 3개 연속 조회, 중복 제거, 121실 × 70일 합성 표 상호작용 중 전체 예약 순회 0회를 확인했다.
- 오늘 배정에서 배정 관리, 메모 접기, 퇴실 완료 표시를 제공한다. 기존 검수 대상, 진행 상세, 재청소와 관리자 전용 노쇼 권한은 유지한다. 메이드의 배정별 비밀번호는 직접 요청 시 서버가 허용한 시간 동안만 표시한다.
- 메이드 특이사항 네 버튼과 메모 한 칸은 서버 메모로 합쳐 기록한다. 사진 없는 특이사항은 청소 제출 성공 뒤 별도 등록한다. 같은 로그인 세션에서 제출·임시 저장·등록 응답을 각각 유실시킨 뒤 기존 키로 재확인해 등록 완료를 확인했다. 브라우저 종료 뒤 자동 복원은 보장하지 않는다. 수량 수정이 없으면 서버 촛불 수량을 보존한다.
- 합성 재현은 check-room-board-performance.mjs, check-quick-grid-performance.mjs, check-cleaning-workflow.mjs의 RMS_QA_SCOPE=issue-types 및 RMS_LOST=submission, draft, report로 진행했다. 실제 예약·급여·사진·비밀번호는 변경하지 않았다.
- [입실 PC](QA/screenshots/v26-arrivals-1440.png) · [입실 모바일](QA/screenshots/v26-arrivals-390.png) · [메이드 특이사항](QA/screenshots/v26-issues-390.png)

## 2026-12-30 운영 API v1.0.25 프런트 연동

- 관리자만 노쇼 확정. 메이드는 통보된 본인 배정에서 시작 전·진행 중에 담당 취소를 요청하며 승인 전까지 담당을 유지한다. 실제 수행이 생긴 경우 관리자가 일반 승인으로 회수하지 않는다.
- 최초 일반 청소의 approved + FINAL_SUBMISSION + completion 응답만 제출 완료 및 기본 청소비 적립으로 표시한다. 기존 검수 대기·재청소는 유지한다. 청소 내역의 제출 상세에서 메이드는 본인 당일 제출을 수정하고 관리자는 총액과 폭탄방 추가금을 구분해 결정한다.
- 계약 검사와 공개 명세 비교 결과 186개 경로, 202개 동작, 동작·스키마 차이 0건. 기존 dev 기준 호환성 차이는 명세 쌍 및 변경 목록과 함께 검토했다. 운영과 dev의 서비스 워커 버전은 작업 전부터 다르며 이번 변경에 포함하지 않았다.
- 합성 검증은 check-cleaning-no-show, check-cleaning-history-v25, check-checked-in-reservation-detail, check-maid-photo-history-fixes와 check-cleaning-workflow의 no-show 및 work-order 범위를 실행했다. 격리한 Chrome에서 360·390·768·1440px 메뉴와 객실 추가, 담당 취소·노쇼, 이력 검색 조건·초기화, 사진 20장 업로드, 키보드와 뒤로 가기, 가로 넘침을 확인했다.
- 독립 QA 35건 및 보완 3건 통과. 다른 메이드·비활성 계정, 잘못된 권한, 계정 전환, 자정·사진 만료, 0원·0점과 빈 값, 사유 생략, 중복·유실 재시도, 금액 및 제출 응답 오류, 연장 버전·접근·재계획 충돌을 포함한다.
- 성능은 121실 합성 자료에서 오늘 LIVE 1회, 기존 2실을 제외한 메모 50·50·19 및 반복 0회였다. 간편예약 3,509칸 상호작용 전체 순회 0회. 실기기 운영 속도, 실계정 읽기·쓰기, 실제 지급, 사진 전송 및 푸시 수신은 확인하지 않았다.
- 예약 상세에 자동·수동 퇴실 구분 필드가 없다. 종료 예약은 읽기 전용이며 관리자 확인 후 연장 전용 명령을 전송하고 서버가 허용 여부를 판단한다. 수동 퇴실 복원과 임의 재배정·재통보는 하지 않는다.
- 합성 화면은 [관리자 청소비 정정](QA/screenshots/v25-pay-1440.png), [메이드 제출 수정](QA/screenshots/v25-revision-390.png)에서 확인할 수 있다. Preview 연결 표시는 합성 환경의 화면 문구다. 운영 배포와 백엔드·DB 변경은 제외했다.

## 2026-12-29 청소 객실 추가 위치

- 오늘·내일 청소 배정의 ‘객실 추가’를 객실별 담당 수정의 유형 필터 오른쪽에 배치했다. 작은 화면에서 유형만 가로로 스크롤되며 버튼은 같은 위치에 유지된다. 유형별 건수와 요금은 유지했다.
- 360·390·768·1440px 로컬 Chrome에서 데모와 모의 API로 오늘·내일 배정, 마지막 필터 선택, 문서 가로 넘침, 버튼 위치와 높이, Enter로 등록 창 열기와 Esc로 닫기, 포커스 복귀를 확인했다. 브라우저 연결 제약으로 Playwright 격리 환경을 사용했다. 실기기와 운영 데이터 저장은 테스트하지 않았다.
- [PC](QA/screenshots/cleaning-add-1440-1229.png) · [모바일](QA/screenshots/cleaning-add-390-1229.png)

## 2026-12-29 관리자 홈 메뉴 제거

- PC 왼쪽·모바일 하단에서 객실, 간편 예약, 청소, 메이드, 더보기 순으로 표시한다. 관리자 기본 경로와 이전 `?view=today` 링크는 객실 현황으로 연결한다. 날짜를 오늘로 되돌리는 버튼은 유지한다.
- 로컬 Chrome에서 360·390·768·1440px 데모와 모의 API 로그인으로 진입, 표시 메뉴 5개, 가로 넘침, 키보드로 간편 예약 이동, 뒤로가기, 청소 이동을 확인했다. 모의 API에서 새로고침, 기존 홈 주소, 청소 직접 링크, 메이드·개발자 역할의 기본 화면을 확인했다.
- 브라우저 연결 제한으로 Playwright의 격리된 환경에서 테스트했다. 서비스 워커는 테스트에서 차단했다. 실제 계정·업무 데이터는 사용하지 않았다.
- [PC](QA/screenshots/admin-rooms-start-1440-1229.png) · [모바일](QA/screenshots/admin-rooms-start-390-1229.png)

## 2026-12-29 관리자 청소·간편 예약 정리

- 기존 PC 왼쪽 메뉴와 모바일 하단 메뉴를 유지하고 제목을 ‘청소’로 통일했다. 배정 화면에서 주간 근무 기록 바로가기와 이월·신규 보조 수치를 덜어냈다. 담당 선택과 실제 통보는 기존처럼 구분한다.
- 360·390·768·1440px에서 데모 관리자 로그인 후 키보드로 청소 진입, ‘객실 추가’ 대화상자 열기, Esc로 닫고 포커스 복귀, 간편 예약 요약 제거와 표 표시, 뒤로가기 복귀를 확인했다. 문서 가로 넘침과 실행 오류는 없었고 배정 표의 일정 배지 글자색은 흰색이었다.
- 브라우저 연결이 시간 초과되어 로컬 Chrome에 Playwright로 데모 설정과 HTML을 제공했다. 서비스 워커는 테스트에서 차단해 관련 경고가 발생했다. 실제 운영 데이터와 외부 API, 실기기, 앱 업데이트는 검증하지 않았다.
- [청소 PC](QA/screenshots/admin-cleaning-1440-1229.png) · [청소 모바일](QA/screenshots/admin-cleaning-390-1229.png) · [간편 예약 PC](QA/screenshots/admin-quick-1440-1229.png)

## 2026-12-20 대실·현장 준비·청소 및 객실 조회

운영 v1.0.24와 대조한 계약은 183개 경로, 199개 작업이다. 서버 주소를 정규화한 스냅샷과 생성 타입, 기존 숙박·장기 투숙 입력, 변경된 대실 요청 및 관리자 전용 명령을 검사했다. 데이터와 세션은 합성했다. 원격 업무 요청과 운영 데이터 변경은 없었다.

### 응답 순서와 표시 시간

이전 공개 빌드 1ac79ed와 새 압축본에 같은 Chromium 158, 390px, 121실을 사용했다. 객실 70ms, 배정 영향 450ms, 예약 800ms 지연을 주고 새 브라우저 컨텍스트 3개에서 최초와 같은 탭 재방문을 측정했다. 숫자는 각 3회 중앙값(ms)이다. 시작점은 문서 초기화이며, 완료는 객실 카드에서 청소 판단과 예약 일정 모두 확인된 시점이다.

| 빌드와 진입 | 오늘 객실 요청 | 첫 호실 | 청소 확인 후 입실 가능 표시 | 일정까지 확정 |
|---|---:|---:|---:|---:|
| 이전 최초 | 2 | 391 | 청소 확인 전 표시 | 1,058 |
| 이전 재방문 | 2 | 264 | 청소 확인 전 표시 | 989 |
| 변경 최초 | 1 | 368 | 758 | 1,064 |
| 변경 재방문 | 1 | 319 | 701 | 984 |

- check-room-board-performance.mjs에서 동시 새로고침 1회, 정상 빈 목록·오류·일부 필드 누락, 과거·미래 왕복, 계정·역할 변경, 한국 자정, 저장 및 실시간 변경 뒤 응답 역전을 확인했다. 입력·선택 범위·스크롤이 유지됐다. 검수에 1.5초 지연을 넣어 신고의 독립 조회·오류·재시도를 검사했다. 합성 응답에 Server-Timing이 없어 서버 처리 시간은 비교하지 않았다. 중복 요청은 사라졌지만 재방문 첫 표시는 55ms 늦었고 전체 확정 시간은 비슷했다.
- check-room-memo-batch.mjs에서 최초 2실을 읽은 뒤 요청당 70ms로 3회 비교했다. 개별 119회(중앙값 2,625ms)에서 50·50·19실 총 3회(551ms)로 줄었다. 재검색은 양쪽 모두 0회였다. 0·1·49·50·51·121실, 입력 전환, 최신 저장·삭제, 누락·중복, 401/403/404/429/503과 재시도를 확인했다. 운영 설정 키는 roomFixedMemoBatch다.
- check-startup-performance.mjs에서 설정·인증 본문이 멈춘 경우 1,450ms에 스켈레톤으로 전환됐고, 재시도 후 진입했다. 실제 기기 속도나 운영 API 지연에 대한 보장으로 해석하지 않는다.

### 화면과 회귀 확인

- #450·#433·#434. check-day-use, check-readiness-resolution, check-unified-operations, check-reservation-cancellation, check-checked-in-reservation-detail로 한국 시간 대실 생성·수정, 같은 날 여러 회차·숙박·장기, 첫 사용과 현장 확인, PIN이 남는 합성 142호, 입퇴실 기록, 누락 시 재조회와 충돌·응답 유실·동일 키 재확인을 확인했다.
- #445·#443·#451. #448의 상태 판정을 #453의 예약 색인과 통합했다. check-room-state-axes에서 합성 637호의 퇴실 전 점유, 퇴실 후 기존 청소 작업 한 건, 미배정 표시와 완료 후 상태를 대조했다. check-assignment-live-updates로 실시간 갱신과 계정 격리를 검사했다.
- #449. check-multiple-maid-rooms에서 A 제출 뒤 B·C의 진행·사진·제출을 각각 유지했다. 타인·미통보·이전 배정과 동일 객실 중복 시작을 막고, 늦게 도착한 PIN 응답을 폐기했다. check-cleaning-workflow, check-photo-queue-handoff, check-lazy-cleaning으로 기존 사진과 업무 전환을 검사했다.
- #365. check-remittance-history와 check-developer-reset-preview는 화면을 열 때만 조회하며, 세션과 권한이 달라지면 응답을 버리고 쓰기 요청을 보내지 않는지 검사한다.
- 360·390·768·1440px 화면에서 주요 동작, 키보드, 포커스, 닫기·뒤로가기, 가로 넘침과 콘솔을 점검했다. 대표 화면은 QA/screenshots/day-use-form-390.png, day-use-rounds-390.png, readiness-confirmed-pin-390.png, maid-multiple-finish-390.png와 room-status-checkout-before.png·room-status-checkout-after.png, remittance-history-390.png, developer-preview-390.png에 있다.
- check-release-operations.mjs는 압축된 HTML을 그대로 열고 가상 API에서 준비 확인, 촛불·PIN 제한, 대실 2회차, 미입실 취소·입퇴실 차단·세 가지 충돌, 메모 검색을 검사한다. RMS_TEST_HTML에 로컬로 받은 공개 HTML 경로를 지정할 수 있다.
- 합성 검수와 별도로 #220 도어락과 Drive, #359 실제 2인 이상 배정, #364 휴대폰 잠금화면과 수신, #444 실제 모바일 사진 전송 및 #449 실기기 동시 청소는 현장 검수가 남는다. Drive 가져오기·두 장 전송·썸네일은 기존 OFF를 유지한다.

## 2026-12-20 앱 시작 지연과 청소 기록

### 운영 빌드와 비교

`RMS_BASELINE_SHA=cd14a3e node scripts/check-startup-performance.mjs`로 개발 브랜치 원본과 운영 압축을 적용한 파일을 비교했다. Chromium 158, 390×844, 합성 객실 120개와 예약 360건을 사용했다. 시간은 주소로 이동한 뒤 해당 DOM이 생성될 때까지다. 실제 손님 데이터와 현장 휴대전화 네트워크는 사용하지 않았다.

| 항목 | 변경 전 | 변경 후 |
| --- | ---: | ---: |
| 단일 HTML | 2,296,432 B | 1,465,891 B |
| 동일 조건 gzip | 534,260 B | 389,958 B |
| 예약 목록을 1.6초 늦췄을 때 첫 객실 카드 | 2,240 ms | 439 ms |
| 간편 예약표 3회 중앙값 | 659 ms | 442 ms |
| 관리자 오늘 화면 초기 요청 수 (별도 합성 시나리오) | 9회 | 8회 |

- 설정 응답 본문을 중단한 경우 첫 연결 화면이 136ms, 공통 스켈레톤이 1,450ms에 나타났다. 저장된 세션의 사용자 확인 응답 본문을 중단한 경우 각각 89ms와 1,451ms였다. 대기 중 업무 화면은 보이지 않았다. 두 경우 모두 시간 초과 뒤 다시 연결 또는 로그인 상태 재확인으로 홈에 진입했다. 1.5초는 첫 대기 화면 전환 목표이며 서버 응답이나 모든 기기의 실제 그리기 시간을 보장하지 않는다.
- 느린 객실 요청 중 오늘 화면으로 이동하고 청소 기록 검색을 열었다. 늦게 도착한 객실 결과가 새 화면을 덮지 않았다. 종료일 전후 7일, 객실번호와 메이드 검색, Enter, 알림 창 즉시 열기와 Escape, 응답 후 닫힌 창 유지, 360·390·768·1440px 가로 넘침을 확인했다. 대표 화면은 [객실 로딩](QA/screenshots/loading-390.png)과 [청소 기록 검색](QA/screenshots/archive-390.png)이다.
- `check-cleaning-workflow`의 합성 브라우저 검사 40개를 통과했다. 본인 일반 제출의 수정 가능 상태와 사진 선택 활성화, 촛불 수량 변경, 리비전 1에서 2로 재제출, 현장 완료·현재 수량·승인 중복 호출 없음, 타인·과거·폭탄방 수정 차단을 확인했다. 승인 없는 적립과 당일 전체 수정은 [백엔드 #716](https://github.com/wrongstory/room-management-system-backend/issues/716)이 남아 있다.
- 앱 설정과 API는 로컬에서 가로챘다. 연결된 브라우저의 원래 탭을 사용할 수 없어 저장소의 Playwright 검사를 사용했다. 브라우저 검사에서 차단한 서비스 워커 등록 안내는 제외했다. 서비스 워커는 별도 모의 캐시 검사에서 느린 네트워크 대체, 비동기 쓰기, 민감 경로 제외를 확인했다. 실제 로그인·사진 전송·정산·청소 제출·푸시 수신과 설치된 기기 업데이트는 시험하지 않았다.
- 원본에도 실패하던 데모 예약 이동 검사의 D-1 상태 기대값을 10월 31일 객실 정책에 맞췄다. 검증용 응답도 현재 알림 배지 API와 사진 보관 만료 문구에 맞췄다. 기존 이동 전후 시나리오, 역할 전환, 오류·빈 상태 구분, 키보드·모달·뒤로가기·포커스, 객실 상태·예약·주급과 사진 큐 회귀를 확인했다.

## 2026-12-20 메이드 사진 전송과 특이사항 메모

사진을 여러 장 선택하면 대기 사진의 상태와 해당 사진 목록만 갱신한다. 사진 파일 선택창과 메모 입력창은 유지한다. 첫 장이 512 KiB 이하의 JPEG 또는 WebP이면 먼저 표시하고 나머지는 전송 준비가 끝나면 표시한다. 특이사항 사진이 대기 중이거나 실패하면 등록을 보류한다. 휴대폰에서 용량 초과로 거절한 사진은 재시도 대신 새 사진을 선택할 수 있게 했다. 기존 배정·검수 절차, 업로드 방식과 서버 계약은 유지했다.

### 화면 교체 횟수

기준은 개발 브랜치 `1568a9b`이다. Chromium 143에서 같은 합성 JPEG와 모의 응답을 사용했다. 390px 화면에서 사진을 선택한 직후부터 전송이 끝날 때까지 `MutationObserver`로 문서에서 제거된 요소를 셌다. 개별 사진에는 대기 사진의 교체와 이동도 포함한다. 수치는 한 번의 비교 결과이며 전송 시간이나 실제 휴대폰의 속도를 나타내지 않는다.

| 상황 | 측정 대상 | 변경 전 | 변경 후 |
| --- | --- | ---: | ---: |
| 청소 사진 20장 순차 전송 | 사진 영역 전체 | 61 | 0 |
| 청소 사진 20장 순차 전송 | 개별 사진 | 1,200 | 39 |
| 청소 사진 20장 두 장씩 전송 | 사진 영역 전체 | 51 | 0 |
| 특이사항 사진 3장 전송 | 메모 입력창 | 10 | 0 |

### 확인한 작업

- 360·390·768·1440px에서 각 7개 사례를 확인했다. 청소 사진 12장과 20장, 두 장씩 전송하는 기존 옵션, 폭탄방, 특이사항, 중간 실패 후 재시도, 이전 구역별 사진 양식이 대상이다. 구역별 양식은 기존 표시 방식을 유지한다.
- `node scripts/check-photo-queue-handoff.mjs`에서 같은 특이사항의 사진 3장을 올리며 입력창, 파일 선택창, 첫 등록 사진과 선택 범위 유지를 확인했다. 첫 장만 저장된 시점에는 등록 버튼과 직접 등록 동작이 모두 차단됐다. 10장 중 1장이 용량을 초과한 경우 기존 9장이 유지되고 새로 선택한 1장만 전송됐다.
- `scripts/check-cleaning-workflow.mjs`의 39개 확인 항목, `scripts/check-maid-photo-history-fixes.mjs`, `scripts/check-lazy-cleaning.mjs`를 실행했다. 키보드 제출, 확대와 뒤로가기, 다른 객실로 이동, 검수 요청, 사진 재조회 및 권한 변경을 검사했다.
- 사진 성능 검사는 `scripts/check-photo-performance.mjs`의 과거 비교본 두 개를 GitHub의 동일 리비전에서 읽고 파일 해시를 대조해 사용했다. 4배 CPU 감속과 합성 지연 환경에서 1·5·20장 첫 미리보기, 순차 전송과 누적 진행률을 확인했다. 별도 두 장씩 전송하는 시험에서 역순 응답과 실패 항목 재시도도 확인했다. 운영 설정은 바꾸지 않았다.
- `node scripts/check-workspace.mjs`, `node scripts/check-pwa.mjs`, `node scripts/check-photo-rollout.mjs`를 실행했다. 서비스 워커 버전은 `2026-12-20-1`이다.
- [390px 특이사항 사진과 선택한 메모](QA/screenshots/maid-issue-photo-progress-390.png)에는 합성 사진과 테스트 문구만 사용했다. 실제 기기의 한글 자판 조합, 카메라·HEIC 코덱, 호텔 통신망과 운영 API는 검증하지 않았다. 앱 종료 뒤 사진 전송을 이어가는 기능은 추가하지 않았다.

## 2026-12-10 입실 후 예약 상세·변경 복구

실제 입실된 활성 예약을 열면 상세 GET 뒤 입실 전 전용 `excludeReservationId` 미리보기를 호출해 409가 상세 전체 실패로 표시되던 흐름을 수정했다. 합성 637호의 예약 체크인은 12월 9일 16:00, 입실 처리 기록은 12월 10일 07:42, 예정 퇴실은 12월 10일 11:00으로 두었다. 운영 문의 번호와 서버 로그의 대조는 수행하지 않았으며, 같은 오류 분기의 재현으로 원인을 확인했다.

- `node scripts/check-checked-in-reservation-detail.mjs`: 실제 HTML의 함수를 추출해 11묶음의 합성 회귀를 통과했다. 투숙 중 상세·인원·고객명·퇴실 변경, 입실 전 미리보기 유지, 입실·종료 경합, 미리보기 503/409, 민감정보 상세 조회 실패, 실제 변경의 버전 충돌과 예약 겹침, 인증 세대 변경을 검사했다.
- 객실 이동 후에는 상세 API의 현재 객실을 사용하고 원래 예약 체크인의 정밀도와 버전 CAS를 보존했다. 종료 미정 장기 투숙의 종료일 확정도 확인했다. 변경 실패 때 입력과 원래 버전을 유지하며 자동 재시도하지 않는다. 실제 `STALE_VERSION` 뒤 다시 상세를 열면 캐시 대신 최신 GET을 사용한다.
- 실제 폼 HTML에서 원래 예약 체크인·읽기 전용 입력·별도 입실 처리 기록과 입실 전 입력 유지 여부를 검사했다. `node scripts/check-workspace.mjs`, `node scripts/check-pwa.mjs`, `git diff --check`를 통과했다. 서비스워커는 `2026-12-10-1`이다.
- `npm run contract:test-diff`와 `npm run contract:diff -- --base-ref origin/dev`를 통과했다. API 계약과 generated client는 변경하지 않았다. `contract:check`에 필요한 기존 개발 의존성 `openapi-typescript`가 로컬에 설치되어 있지 않아 전체 생성물 재검사는 실행하지 않았으며, 의존성 설치도 하지 않았다.
- main 기준 운영 릴리스 트리에서도 합성 11묶음·작업공간·PWA·`contract:diff -- --base-ref origin/main`을 다시 통과했다. main에만 있던 릴리스 문서·QA 기록·증거 이미지를 보존했다.
- 렌더 검증을 위한 Browser 초기화는 `Browser access requires the originating browser context`로 실패했다. Cloud Browser의 로컬 fixture 접근은 `net::ERR_CONNECTION_REFUSED`였고, 이어서 만들어진 내부 오류 페이지는 URL 정책으로 차단되어 다시 접근하지 않았다. 승인된 로컬 Playwright 검증은 설치된 패키지의 Chromium 실행파일이 없어 시작하지 못했다. 시스템 Chromium도 wrapper만 있고 실행파일이 없었으며, 기존 Playwright의 공식 브라우저 asset 다운로드는 HTTP 403 `Site Unavailable`로 실패했다. 다른 호스트·프록시·시스템 설치는 시도하지 않았다.
- 따라서 360·390·768·1440px 실제 렌더, 키보드·포커스·가로 넘침·화면 콘솔 검사와 새 PNG는 **NOT RUN**이다. 위 함수·HTML 검사 결과를 실제 브라우저 통과로 간주하지 않는다. 실제 운영 로그인 후 상호작용과 휴대전화 실기기도 미검증이다.
- 운영 예약·고객명·입퇴실·청소 데이터는 변경하지 않았다. 모든 변경 요청은 합성 응답을 사용했다.

## 2026-12-09 관리자 근무표와 퇴사자 이력

합성 관리자 화면에서 활성 메이드 2명과 그 외 상태 8명을 함께 반환했다. 변경 전 [390px 근무표](QA/screenshots/maid-roster-before-390.png)의 9/10명이 변경 후 [390px](QA/screenshots/maid-roster-390.png)과 [1440px](QA/screenshots/maid-roster-1440.png)에서 1/2명으로 바뀌었다. 퇴사자의 가능일 변경 요청은 사라졌다.

- [근무 기록](QA/screenshots/maid-history-1440.png)에서 퇴사자의 실근무가 있는 주와 완료 기록이 없는 경우를 비교했다. 선택 목록과 요약도 같은 기준을 따르고, 선택한 퇴사자가 빠지면 전체 보기로 돌아간다.
- [주급 정산](QA/screenshots/maid-payroll-1440.png)에서 빈 항목은 사라지고 청소비, 합계 0원인 조정, 음수 이월, 송금 기록이 남았다. 급여 추가 대상에는 활성 2명만 표시했다. 메이드 본인 조회와 활성 0명 상태도 확인했다.
- 연결된 브라우저가 로컬 서버에 접근할 때 ERR_CONNECTION_REFUSED를 반환해 Chromium 158과 저장소의 Playwright 환경에서 `node scripts/check-active-maid-roster.mjs`를 실행했다. 360·390·768·1440px에서 탭 이동, 키보드, 대화상자, 포커스 복귀, 뒤로가기, 가로 넘침과 콘솔 검사를 통과했다. 운영 데이터 쓰기와 실제 송금은 하지 않았다.

## 2026-12-09 객실 상태 배경 여백

합성 관리자 화면에서 캡처와 같은 스탠다드 350호, C 엘리베이터, 입실 가능 상태를 재현했다. [수정 전 485px](QA/screenshots/room-status-before-485.png) · [수정 후 485px](QA/screenshots/room-status-after-485.png) · [수정 후 390px](QA/screenshots/room-status-after-390.png)

- 485px에서 좌우 11px, 390px에서 네 방향 11px이 남던 현상을 확인했다. 변경 후 360·390·420·421·485·505·768·1024·1100·1101·1240·1241·1440px에서 합성 객실 6개의 상태 배경과 칸 안쪽 경계 사이 거리는 모두 0px이었다.
- 연결된 브라우저에서 로컬 서버가 ERR_CONNECTION_REFUSED를 반환해 Chromium 158과 저장소의 Playwright 검사로 확인했다. `scripts/check-room-state-axes.mjs`에 상태 칸 크기 검사를 추가했고, 기존 캡처를 보존하기 위해 검사 출력 경로를 임시 폴더로 지정했다. 필터, 예약 현황, 객실 상세, 키보드 포커스, 대화상자, 뒤로가기, 접근성 이름, 가로 넘침 검사를 통과했다. 예기치 않은 요청과 콘솔 경고·오류는 없었다.
- 실제 휴대전화와 운영 로그인 화면은 이 검사에 포함하지 않았다. 예약과 청소 상태 판정은 변경하지 않았다.

## 2026-12-09 반려 이력이 남은 객실의 현재 청소 상태

합성 관리자 객실에서 대상별로 최신 배정인 반려 2건과 최종 승인 1건을 함께 반환했다. 변경 전 운영 코드에서 ‘청소 미완료 · 재청소’를 재현했다. 변경 후 서버가 청소 불필요·입실 가능으로 판정한 객실의 [모바일 카드](QA/screenshots/room-readiness-card-390.png)와 [데스크톱 카드](QA/screenshots/room-readiness-card-1440.png)에 ‘입실 가능’이 표시됐다. [청소 작업 상세](QA/screenshots/room-readiness-detail.png)에는 지난 재청소나 담당자, 요금이 남지 않았다.

- Chromium 158과 합성 응답으로 360·390·768·1440px에서 객실 상태, 필터와 집계, 상세 이동, 뒤로가기, 키보드와 포커스, 가로 넘침, 접근성 이름과 콘솔을 확인했다. 실제 진행 중인 재청소, 운영 제한, 입실 준비 승인 대기, 일부 조회 실패, 간편 예약 색상도 검증했다.
- `node scripts/check-room-state-axes.mjs`, `RMS_QA_SCOPE=rejected-rounds node scripts/check-cleaning-workflow.mjs`, `node scripts/check-assignment-planning-day.mjs`를 통과했다. 청소 완료 목록에서 해당 객실의 반려 2건과 승인 1건을 함께 확인했다.
- 운영 로그인과 실기기 화면은 검증하지 않았다. 운영 예약·입실·청소 기록은 변경하지 않았다.

## 2026-12-09 관리자 객실 카드 고정 메모와 검색

연결된 브라우저에서 로컬 주소가 ERR_CONNECTION_REFUSED로 열리지 않아 저장소의 Playwright 검사와 Chromium 158을 사용했다. 합성 관리자 24개 객실에서 변경 전후 390·1440px 화면을 비교했다. 기존 객실 유형·위치 아래에 메모가 들어가고 카드 버튼과 상태는 유지된다. [390px](QA/screenshots/room-card-memo-390.png) · [1440px](QA/screenshots/room-card-memo-1440.png)

- 360·390·768·1440px에서 페이지 제목·내용, 가로 넘침, 키보드 초점, 모달과 뒤로가기, 조작 영역과 접근성 이름, 콘솔 오류를 확인했다. 객실 상태, 유형별 호수 정렬, 예약·상세 진입과 내보내기 검사가 통과했다.
- 합성 553호의 ‘금요일 청소’를 부분 검색하거나 띄어쓰기를 생략해 찾았다. 메모 저장·비우기 뒤 목록 반영, 화면 밖 객실의 긴 메모 검색, 일반 텍스트 표시, 빈 결과와 조회 실패 구분, 실패 건 재시도, 동시 4건 이하, 중복 조회 방지와 계정 종료를 검사했다. 검색어가 브라우저 기록이나 영속 저장소에 들어가지 않았으며 필터 CSV에 메모 원문이 없었다.
- 실행한 검사는 scripts/ 아래의 check-room-fixed-memo.mjs, check-room-state-axes.mjs, check-room-export.mjs, check-room-reservation-badges.mjs, check-live-performance.mjs, check-workspace.mjs와 npm run contract:check, npm run contract:test-diff다. 기존 내보내기 검사의 레이트 체크아웃 시각과 알림 응답, 기존 메모 검사의 수행 일괄 조회 응답도 현재 계약에 맞췄다.
- 운영 계정·실제 객실의 메모와 휴대전화 실기기는 미검증이다. 객실별 고정 메모 GET만 지원해 최초 전체 검색은 대상 객실 수와 네트워크 속도에 따라 시간이 걸린다. 조회 결과는 같은 관리자 세션의 메모리에서만 재사용하고 다시 검색할 때 2분이 지난 항목은 새로 읽는다. 탭을 숨기거나 세션이 끝나면 비운다.

## 2026-12-09 관리자 객실번호 정렬

- 객실 목록의 기본 정렬은 기존 순서를 유지한다. 호수 오름차순과 내림차순은 전체 객실 또는 선택한 유형의 검색·필터 결과에 적용한다. 청소 배정 순서와 내보내기에는 적용하지 않는다.
- Node에서 운영용 목록과 데모 목록의 렌더링 함수를 실행했다. 기준 객실 121개로 전체와 네 가지 유형, 세 정렬 방식, 검색어 없음·일부 일치·결과 없음의 90개 조합을 검사했다. 자리 수가 다른 호수 정렬, 공실 필터, 기본 순서 복구, 원본 배열 보존도 확인했다.
- `node scripts/check-workspace.mjs`와 `node scripts/check-pwa.mjs`를 통과했다. `scripts/check-room-state-axes.mjs`에 네 화면 너비별 정렬과 키보드 검사를 추가했다. 연결 브라우저 시간 초과와 로컬 Chromium 실행 파일 부재로 실제 브라우저 검증과 화면 캡처는 완료하지 못했다. 운영 데이터는 변경하지 않았다.

## 반려된 청소 회차와 현재 재청소

같은 객실의 퇴실 청소와 첫 재청소를 반려한 합성 데이터로 검사했다. 관리자 오늘 배정 탭·객실 배정표·배정 변경 목록·진행 중에 마지막 재청소 한 건이 표시된다. 완료 탭에서 객실번호로 검색하면 이전 두 회차가 각각 검수 반려로 표시된다. 늦게 남은 초안이나 고정 배정이 새 재청소를 차단하지 않는지도 검증했다.

[배정표 1440px](QA/screenshots/active-reclean-board-1440.png)

## 2026-12-08 메이드 고객 미퇴실 신고

- 합성 메이드 계정에서 재청소·연박·추가 청소의 신고 항목을 확인했다. 세 종류 모두 고객 미퇴실 버튼이 숨겨지고 폭탄방 신고 버튼이 표시됐다. [재청소 신고 영역 390px](QA/screenshots/maid-reclean-report-actions-390.png)
- 퇴실 청소의 시작 전과 진행 중에는 키보드로 확인창을 열고 Escape로 닫으면 포커스가 돌아왔다. 다시 열어 확정하면 모의 서버에 현재 배정과 수행 버전을 담은 신고가 한 번씩 전달됐다. 확인 중 수행 버전이 바뀌면 안내가 표시됐고 신고 요청은 0건이었다.
- Chromium에서 360·390·768·1440px 가로 넘침과 페이지 오류를 점검했다. 실행 명령은 `RMS_QA_SCOPE=checkout-report node scripts/check-cleaning-workflow.mjs`다. 실제 객실의 신고 생성과 관리자 알림 수신은 미검증이다.

## 청소 자동 배정 미리보기

관리자 합성 세션으로 청소 관리 → 오늘 배정에 진입했다. 360·390·768·1440px에서 방식 선택칸이 없는 카드와 가로 넘침 여부를 확인했다. 키보드 Enter로 미리보기를 연 뒤 다시 추천을 요청하고 객실별 담당자를 수동으로 선택했다. 두 POST 모두 `/v1/assignments/preview`에 같은 날짜와 `balanced_zone_fee`를 전달했고 저장·통보 요청은 0건이었다. [390px 화면](QA/screenshots/balanced-preview-390.png)

요청 단위 회귀에서는 날짜·계정 전환, 늦게 도착한 성공·오류 응답, 재추천 중 저장 방지와 최종 결과 저장을 확인했다. 브라우저 검증에는 합성 객실과 메이드를 사용했다.

## 2026-12-08 관리자 화면 조회 및 로딩 점검

운영 관리자 세션에서 오늘, 객실, 간편 예약, 청소, 메이드, 더보기의 진입과 일부 조회 동작을 확인했다. 첫 점검에서 객실 메뉴의 클릭부터 화면 내용 확인까지 약 5.1초가 걸렸고 후속 반복에서는 약 1.45초였다. 브라우저 조작과 화면 확인이 포함된 값이며 운영 API 단독 지연과 배포 후 개선율은 미측정이다.

- 합성 API 회귀에서 관리자 홈의 배정 중복 GET을 2회에서 1회로 줄였다. 첫 화면 전체 요청은 같은 기준에서 10건에서 9건으로 줄었다. 알림 배지 응답을 보류한 동안 객실 목록이 표시됐고, 과거 날짜를 조회하는 동안 오늘 객실이나 빈 검색 결과가 표시되지 않았다.
- 더보기의 오프라인 완료 기록은 클릭 직후 로딩 화면을 표시했다. 요청 오류 뒤 재조회, 정상 빈 상태, Escape 닫기, 360·390·768·1440px 가로 넘침 검사를 통과했다. 컴플레인 바로가기는 담당 청소 조회를 시작한다. [390px 합성 화면](QA/screenshots/admin-offline-records-390.png)
- `check-workspace.mjs`, `check-live-performance.mjs`, `check-operational-api.mjs` 통과. `check-live-navigation.mjs` 및 `check-live-connections.mjs`는 수정 전 dev와 수정본에서 전체 통과하지 못했다. 전자는 unread-count fixture 누락, 후자는 fixed-memo fixture 누락과 모달 관련 검증 실패가 관찰됐다.
- 운영 예약·청소·주급·벌점 기록 쓰기, 알림 발송과 실기기 수신, 운영 배포 전후 성능 비교는 미실행이다.

## v1.0.18 상시 벌점

운영 API와 공개 Swagger의 177개 경로·193개 연산 및 스키마를 대조했다. 새 쓰기는 관리자용 `POST /v1/complaints/manual-penalties` 한 개다. 실제 직원 벌점 등록은 합성 데이터로 검증했다.

- 관리자 → 메이드 → 컴플레인·벌점 → 벌점 추가. 청소 이력이 없는 활성 메이드, 비활성 계정 제외, 필수 사유와 1~10점, 권한 거절, 응답 유실 후 같은 키 재시도, 본인 상세와 이의 버튼을 Chromium에서 확인했다. 상세와 최초 접수 이력에서 여러 줄·특수문자 사유가 원문대로 표시됐다. [390px 화면](QA/screenshots/manual-penalty-390.png)
- 360·390·768·1440px 가로 넘침과 조작 영역, 키보드·모달, 콘솔 검증 통과. 기존 컴플레인 접수, 주급·담당 변경, 관리자/메이드 A·B 로그인과 알림 회귀도 합성 데이터로 통과했다.
- 실행한 회귀는 `check-operational-api.mjs`, `check-v1017-login-flows.mjs`, `check-performer-and-extra-pay.mjs`, `check-device-push.mjs`다. 실제 계정 쓰기, 현장 도어락, 휴대전화 잠금 알림 및 운영 사진 속도는 미검증이다.

## 2026-12-07 · v1.0.17 로그인·알림 연결 보완

운영 #397의 HTML/SW와 설정을 읽어 기존 연결을 확인하고, 반려 사유 선택 입력·원문 보존, 정정 충돌 복구, 푸시 단독 주급 갱신, 실시간/푸시 음 중복 억제를 보완했다. 관리자·메이드 A/B는 별도 Chromium context에서 합성 로그인 폼으로 인증·새로고침했다. 전날 일반/재청소 제출, 교대 후 후임 사진, 추가 급여의 지급 주차 구분, 응답 유실 동일 키, 자동 업무/배지/명세 갱신을 검수했다.

[기능별 결과·운영 계약 해시·기기별 미실행 표](../DOCS/QA_V1_0_17_FRONTEND.md). 360/390/768/1440px, 키보드·모달·Back·앱 콘솔을 확인했다. 승인된 전용 운영 계정/데이터가 없어 사용자의 선택대로 운영 쓰기 0회이며, iPhone/Android 실제 푸시·소리 및 서버 원장 불변성은 미검증이다. 합성 성공을 운영·실기기 성공으로 표시하지 않는다.

## 직접 벌점 등록 · 2026-12-05

로컬 Chromium 158에서 합성 메이드 계정으로 검증했다. 브라우저 연결이 시간 초과되어 저장소의 Playwright 회귀 검사를 사용했다. 360/390/768/1440px에서 입력칸·저장 버튼의 폭과 44px 높이, 가로 넘침을 확인했다. 청소 0건에서 등록, 1~10점 범위·공백 사유 검사, 비활성 설정에서 요청 차단, 확정 오류 후 입력 유지, 응답 유실 뒤 같은 키 재시도, 목록·상세 재조회, 메이드의 생성 버튼 숨김과 본인 이의 동작 노출을 확인했다. 기존 청소 컴플레인 검토·판정·확인과 주급 회귀 검사도 통과했다.

등록·조회 응답은 합성 API로 검증했다. 운영 저장 및 서버의 권한·급여 원장 검증은 백엔드 #647에 인계했다. 화면은 `QA/screenshots/manual-penalty-390.png`에서 확인할 수 있다.

## 2026-12-05 전날 반려된 객실의 다음 날 재청소

139호의 전날 퇴실 청소와 오늘 재청소를 모의 API에 넣어 수정 전 객실 버튼 두 개를 재현했다. 수정 후에는 새로 로그인한 화면과 업무 갱신 모두 객실 버튼 하나에 두 회차를 표시한다. 회차별 청소일, 기존 작업 메모, 반려 사유·제출 내역, 현재 재청소의 시작 버튼을 확인했다. 360·390·768·1440px에서 회차 선택과 화면 너비를 확인했다. [139호 재청소 화면](QA/screenshots/maid-reclean-overnight-390.png)

## 2026-12-05 · 사진 두 장 예약 전송과 목록 썸네일 (#206, 백엔드 #411)

Chromium 158과 합성 이미지·API에서 청소 사진 모음에 1·5·20장을 선택하고, 검수 화면을 같은 세션에서 두 번 열었다. 아래 값은 한 번의 비교 실행에서 관측한 응답 본문 크기와 경과 시간이다. 파일 선택부터 서버 수락 및 모음 리비전 확인까지를 업로드 시간으로 쟀다. 두 번째 열람은 같은 사진의 목록을 다시 불러온 결과다.

| 장수 | 업로드 / 목록 | 목록 응답 바이트 (최초 / 반복) | 첫 사진 표시 ms (최초 / 반복) | 업로드부터 마지막 확인까지 ms |
|---:|---|---:|---:|---:|
| 1 | 순차 / 원본 | 102,359 / 102,359 | 52 / 48 | 166 |
| 1 | 최대 두 장 / 썸네일 | 868 / 868 | 50 / 48 | 116 |
| 5 | 순차 / 원본 | 511,795 / 511,795 | 67 / 48 | 400 |
| 5 | 최대 두 장 / 썸네일 | 4,340 / 4,340 | 49 / 47 | 565 |
| 20 | 순차 / 원본 | 2,047,180 / 2,047,180 | 48 / 49 | 1,235 |
| 20 | 최대 두 장 / 썸네일 | 17,360 / 17,360 | 48 / 50 | 1,413 |

20장 썸네일 목록의 전송량은 줄었고 업로드 완료는 이번 합성 실행에서 더 오래 걸렸다. 실제 휴대폰·운영 네트워크·Drive에서의 수치는 미측정이다. 두 기능은 독립 설정 `RMS_PHOTO_UPLOAD_BATCH`, `RMS_PHOTO_THUMBNAILS`로 제어하며 기본값은 모두 꺼짐이다.

같은 모음의 두 장에 대해 별도 묶음 키와 각 파일의 키·리비전을 검증했다. 한 장이 남는 경우와 역순 완료, 예약 및 바이너리 응답 유실, 공급자 오류, 거부된 사진만 다시 선택한 경우를 재현했다. 성공 항목 중복 없이 서버 모음에 남은 장수와 최대 동시 전송 수를 확인했다. 목록에서 썸네일을 사용하고 확대 시 원본을 읽었다. 503 썸네일 생성 불가에서만 원본 보기 버튼을 표시했고 403·404·410에는 원본 요청이 없었다. 360·390·768·1440px에서 가로 넘침을 점검했다. 실행 명령은 `RMS_QA_SCOPE=batch node scripts/check-photo-performance.mjs`이며 대표 화면은 [썸네일 조회 실패 시 원본 보기](QA/screenshots/photo-thumbnail-fallback-390.png)다.

## 2026-12-05 메이드 객실 탭의 검수 반려와 재청소

- 모의 운영 API로 기존 화면의 211호 버튼 두 개를 재현했다. 변경 후 같은 객실 버튼 하나에서 재청소 시작, 반려 사유 확인, 원 제출 상세 열기와 복귀를 확인했다. 시작 요청과 제출 버튼은 재청소 배정에 연결됐다.
- 재반려 후 1차·2차 재청소 전환, 지시문 없는 재청소, 별도 컴플레인 배정의 독립 표시를 확인했다. Chromium에서 360·390·768·1440px 가로 넘침, 회차 버튼 최소 크기, 키보드 조작과 콘솔 오류를 검사했다. 실계정 청소 기록은 사용하지 않았다.
- 전체 청소 브라우저 회귀는 관리자 홈의 투숙 중 객실 필터에서 멈췄다. 수정 전 커밋 `297febe`에서도 동일하게 재현됐다.
- 검증 스크립트는 `scripts/check-lazy-cleaning.mjs`, 대표 화면은 [211호 재청소](QA/screenshots/maid-reclean-room-390.png)에서 확인할 수 있다.

## 2026-12-04 사진 재선택과 검수 요청 통합 회귀

현재의 검수 요청 한 번으로 사진 및 촛불을 확인하고 완료 후 제출하는 흐름을 Chromium 158에서 검증했다. 사진 20장, 동시 전송 한 건, 촛불 감소 확인과 버전 충돌, 제출 이력, 네 가지 화면 너비를 확인했다. 서버가 사진 한 장을 거부한 뒤 오류 표시를 기다리고 화면의 사진 선택 버튼으로 다시 선택했을 때 남은 대기열까지 총 3/3장이 저장됐다. 합성 API와 테스트 이미지로 확인했으며 운영 네트워크 속도 측정은 수행하지 않았다.

## 2026-12-04 · 지연 등록과 실제 입실 (#290)

- 합성 운영 모드에서 15:59·16:00·16:01 당일, 전날 입실 후 아직 숙박 중인 기간, 이미 퇴실 예정 시각이 지난 기간을 달력에서 키보드·포인터로 열고 확인했다. 선택한 일정과 최신 객실 버전이 각각 한 번의 등록 요청에 전달됐다.
- 입실 대기·청소 승인 필요, 미래 이동 객실, 실제 입실, 실제 상태가 없는 과거·미래 날짜와 구형 응답, KST 자정 경계를 확인했다. 360·390·768·1440px에서 예약 등록·수정·취소, 카드로 복귀, 오류·세션·응답 순서 및 가로 넘침을 확인했다.
- `scripts/check-reservation-card-refresh.mjs`, `scripts/check-room-state-axes.mjs`에서 Chromium으로 검증했다. 대표 화면은 `WIREFRAME/QA/screenshots/late-reservation-arrival-390.png`다. 운영 업무 쓰기와 실제 기기 검증은 미실행이다.

## 2026-12-04 · 최초 비밀번호 변경 복구 (#271)

- `scripts/check-password-change-retry.mjs`로 처리 중·응답 유실 시 최초 요청 키 보존, 다른 입력·중복 요청 차단, 운영 확인 후 새 요청과 세션 변경 시 폐기를 검증했다.
- `scripts/check-password-change-browser.mjs`에서 360/390/768/1440px 키보드·포인터로 중복 제출, 처리 중 및 서버 확인 실패 후 수동 재시도, 동일 키·본문, 204 후 세션 만료 시 새 비밀번호 재로그인을 확인했다. 운영 확인 오류 세 종류에서 문의 번호 표시, 복구 확인 전 새 요청 버튼 비활성, 복구 후 빈 입력창·포커스·새 키를 확인했다. 저장소와 URL·히스토리에 비밀번호를 보관하지 않았고 예상 밖 서버 요청·페이지 오류도 없었다.
- 대표 화면은 `WIREFRAME/QA/screenshots/password-change-pending-390.png`와 `password-change-recovery-390.png`다. 모든 계정·응답은 합성 자료이며 운영 계정 비밀번호는 변경하지 않았다.

## 2026-12-04 · 관리자 PIN 불일치 처리 (#220)

- 합성 API를 연결한 Chromium에서 캐시·당일 목록에 불일치가 있으면 관리자 보기·수정 요청이 0회임을 확인했다. 수정 직전 객실 상세가 불일치로 바뀌면 상세 GET 1회에서 멈추고 기존 원문을 가린다. 관리자 조회·수정·변경 준비에서 409 불일치를 받는 경우와 버전 누락 응답도 검증했다.
- 미설정 객실은 최초 등록 버전 0으로 편집기를 열었다. 메이드의 현재 통보 배정은 배정 ID만 보냈고 다른 배정 ID는 요청이 0회였다. 역할 변경 후 기존 PIN은 지워졌다. 엑셀 다운로드·문자열 유지, 일반 4자리·장기 4/6자리, Drive 가져오기 기본 비활성 회귀도 통과했다.
- 360·390·768·1440px에서 PIN 버튼 44px 이상, 영역 내 배치, 가로 넘침 없음, 키보드 Enter·Escape 동작을 확인했다. 관리자 카드 전후 캡처는 `QA/screenshots/pin-mismatch-admin-{before-,}{390,1440}.png`에 있다. 실제 객실 PIN이나 Drive 파일, 물리 도어락을 사용하지 않았다.
- 실행 도구는 `scripts/check-backend-handoff-oct13.mjs`이며 `--pin-mismatch-only`로 해당 시나리오만 실행할 수 있다.

## 2026-11-26 · 불필요한 객실 설명 정리

- 사용자 요청에 따라 오늘 객실 요약·객실 목록의 `투숙 중·공실은 전체 객실을 나눕니다. 일정·업무 조건은 중복 포함됩니다.`와 중복 집계 설명, 날짜 안내 뒤의 0건 표시 방식 설명을 제거했다. 객실 운영 상태의 실제 기록 표시 설명과 운영 중지 빈 상태의 위치 설명도 정리했다. 집계·필터·상태·업무 동작·오류·비활성 사유는 바꾸지 않는다. SW `2026-11-26-1`.
- PASS: `scripts/check-room-state-axes.mjs`의 독립 집계/중복 필터, 360/390/768/1440px, 목적 화면, 키보드/포커스/모달/뒤로가기, 44px/접근성 이름/가로 넘침, PIN 미설정과 실제 차단 구분, 청소 단계, 부분 조회 실패·미래/과거 날짜·날짜/세션 경합. 삭제 문구를 요구하던 assertion은 실제 `청소 상세 조회 실패` 안내와 재조회 버튼 검증으로 변경했다. console warning/error·pageerror·예상 밖 요청 0건.
- 동일 합성 관리자·객실·날짜·390/1440px 전후 비교: `QA/screenshots/room-copy-cleanup-before-{390,1440}.png` → `room-copy-cleanup-after-{390,1440}.png`. 같은 fixture로 입실 예정 2개·퇴실 예정 1개 유지와 설명 삭제, 운영 상태 HTML의 설명 삭제를 확인했다. 모바일/PC 렌더를 직접 확인했으며 기존 과거 증거 이미지는 보존했다.
- 브라우저 연결은 앞선 동일 작업의 originating browser context 누락/로컬 연결 실패로 사용할 수 없어 로컬 Playwright Chromium158과 합성 API를 사용했다. 실제 계정 업무 쓰기·운영 DB 변경 0회. 실기기 Safari/Android 및 설치 PWA 업데이트는 미실행이다. 정적 검사 `check-workspace`, 계약 검사 `contract:check`·`contract:diff`, `git diff --check` PASS. 운영 배포 신원·HTTP hash 확인은 릴리스 PR에 기록한다.

## 2026-11-25 · 검수 요청 한 번으로 청소 마무리

- 사용자 결정: 별도 `현장 청소 완료` 단계/버튼을 없앤다. 내 업무 → 청소 시작 → 사진 등록·촛불 수량 확인 → `검수 요청 제출` 한 번으로 청소 완료와 검수 요청을 순서대로 처리한다. 진행 중부터 촛불 입력과 제출을 허용하며 완료 시각은 제출 동작 중 서버가 기록한다.
- 기존 서버 계약을 유지한다. 사진 필수 조건/전송 대기, 촛불 유효성·회수 확인·version을 검사한 뒤 기존 CAS 완료 명령의 응답을 확인하고 제출한다. 과정 전체에 같은 busy 잠금을 적용하고 확인되지 않은 완료 응답으로 제출하지 않는다. 완료 성공 뒤 제출 실패는 완료를 재실행하지 않으며, 각 단계의 응답 유실은 동일 키·본문으로 확인한다. 과거/종료 작업과 다른 역할은 차단한다.
- 인터넷 연결이 필요한 최종 제출로 흐름을 통합했다. 오프라인에서는 완료와 검수 요청을 보내지 않고 입력을 유지한다. 별도 오프라인 완료 버튼/안내는 제거하고 사진 전송·제출 안내로 바꿨다. 기존 start-with-lease 계약과 이전 완료 작업의 조회·제출 호환은 유지한다. DB/migration/API 변경은 없다. SW `2026-11-25-2`.
- PASS: `RMS_QA_SCOPE=maid-actions node scripts/check-cleaning-workflow.mjs`: 시작 후 완료 버튼 0개·제출 버튼 1개, 사진 0장/전송 중 제출 차단, 촛불 오류·회수 확인/취소·stale version, 완료 403/409/잘못된 응답, 완료/제출 응답 유실 동일 키 replay, 완료 성공 뒤 제출 실패·입력 보존·재시도, 기존 field_completed/upload_pending/rejected 제출, 연속 클릭 시 완료/제출 각 1회, Enter 제출 후 검수 대기를 확인했다. 기존 업로드/삭제·PIN·신고/모달/포커스·Back·역할 회귀 포함.
- PASS: `check-photo-queue-handoff`에서 다른 객실 업로드 중 단일 제출, 같은 객실 대기 사진의 제출 차단, 직렬 업로드·재시도·날짜 이동 보존 확인. `check-lazy-cleaning`의 지연 조회·캐시·역할/세션 경합·날짜 전환도 PASS. 삭제된 완료 버튼을 기다리던 큐 테스트를 새 제출 흐름으로 갱신했다. workflow 응답 유실 검사의 첫 실행은 GET/POST 필터 누락으로 실패해 POST만 비교하도록 고친 뒤 PASS.
- 렌더 검증: 360/390/768/1440px 가로 넘침 없음, 44px 컨트롤·접근성 이름·키보드/포커스, 페이지 식별/본문·오류 overlay 없음, 앱 console warning/error·pageerror 0건. Browser 연결은 앞선 동일 작업에서 originating browser context 누락/로컬 연결 실패로 사용할 수 없어 기존 Playwright Chromium158을 사용했다. 모든 업무 쓰기는 합성 API이며 실제 업무 시작·완료·제출 0회.
- 같은 메이드·합성 211호·진행 중 상태의 전후 PNG: `QA/screenshots/maid-submit-before-{390,1440}.png` → `maid-submit-overview-{390,1440}.png`; 단일 제출 영역: `maid-submit-ready-{390,1440}.png`. 모바일 미제출 배지가 줄바꿈되지 않게 조정했다. 카드/사진/PIN/신고의 기존 목적은 유지한다.
- 한계: 실제 계정 업무 쓰기·Safari/Android 실기기·설치 PWA 업데이트 미실행. 전체 workflow의 기존 관리자 홈 fixture 실패는 앞선 기록과 같아 전체 PASS를 주장하지 않는다. 정적/계약 검사와 실제 운영 배포 신원·HTTP hash 확인은 이번 릴리스 PR에 기록한다.



## 2026-11-25 · 메이드 청소 시작 통합과 화면 정리

- 사용자 흐름: 내 업무에서 본인 객실을 펼치고 `청소 시작` → `현장 청소 완료` → 사진·촛불 확인 후 `검수 요청 제출`로 진행한다. 시작 버튼은 하나이며 기존 `start-with-lease` 계약으로 온라인 시작과 통신 대비를 함께 준비한다. 다른 신고·취소의 목적/권한/CAS는 유지한다.
- 작업 메모·청소 유형·베딩의 중복 표시를 줄이고 PIN 버튼을 축소했다. 다음 동작을 강조하고 문제 신고·담당 변경을 분리했다. 증빙 사진이 없는 폭탄방 신고에는 이유를 표시한다. 통신 안내는 키보드로 열 수 있으며 2시간 유효 범위·화면 종료/새로고침 시 임시 기록 소실·사진/검수 온라인 필요를 설명한다.
- 시작 응답 유실 후 동일 키 재시도에서도 통신 대비를 복원한다. 최초 요청 시각을 메모리에 유지해 재시도 시 서버/클라이언트 시각 보정을 다시 잡지 않는다. 2시간이 지난 뒤 온라인 완료와 재진입으로 임시 준비가 사라진 경우의 온라인 완료는 기존 완료 API를 사용한다. 사진·PIN·완료 이벤트의 영속 저장을 추가하지 않았다. SW `2026-11-25-1`.
- PASS: `RMS_QA_SCOPE=maid-actions node scripts/check-cleaning-workflow.mjs`의 단일 시작·409·동일 키 응답 복원·오프라인 완료/재연결 전송·2시간 만료/재진입·사진 업로드/삭제·중복 제출 방지·신고 모달/포커스·키보드 안내·360/390/768/1440px 넘침/44px/접근성 이름·console/pageerror 0. `check-lazy-cleaning`, `check-photo-queue-handoff`, `check-cleaning-planned-date`도 PASS. 전체 workflow 스크립트는 변경 전/후 모두 오래된 관리자 홈 fixture의 `filter-rooms=occupied` 조회 중 비활성에서 중단돼 전체 PASS로 기록하지 않는다. `maid-actions` 범위는 그 무관한 관리자 시나리오를 제외하고 실제 시작/완료/사진/제출을 모두 실행한다.
- PASS: `check-workspace`, `contract:check`, `contract:test-diff`, `contract:diff`, `git diff --check`. Browser 연결 확장은 사용 불가, cloud 브라우저는 로컬 서버 연결 실패. 로컬 Playwright + Chromium158로 합성 API만 사용했으며 실제 업무 시작/완료/운영 DB 쓰기는 0회다.
- 대표 PNG: `QA/screenshots/maid-actions-{before,after,progress}-{390,1440}.png`. 같은 역할·시나리오·폭으로 버튼 개수, 주 동작 우선순위, PIN 크기, 신고 영역 분리, 모바일 줄바꿈을 대조했다. 캡처는 임시 알림을 정리한 업무 정보 카드이며 실객실 정보가 아니다.
- 한계: 실기기 Safari/Android, 실제 계정 통신 중단, 운영 배포는 미실행이다. 현재 Vercel 연결이 없어 코드 반영과 운영 배포를 구분한다.

## 2026-11-06 · 원 퇴실일과 현재 청소일 분리

- 사용자 결정: 과거 퇴실 객실도11월7일 업무로 배정·통보했으면 현재 청소일은11월7일이다. 운영 DB 읽기에서 현재 통보26건 모두 `private.assignment_requested_planning_date`가 `2026-11-07`이며, 원본 `service_date`/target 날짜와 별도 보존됨을 확인했다. DB 데이터 정정·migration·예약/퇴실 이력 변경은 없다.
- 원인: 관리자 표가 `배정일 / 원 업무일`을 같이 표시했고 메이드 카드·읽기전용 판단·알림 이동은 과거 `serviceDate`/`availableFrom`을 사용했다. 실제 운영 카드의 `planningDate`를 공통 표시 모델에서 우선 사용하고 구 API의 필드 생략만 기존 `serviceDate`로 호환한다. API 원본을 덮거나 조회한 탭 날짜로 통보 배정일을 추측하지 않는다.
- 현재 카드/상세에는 `청소일 2026-11-07`, 과거 시각부터 접근 가능한 객실에는 `시작 가능 청소일 당일`을 표시한다. 실제·예정 퇴실일은 별도 이력 문구로 보존한다. 메이드의 당일 업무를 원 퇴실일 때문에 과거 작업으로 잠그지 않으며, 미래에는 `청소 예정`을 표시한다. 알림은 실제 계획일로 이동하고 수행 없는 관리자 상세 조회는 불필요한 lifecycle403을 만들지 않는다. 기존 카드·배정/메모/시작 버튼 목적은 유지한다. SW `2026-11-06-13`.
- 신규 `check-cleaning-planned-date.mjs`: 수정 전 관리자 날짜 혼동·관리자/메이드 알림 과거일 이동·당일 메이드 청소시작 누락4가지 재현. 수정 후10/8 퇴실→11/6 배정→11/7 청소, LA 브라우저/KST 날짜 경계, 미래 수행 없음·알림 이동·11/7 시작CAS, 원본 날짜 보존·과거/승인 읽기전용 PASS. 모든 API 요청은 합성 fixture이며 실제 작업 시작0회.
- 기존 `check-assignment-instruction-memo`, `check-cleaning-assignment-continuity`, `check-live-connections`, `check-assignment-planning-day` PASS. 메모 저장/통보·동시착수거절·권한·부분실패/동일키재시도·내일요금·모달/Back·기존 알림 목적화면을 확인했다. workspace/OpenAPI/생성client/contract diff 및 `git diff --check` PASS.
- Browser plugin not available → 기존 Playwright Chromium151, 로컬4189.360/390/768/1440px 가로넘침 없음, 페이지식별/본문·키보드 Enter/포커스·접근성이름·모달/Back·앱 warning/error/pageerror0건. 같은 역할·시나리오·뷰포트 전후를 비교했다.
- 대표 PNG: `QA/screenshots/cleaning-date-admin-{before,after}-{390,1440}.png`, `cleaning-date-maid-active-{before,after}-390.png`, `cleaning-date-maid-planned-after-390.png`. 원본/수정본의 카드·버튼 구조를 유지하고 청소일·당일 수행만 보정했다.
- 한계: 실제 운영26건의 날짜는 읽기로 확인했으며, 운영 날짜 전환 worker·실계정 청소시작·메이드 실기기 수신·Safari/Android는 미실행이다. 운영 배포 완료는 후속 기록으로 구분한다.

### 실제 청소일 기준 운영 배포 완료

- 개발 PR334/운영 PR335를 각각 필수 CI 통과·미해결 review thread 없음 확인 후 squash 병합했다. 운영 main `6d539d6d7b93379970bb6c1a130929c1bc41d3f5`; main API contract run42221373250/Pages run42221373295도 PASS.
- Vercel `dpl_FzsXWsBPorTytWGZbTp7WtkgdaSg` READY. 배포 `https://room-management-system-prod-1hhbnksr6.vercel.app`, 운영 alias `https://room-management-system-prod.vercel.app`. HTML SHA256 `9d27e99483a3fb1d9617acff50670032474edda97305817bdd89f3c389fa4d4d`, SW `2026-11-06-13`.
- index/sw/runtime/build-info4개가 main artifact와 byte 일치하고 기존 운영 runtime 설정/feature flags는 모두 유지했다. 실제 익명 로그인·새 SW shell5개/runtime 비캐시·4개 폭·콘솔 PASS. 업로드26개 파일에 환경정보/QA 파일이 없는 것을 사전 확인했다.
- 배포 origin의 실제 HTML로10/8퇴실→11/6배정→11/7청소 합성 회귀를 재실행해 관리자/메이드 계획일 표시·알림 이동·당일 시작·역사적 날짜 보존 PASS. 배포본 관리자6개/메이드4개 화면(데모 runtime),360/390/768/1440px 넘침·콘솔0건 PASS.
- 운영 DB 날짜는 이미11/7로 저장돼 있어 변경하지 않았다. 실제 업무 시작·메모/통보 쓰기0회이며 운영 날짜전환 worker·실기기는 미실행이다. 이 기록은 dev 문서만 갱신하고 운영 코드를 재배포하지 않는다.

## 2026-11-06 · 통보 후 수행 생성 전 작업 메모 저장 오류

- 재현: 관리자 청소 관리 → 내일 배정의 과거 업무일 객실 → 통보 완료·`attemptStatus=null` → 메모 입력 → 저장·통보. 이전 main에서는 관리자 `GET /v1/attempts/lifecycle-impact`가403 `ATTEMPT_ACCESS_REQUIRED`를 반환하여 메모 POST 전에 중단됐다. 사용자 화면과 같은 문구를 합성 API로 재현했고 수정 전 회귀 assertion은 실패했다.
- 운영 읽기 근거: lifecycle RPC는 수행 회차가 없으면 동일403을 반환한다. 현재 통보29건 중26건에 수행 회차가 없었다. 메모 변경 RPC는 별도로 관리자 권한·현재 배정·CAS·청소 시작 여부를 잠금 안에서 검사한다. Supabase 로그 도구가 Unknown tool이어서 설치 CLI의 읽기 전용 함수 정의/집계로 확인했으며 개별 메모·이름·인증정보는 수집하지 않았다.
- 수정: 현재 통보 배정에 서버가 명시적으로 `attemptStatus=null`을 반환한 경우 기존 변경 명령으로 저장한다. 수행이 존재하거나 값이 누락된 경우 기존 사전 조회·시작 후 인계 절차를 유지한다.403을 무시하거나 메모 변경 권한을 확대하지 않는다. 서비스워커 `2026-11-06-12`.
- `check-assignment-instruction-memo.mjs` PASS: 수행 없는 내일 배정 메모 저장·통보/메이드 읽기, 저장 직전 착수409·입력보존, 사전 조회403에서 POST0회, 관리자/메이드 조회 경로 구분. 기존 작성/삭제/생략·초안/통보·CAS·동일키재시도·500 UTF-16·안전표시·이력/Back·역할·착수잠금·비영속 검증도 PASS. 테스트 관리자와 담당자 ID를 분리하고 mock이 실제 API처럼 수행 없음403/null을 구분하도록 보완했다.
- `check-cleaning-assignment-continuity.mjs` PASS: 부분 실패/재시도/추가 통보·담당 변경·진행 중 차단·중복 객실 방어·내일 요금 회귀. workspace/OpenAPI/생성 client/contract diff 회귀 및 `git diff --check` PASS.
- 환경: `http://127.0.0.1:4189`, Playwright Chromium151, Browser plugin not available.360/390/768/1440px 넘침 없음, 페이지 제목/본문·입력 포커스·모달 Tab/Escape/Back·접근성 이름·앱 콘솔 warning/error·pageerror0건. 의도한 오류 응답의 네트워크 메시지는 제외한다.
- 같은 관리자·내일 배정·390px 전후 비교에서 기존 카드/담당 선택/메모 버튼 위치와 목적이 유지되고, 오류 대신 `저장됨 · 담당자에게 전달됨`으로 바뀌었다. 대표 PNG: `QA/screenshots/assignment-memo-no-attempt-before-390.png`, `assignment-memo-no-attempt-after-390.png`, `assignment-memo-no-attempt-after-1440.png`.
- 한계: 업무 변경은 전부 합성 API로 검증했다. 실제 운영 메모 쓰기·메이드 기기 수신·Safari/Android 실기기는 미실행. 운영 DB 변경·migration 실행0회. 배포 완료 증거는 후속 기록으로 구분한다.

### 통보 후 메모 저장 수정 운영 배포 완료

- 개발 PR331/운영 PR332를 각각 필수 API contract CI 통과·미해결 review thread 없음 확인 후 squash 병합했다. 운영 main `3ed95def1c1739f3852570b4bd2561cafa4cc03c`; main API contract run42206501184/Pages run42206501064도 PASS.
- Vercel `dpl_GJibq4BhF3jTz7ZJWP1FyjFZDJgi` READY, 배포 `https://room-management-system-prod-dozkxerw6.vercel.app`, 운영 alias `https://room-management-system-prod.vercel.app`. HTML SHA256 `e7f36e3a5fed28f6ad24d63b42ee3aad538d4bcfa507a198dce11e860cf55f46`, SW `2026-11-06-12`.
- 운영 index/sw/runtime/build-info4개가 main artifact와 byte 일치. 기존 runtime 설정/feature flag 모두 유지. 업로드26개 파일에 QA/환경정보가 없으며 env/로컬 Vercel metadata/QA PNG 경로404를 확인했다.
- 실제 익명 로그인 화면360/390/768/1440px·콘솔·새 SW shell5개/runtime 비캐시 PASS. 배포 HTML의 관리자6개·메이드4개 화면(데모 runtime), 배포 origin에서 메모 전체 합성 회귀도 PASS. 수행 없음 메모 저장/메이드 읽기·동시 착수 거절·권한403 차단을 배포본에서도 다시 확인했다.
- 실제 운영 업무 쓰기·테스트 통보0회이며 메이드 실기기 수신 UAT는 미실행이다. 이 기록은 문서만 dev에 반영하며 운영 코드/DB를 다시 배포하지 않는다.

## 2026-11-06 · 청소 배정 작업 메모 활성화

- 원인: 운영 DB/API 배포 후에도 runtime의 `assignmentInstructionMemo=false`가 유지되어 관리자 입력이 `메모 저장 준비 중 · API 미제공`으로 잠겼다. 빌드·로컬 서버·Pages·환경 예시 기본값을 true로 변경하고 명시 false 롤백을 보존했다. HTML의 카드·버튼·목적 화면·메모 저장 명령은 바꾸지 않았다. 서비스워커 `2026-11-06-11`.
- 실제 운영 읽기: health200, API62 ACTIVE, 메모 컬럼/마이그레이션 존재·전체152개, OpenAPI161경로/174연산의 전체 계약 일치(server URL 제외)를 확인했다. 메모 POST2개 경로의 운영 origin preflight204, 익명 배정조회401을 확인했다. Supabase 연결 도구가 Unknown tool을 반환하여 설치 CLI2.117.0의 읽기 전용 조회를 사용했다. DB/migration 변경0회.
- 실제 artifact 빌드에서 production/preview 기본ON, 명시false OFF와 다른 runtime 설정 보존을 확인했다. 실행 중이던 로컬 서버는 Python 소스 변경 전 값을 유지해 첫 기본값 검사가 실패했으며 새 프로세스에서 ON을 재확인했다. 기존 고정 계약과 생성 client는 이미 운영과 일치하므로 재생성하지 않았다.
- `check-assignment-instruction-memo.mjs` PASS. 생성 artifact의 실제 메모 플래그를 사용한 임시 검증 사본도 PASS: 객실별 작성/수정/명시삭제·미수정생략, 초안/통보, 본인 메이드 카드/상세·타인 메모 미표시·쓰기차단,400/409입력보존·최신값확인,응답유실 동일body/key,응답필드누락 성공거부,500 UTF-16·501거부,HTML안전표시·날짜초안폐기·착수잠금·이력/Back·스토리지비저장.
- `check-cleaning-assignment-continuity.mjs` PASS: 부분실패·같은키재시도·추가통보·인라인담당CAS·진행변경차단·중복객실방어·내일요금회귀. 업무 API는 합성 fixture로만 처리했다.
- Browser plugin not available → 기존 Playwright Chromium151.0.7922.34, 로컬4191. 관리자/메이드360/390/768/1440px, 페이지식별/본문, 가로넘침없음,44px·접근성이름,입력포커스·Tab/Escape·모달포커스·Back,앱console warning/error·pageerror0건 PASS. 의도한400/409/응답유실의 브라우저 네트워크 오류는 제외한다.
- 같은 역할·날짜·합성객실·390/1440px 비교: `QA/screenshots/assignment-memo-rollout-before-{390,1440}.png` → `assignment-memo-rollout-after-{390,1440}.png`. 입력 잠금과 상태문구 외 구조·담당선택·기존버튼 목적 유지. 메이드 표시: `assignment-memo-rollout-maid-390.png`. 데모 fixture이며 운영 원문은 포함하지 않았다.
- `node scripts/check-workspace.mjs`, `npm run contract:check`, `npm run contract:test-diff`, dev기준 `npm run contract:diff`, `git diff --check` PASS. 최종 UX 감사 원문 해시 유지.
- 한계: 실제 운영 계정의 업무 메모 저장/통보·실기기 수신·iOS/Android 설치앱 갱신은 미실행. 운영 업무를 테스트 문구로 변경하지 않았다. 운영 배포 신원과 공개 artifact 확인은 아래 배포 기록에 추가한다.

### 운영 배포 확인

- 개발 PR328·운영 PR329를 필수 API contract 검사 성공·미해결 review thread0 확인 후 squash 병합했다. 운영 main `de486567eb8cf95eea32a2eb8faab3d3109ba5e0`; main API contract run42180074753 및 Pages run42180074623 PASS.
- 기존 Vercel production `dpl_B9qRH4homFw8F58Ju6AQY3TW8Pa8` READY, `https://room-management-system-prod.vercel.app/` 연결 완료. deployment URL은 `https://room-management-system-prod-cnkuqrxqh.vercel.app`이다.
- 공개 `index.html/sw.js/build-info.json/runtime-config.json` 4개가 main artifact와 byte 일치한다. HTML SHA256 `ea290d2b5de5577f4f1993a84bb308c8a08971fdedf327c1d3947e5277a4fc22`, SW `2026-11-06-11`. 운영 runtime은 메모만 false→true이며 API·local 세션·다른 feature flag 모두 동일하다. 배포파일26개에 환경파일/CLI메타데이터/QA는 없고 해당 공개 경로404를 확인했다.
- 실제 익명 로그인, runtime 메모ON, 새 SW의5개 shell cache/runtime 비캐시,4개너비·콘솔0 PASS. 운영 호스팅의 runtime만 데모로 교체한 관리자6/메이드4개 메뉴·4개너비·콘솔0도 PASS. 이는 실제 운영 계정 저장·통보 UAT가 아니다.
- 이 배포 증거는 dev 문서에만 기록한다. 위 운영 main의 HTML·배포를 문서 기록 때문에 다시 변경하지 않는다. 기존 사용자 미추적 스크린샷은 보존했다.

## 2026-11-06 · 요금 균형 수정 운영 배포 확인

- 서버 개발 #601/운영 [#603](https://github.com/wrongstory/room-management-system-backend/pull/603), 화면 개발 #318/운영 [#319](https://github.com/makee-ham/room-management-system/pull/319)을 required checks 통과 후 보호 병합했다. 운영 서버 main `07aa21f6091d112922a8eeffec2a96b1a193868b`, 화면 main `1bb66fc1045712d3f8f52bd405b77819f4afaaab`이다.
- 사용자가 승인한 실제 격리 DB 검증은 [CI 42153728323](https://github.com/wrongstory/room-management-system-backend/actions/runs/42153728323) attempt 1회다. application·fresh·전체 SQL/upgrade·호환 경고·날짜 경계·경합·cleanup·증거 저장 PASS. proof `cc4a9aab11fecec989971fd46fbe208d006bf48b7f4af0fa3760ba7350e37063`. 앞선 #602는 잘못된 hotfix 이름으로 준비 단계에서 종료되어 모든 DB 단계가 skipped였고 실제 DB 실행은 0회였다.
- [main CI 42158155087](https://github.com/wrongstory/room-management-system-backend/actions/runs/42158155087)이 같은 입력과 원 실행 attempt 1을 재사용했다. main application/migration PASS, 추가 DB 재구축 0회. 운영 migration은 0건이며 history는 전후 150건/마지막 `20261104211056`으로 동일하다.
- 해당 main의 api만 배포하여 API 59 ACTIVE/release 1.0.3/태그 v1.0.3을 확인했다. health 200, OpenAPI 161경로 exact main 일치, 익명 배정/가격표 조회 401, 다운로드 릴리스 모듈의 동일 변환 후 소스 일치 PASS. 다른 4개 Function version/번들 해시는 유지된다.
- Vercel deployment `dpl_DoxXprmADVS5fmJKuP3NEGcjqfna`, SW `2026-11-06-8`. 운영 `index.html` SHA256 `e7f3db577e36cb4e7def9d951379eb2d443aa0e8f6e5547067991705a82aa1c0`; index/sw/build-info/runtime-config 4개가 exact main 산출물과 바이트 일치한다. 기존 운영 설정과 모든 feature flag를 유지했고 비공개 개발 파일·QA는 호스팅되지 않는다.
- Browser plugin unavailable → Playwright Chromium 151.0.7922.34. 운영 호스팅의 runtime만 데모로 가로채 관리자 6개·메이드 4개 메뉴를 검사했다. 360/390/768/1440px 가로 넘침·페이지 예외·console warning/error 0건. 별도 실제 익명 로그인과 새 서비스워커 등록/캐시에 요금 목표·균형 요약 함수 포함 PASS.
- 새 자동 배정의 요금 목표·연속 묶음·기존 담당/중복 보존·수동 합계·0원/누락·저장 재시도 검증과 대표 PNG는 아래 개발 QA 절을 따른다. 운영 배정 저장·통보, 실데이터 동시 명령과 실기기 기존 PWA 갱신은 수행하지 않았다. 기존 저장 담당은 자동 재배정하지 않는다.

## 2026-11-06 · 1객실 요금 이내 균형 목표

- 사용자 후속 결정: 최대 배정 수·기존 담당·재청소 귀속·중복 차단을 유지하면서 최고·최저 총요금 격차의 1객실 요금 목표 초과분을 먼저 줄인다. 목표 이내에서는 가까운 호수 → 같은 엘리베이터 → 가까운 층 → 요금 격차·편차다. 고정 층수 제한 없음.
- 배정 계산기에 연속 호수 묶음 시작안을 추가했다. 합성 8실에서 6실/2실로 갈라지던 배치를 4실/4실로 나누고 인접 묶음을 유지한다. 고정 담당은 바꾸지 않고 신규 객실로 초과분을 줄인다. 차단 고가 객실·중복 객실은 목표를 부풀리지 않는다.
- 기존 요약에 실제 격차·목표·충족/초과를 표시한다. 수동 담당 변경에 즉시 반영되며 0건 근무 가능 메이드의 0원 카드도 유지한다. API 금액 누락은 0원으로 대체하지 않고 확인 불가로 표시한다. 전역 최적해나 목표 달성 불가능을 주장하지 않는다.
- `scripts/check-assignment-floor.mjs`: 요금 목표, 연속 묶음, 목표 이내 위치 우선, 고정 보존·중복·근무 가능·데모 마감·API 금액 누락·3/4자리 호수 PASS. `scripts/check-cleaning-assignment-continuity.mjs`: 실제 표시 금액 16,000원/목표 16,000원, 수동 변경 후 48,000원/목표 초과와 0원 카드, 원복 재계산, 저장 전 서버 쓰기 0건, 부분 실패·동일 키 재시도·추가 통보·시작 작업 잠금·350호 중복 차단 PASS.
- Browser plugin unavailable → 기존 Playwright Chromium 151.0.7922.34. 로컬 4177, 업무 API는 합성 fixture로 가로챘다. 360/390/768/1440px 가로 넘침 없음, 툴팁 접근성 이름/연결·키보드 Enter/Escape·포커스 복귀·모달 Back·본문/오류 overlay·콘솔 warning/error 0건 PASS. 실제 운영 계정 업무 쓰기는 하지 않았다.
- 같은 관리자/내일 배정/데모 날짜의 툴팁 변경 전후: `QA/screenshots/assignment-fee-balance-rule-before-{390,1440}.png`, `assignment-fee-balance-rule-{390,1440}.png`. 요약 `assignment-fee-balance-{390,1440}.png`, 합성 운영 연결 목표 충족 `assignment-fee-balance-live-{390,1440}.png`. 기존 표·담당 선택·저장/통보·이력 버튼 목적은 유지한다.
- Node 22.23.2 서버 application 233파일/6,342테스트·typecheck·build, core 81테스트, Deno 2.1.4 core 7테스트, Edge 전체 bundle, DB를 실행하지 않는 manifest 검증 PASS. 새 migration 없음. Full DB NOT RUN: 이번 후속 수정의 격리 CI 1회는 별도 실행 승인 전이다.
- `node scripts/check-workspace.mjs`, `npm run contract:check`, `git diff --check` PASS. FINAL_UX_AUDIT 원문 해시 유지. 기존 정적 우선순위 기대값도 새 정책에 맞췄다.
- 한계: 제한된 휴리스틱과 기존 담당/개별 조건 때문에 목표를 초과할 수 있다. 데모 마감과 운영 계산 조건은 기존 구분을 유지한다. 실제 운영 저장/동시 명령·실기기·설치 PWA 갱신은 미검증이다. 서비스워커 `2026-11-06-8`은 배포 후보이며 운영 반영 결과는 별도 기록한다.

## 2026-11-06 · 객실 배정 수정 운영 확인

- 프런트 기능 PR #310과 운영 반영 PR #313을 보호 병합했다. 뒤이어 함께 배포된 최신 main `7dde9761f4d583a5786bf2470af9d7bbc06823f8`에도 이번 중복 차단·호수 우선 배정이 포함된다. 같은 날 다른 화면 수정도 보존하며 이전 산출물을 재배포하지 않았다.
- 운영 `index.html`, `sw.js`, `build-info.json`, `runtime-config.json`을 최신 main으로 생성한 산출물과 바이트 대조했다. HTML SHA256 `00821c56f93329f884f195ea8adebe15e47b9bda7f91bcc47d436b80273a97bf`, 서비스워커 `2026-11-06-6`. 기존 runtime 설정과 featureFlags는 유지됐다. 비공개 환경 파일·QA 원문·QA 스크린샷은 호스팅되지 않는다.
- 최신 main으로 배정 우선순위·중복·기존 담당 보존 회귀와 청소 배정 연결 회귀를 다시 실행해 PASS. 운영 호스팅 화면은 runtime 설정만 데모로 가로채 관리자 6개·메이드 4개 메뉴를 검사했다. 360/390/768/1440px 가로 넘침·페이지 예외·console warning/error 0건. 별도 실제 익명 로그인 화면과 새 서비스워커 등록·캐시의 배정 수정 포함 여부도 PASS다.
- 서버 [PR #594](https://github.com/wrongstory/room-management-system-backend/pull/594)의 승인된 격리 [CI 42139880583](https://github.com/wrongstory/room-management-system-backend/actions/runs/42139880583) 1회에서 application과 전체 DB 검사 PASS. fresh·누적 SQL·upgrade·정적 경고 호환·날짜 경계·경합·정리·증거 저장을 모두 통과했고 proof는 `1b0005e2484a0596d313d3a607ea2b861370e37cdd03ff3ee793e1dca6d59d51`이다.
- 서버 main `575bf32816fa62bb6addf77b49bd79bb4bfdbfb1`의 입력 지문이 같은 proof와 일치한다. [main CI 42144653222](https://github.com/wrongstory/room-management-system-backend/actions/runs/42144653222)의 migration gate는 원 실행 attempt 1을 재사용했으며 추가 DB 재구축은 0회다. 운영에 적용할 migration은 없다.
- main의 application/migration 필수 검사 통과 뒤 해당 코드의 `api`만 배포했다. API 58 ACTIVE, bundled release 1.0.1, health 200, 공개 OpenAPI 161경로의 exact main 명세 일치, 익명 배정/객실 유형 조회 401을 확인했다. 다운로드는 TypeScript를 JavaScript로 변환하므로 릴리스 모듈은 양쪽을 동일하게 변환한 코드로 대조하여 일치했다. 다른 4개 Function의 version/번들 해시는 그대로다. 운영 migration history는 전후 모두 150건/마지막 `20261104211056`이며 운영 migration 실행은 0건이다.
- 검증 도중 후속 알림 UI 배포가 있어 최종 운영 main `d6f6e376d9d4430125ee843246c51b8142c6d0af`에서도 같은 검증을 완료했다. HTML SHA256 `c6ebdc55909c3b6dd03a438fd9098612c1ece2932838084be34998947625a672`, SW `2026-11-06-7`. 정적 산출물 4개 바이트 일치, 배정 우선순위/350호 중복/청소 연결, 호스팅 관리자·메이드 전 메뉴 네 너비, 실제 익명 로그인·새 SW 캐시 포함 검사 모두 PASS. 기존 운영 설정과 함께 후속 화면 변경을 보존했다.
- 한계: 합성 화면 검증은 운영 계정의 배정 저장·통보나 실데이터 동시 저장 검증이 아니다. 실제 운영 업무 쓰기와 실기기 PWA 업데이트는 수행하지 않았다. 기존 담당·과거 청소 의무는 자동 삭제하거나 변경하지 않는다.

## 2026-11-06 · 중복 객실 차단·호수 우선 배정

- 운영 DB 읽기 조회에서 350호의 서로 다른 과거 퇴실 청소 target 2건이 모두 미배정으로 남은 것을 확인했다. 담당·수행 회차가 없는 상태였으며 운영 업무 쓰기는 하지 않았다. 실제 target ID는 증거 문서에 저장하지 않는다.
- 사용자 확정 순서: 전체 숫자 호수 거리 → 같은 엘리베이터 → 가까운 층 → 요금 균형. 고정 층수 제한 없음. 기존 담당 보존, 중복 청소 이력의 자동 삭제·취소 없음.
- `scripts/check-assignment-floor.mjs`: 네 단계의 각 우선순위, 117·118 / 349·350 / 755·756 묶음, 동일 객실 신규 중복·고정 객실 중복 차단, 근무 가능·데모 마감·3/4자리 호수 검증 PASS.
- `scripts/check-cleaning-assignment-continuity.mjs`: 일부 저장 실패·동일 키 재시도·최신 영향도·추가 배정·진행 중 변경 차단 회귀 PASS. 과거 서버가 350호 두 건을 제안하는 응답을 합성해 둘 다 미배정으로 남기는 것과 수동 두 번째 담당 선택 거부, 해당 구간 서버 쓰기 0건 PASS.
- Browser plugin not available → Playwright Chromium 151.0.7922.34. 로컬 4177 포트, 업무 API 요청은 합성 fixture. 360/390/768/1440px 가로 넘침 없음, 툴팁 접근성 연결·Enter/Escape·포커스 복귀·모달 Back·본문/페이지 식별·콘솔 warning/error 0건 PASS. 운영 고객/PIN/사진 원문은 사용하지 않았다.
- 같은 관리자·내일 배정·데모 날짜·390/1440px 변경 전후 툴팁 비교: `QA/screenshots/assignment-room-priority-before-{390,1440}.png`, `assignment-room-priority-{390,1440}.png`. 중복 합성 화면: `QA/screenshots/assignment-room-conflict-{390,1440}.png`. 기존 카드/표/담당 선택/저장 목적은 유지한다.
- `node scripts/check-workspace.mjs`, `npm run contract:check`, `git diff --check` PASS. FINAL_UX_AUDIT 원문 해시 유지. 서비스워커 `2026-11-06-3`.
- 한계: 운영 계정 저장·통보, 실기기, 설치 PWA 갱신, 여러 관리자 동시 명령의 새 DB 제약은 검증/구현하지 않았다. 서버는 Preview 순수 계산 변경으로 migration 없음. 운영 배포는 별도 릴리스 검증 후 기록한다.

## 2026-11-06 · 오늘 요약 공실 초록색

- 흐름: 관리자 오늘 객실 요약 → 초록색 공실 숫자·왼쪽 강조선 → Enter/클릭 → 같은 날짜의 공실 목록. 기존 공유 렌더러의 공실 tone만 `neutral`에서 `green`으로 바꿨다. 집계·점유 판정·청소/운영 상태·레이아웃·버튼 목적·API는 변경하지 않았다.
- 환경: Browser plugin not available → 기존 Playwright Chromium 151, 로컬 `http://127.0.0.1:4197`. 의존성을 추가하지 않았고 업무 API는 합성 fixture로 격리했다.
- 기존 `scripts/check-room-state-axes.mjs`의 임시 사본에 공실 실제 CSS 색·44px/접근성 이름·Enter 후 공실 목록/필터 포커스 확인을 추가해 실행했다. 360/390/768/1440px에서 페이지 식별·본문·오류 overlay 부재·가로 넘침 없음·키보드·모달/Escape·Back·예약/전체 상세 목적지 PASS. 독립 집계·조건 필터·미확인값·부분 조회 실패·날짜/세션 경합도 PASS. 앱 console warning/error·페이지 예외·예상 밖 요청 0건.
- 동일 합성 객실·날짜·역할의 변경 전/후 화면을 390/1440px로 비교했다. 대표 PNG: `QA/screenshots/vacant-green-before-390.png`, `vacant-green-after-390.png`, `vacant-green-before-1440.png`, `vacant-green-after-1440.png`. 숫자와 왼쪽 선 외 화면 구조는 같다.
- 데모에는 점유 미확정 객실이 있어 공실 요약이 기존처럼 `확인 필요`로 잠긴다. 처음 추가한 데모 클릭 검사는 이 잠금 때문에 timeout했으며, 잠금을 유지하는지 확인하도록 검증 시나리오를 바로잡았다. 운영 합성 응답의 확정 공실 3개는 기존 목록으로 이동한다.
- 기존 `scripts/check-deployed-visual.mjs` 임시 사본을 로컬에서 실행해 관리자 6개·메이드 4개 메뉴와 4개 너비, 데모 공실 초록색/미확인 잠금, 콘솔·페이지 예외 0건을 확인했다.
- 정적 검사의 기존 회색 공실 기대값을 요청한 초록색으로 갱신했다. `node scripts/check-workspace.mjs`(PWA 포함), `npm run contract:check`, `npm run contract:test-diff`, dev 기준 `npm run contract:diff`, `git diff --check` PASS. 새 테스트 파일이나 의존성은 추가하지 않았다.
- 한계: 실제 운영 계정의 업무 쓰기·실기기 Safari/Android·기존 설치 PWA 업데이트는 검사하지 않았다. 서비스워커 `2026-11-06-2`; 운영 배포 결과와 source SHA는 릴리스 PR에서 확인한다.


## 2026-11-02 · 공실 배지 제거

검증 흐름: 관리자 객실 현황 → 과거/오늘/미래 날짜 카드 → 현재 운영 상태 → 전체 상세. 배지에만 적용하며 공실 집계·필터·현재 상태 텍스트를 유지한다.

- Browser plugin not available → 기존 Playwright Chromium 151.0.7922.34, 로컬 `http://127.0.0.1:4193`, 합성 업무 API와 독립 데모. 기존 날짜별 진입·상태축·배포 화면 검사 스크립트의 임시 사본에서 공실 배지 부재와 상세 진입을 추가 확인했다. 의존성과 테스트 파일을 추가하지 않았다.
- 360/390/768/1440px에서 카드/운영 상태의 공실 배지 0개, 촛불 수량·입실 차단·청소/투숙 상태 유지, 실제 loader 날짜 전환·현재 상태 재조회·오류 재시도·메이드 차단 확인. 기존 공실 집계와 필터 결과, 점유/청소/입퇴실 독립 판정 회귀 통과.
- 관리자·메이드 주요 화면과 데모 350호 전체 상세/운영 상태를 확인했다. 페이지 식별·본문·오류 overlay 부재, 가로 넘침 없음, 44px·접근성 이름, Enter/Tab/Escape·모달 포커스·트리거 복귀·Back, 페이지 예외·console warning/error 0건을 확인했다. 운영 고객 데이터와 업무 쓰기는 사용하지 않았다.
- 같은 객실·날짜·역할·너비의 `QA/screenshots/vacant-badge-before-{390,1440}.png`와 `vacant-badge-after-{390,1440}.png`를 비교했다. 모달 증거는 `vacant-badge-modal-390.png`, `vacant-badge-modal-1440.png`다.
- workspace·contract·breaking diff·diff whitespace 검사 통과. API 계약과 최종 UX 감사 원문은 변경하지 않았다. 실기기/설치 PWA는 미검증이며 서비스워커 `2026-11-02-4`의 배포 신원·운영 로그인은 릴리스 PR에 기록한다.

## 2026-11-02 · 객실별 담당 작업 메모 (#292)

검증 흐름: 관리자 객실별 담당 → 객실별 메모 작성/저장/삭제 → 초안 저장·통보 → 메이드 본인 카드·업무 상세 → 배정 이력/충돌 확인. 기존 5열·담당 선택·취소·업무 펼침 목적을 유지한다. 사용자 추가 지적에 따라 모바일 왼쪽 제목을 각 오른쪽 내용의 첫 줄/첫 컨트롤에 맞추고, 담당 메모 높이와 무관하게 상단 정렬한다.

- Browser plugin not available → Playwright Chromium 151.0.7922.34, 로컬 `http://127.0.0.1:4187`. `scripts/check-assignment-instruction-memo.mjs`는 모든 업무 API 요청을 합성 데이터로 격리한다. 실제 운영 계정·예약·업무 쓰기는 하지 않았다.
- 전용 회귀: 기존 메모 읽기, 미수정 필드 생략/빈값 null, 여러 객실 초안 분리, 메모만 전체 저장·통보, 개별 저장, 미통보 초안 후 통보, 400 입력 유지, 409 최신 메모 비교/재적용, 응답 유실 동일 body/key 재확인, 응답 필드 누락 성공 거부·재조회, 500 UTF-16 허용/501 거부, HTML 주입 방지, 줄바꿈·원문 보존, 날짜 전환 초안 폐기, 시작한 작업 잠금, 메이드 본인 읽기/쓰기 차단을 확인했다. 독립 데모에서 실제 로그인·담당 선택·저장·수정·삭제·메이드 로그인 후 표시도 확인했다.
- 관리자·메이드 360/390/768/1440px 가로 넘침 없음, 메모 저장 44px 이상·접근성 이름, 모바일 제목/첫 내용의 정렬, 입력 중 포커스 유지, Tab/Escape·충돌 모달 포커스 가둠, 배정 이력·브라우저 Back, 메모의 URL/스토리지/history 비저장을 확인했다. 앱 console warning/error·페이지 예외 0건이다. 의도한 실패 HTTP/응답 유실의 브라우저 네트워크 오류는 제외했다.
- 같은 역할·날짜·합성 객실·390/1440px의 `QA/screenshots/assignment-memo-compare-{admin,maid}-{before,after}-*.png`를 나란히 비교했다. 담당 선택 아래 입력만 추가하고 기존 열·내비게이션·행 버튼 목적은 유지됐다. 대표 화면: `assignment-memo-admin-390.png`, `assignment-memo-admin-1440.png`, `assignment-memo-maid-390.png`, `assignment-memo-maid-1440.png`, 운영 미제공 상태 `assignment-memo-unavailable-390.png`.
- `scripts/check-cleaning-assignment-continuity.mjs`의 미배정/랜덤 제안·부분 실패·재시도·추가 통보·인라인 담당 변경 CAS·시작 작업 차단·4개 폭 회귀가 통과했다. 기존 전체 `check-cleaning-workflow.mjs`는 오늘 화면 투숙 중 집계의 fixture가 조회 중 상태로 남아 197행에서 timeout했다. 변경 전 HTML에서도 같은 실패가 재현됐으므로 전체 통과로 기록하지 않는다. 이 실패 이전의 청소 시작·사진·검수 흐름만 실행됐다.
- `node scripts/check-workspace.mjs`, `npm run contract:check`, `npm run contract:test-diff`, dev 기준 `npm run contract:diff`, `git diff --check` 통과. CI·배포 SHA와 에셋 일치는 PR 기록에 남긴다.
- 운영 공개 OpenAPI에는 `instructionMemo`가 없다. 백엔드 #539는 dev/source-only 검증이며 DB 적용·운영 배포 NOT RUN이다. 프런트는 `assignmentInstructionMemo=false`로 배포하며 입력을 `API 미제공` 사유로 비활성화한다. 실제 DB 저장/권한/RLS/경합·운영 알림·실기기/설치 PWA 업데이트는 미검증이다. 활성화 절차는 `DOCS/40_ASSIGNMENT_INSTRUCTION_MEMO_FRONTEND.md`. 서비스워커 `2026-11-02-3`.

## 2026-11-02 · 날짜별 목록의 운영 상태 버튼·촛불 수량 표시

검증 흐름: 관리자 객실 현황 → 이전/다음 날짜 → 현재 운영 상태 → 최신 객실·촛불·이슈 조회 → 닫기/뒤로가기. 추가 요청에 따라 촛불 배지는 아이콘·색을 유지하며 `촛불 N개`로 표시했다.

- 원본 dev의 과거 날짜에서 운영 상태 버튼이 disabled인 것을 같은 합성 객실·뷰포트로 재현했다. 날짜별 조회와 현재 객실 조회를 분리하여, 선택일 촛불 1개와 현재 2개가 다를 때 카드는 조회일의 `촛불 1개`, 모달은 최신 `촛불 2개`를 중복 없이 표시함을 확인했다. 날짜 변경은 실제 버튼과 기존 API loader를 사용했다.
- Browser plugin not available → Playwright Chromium 151.0.7922.34, 로컬 `http://127.0.0.1:4183`, America/New_York 시간대, 업무 API 전부 합성 응답. 임시 전용 스크립트로 과거/오늘/미래 × 360/390/768/1440px, 페이지 식별·본문·오류 overlay 부재, 가로 넘침·44px 버튼·접근성 이름, Enter/Tab/Escape·포커스 복귀·Back을 확인했다.
- 모달 진입마다 현재 객실 GET 확인, 조회만으로 쓰기 0건, 실패 시 편집 잠금과 재시도, 닫은 뒤 지연 응답 무시, 날짜별 목록에만 있는 객실의 상세 재조회와 회수 화면 진입, 메이드 직접 진입 차단을 확인했다. 페이지 예외·console warning/error·예상 밖 요청 0건.
- `check-live-connections.mjs`, `check-room-state-axes.mjs` 및 기존 촛불 이슈 임시 회귀를 실행했다. 종합 연결 검사는 상세 이슈 해결 뒤 포커스 대기에서 간헐 타임아웃이 있었으며 분리한 소스의 재실행은 통과했다. 전용 날짜별 키보드/포커스 검증은 모두 통과했다. 촛불 부분/전체 회수·현장 확인·409·다른 이슈 유지와 독립 상태 집계도 통과했다. 기존 증거를 덮어쓰지 않도록 종합 검사 PNG는 임시 경로로 저장했다.
- 대표 증거: `QA/screenshots/operations-date-before-390.png` → `operations-date-after-390.png`, 같은 이름의 1440px PNG, `operations-date-modal-390.png`, `operations-date-modal-1440.png`. 같은 역할·객실·날짜·너비에서 버튼 활성화와 현재 상태 안내를 직접 비교했다.
- `node scripts/check-workspace.mjs`, `npm run contract:check`, `npm run contract:test-diff`, dev 기준 `npm run contract:diff`, `git diff --check` 통과. API 계약·최종 UX 감사 원문은 변경하지 않았다. 실제 운영 업무 쓰기와 iOS/Android 실기기 설치 앱은 미검증이다. 서비스워커 `2026-11-02-2`; 병합한 코드의 운영 배포 신원과 로그인 화면은 배포 후 별도로 확인한다.


## 2026-10-31 · 레이트 → 얼리 배지 순서 (#287)

검증 흐름: 관리자 객실/메이드 내 업무 → 당일 퇴실 13시·입실 15시 카드 → `레이트 2시간` 다음 `얼리 1시간` 확인 → 기존 목적 화면 및 업무 펼침/접힘. 공통 렌더러의 배지 순서만 변경했다.

- Browser plugin not available → Playwright Chromium, 로컬 `http://127.0.0.1:4179`, 합성 업무 API, America/New_York 시간대. 기존 `scripts/check-room-time-badges.mjs`를 임시 사본에서 순서도 확인하며 실행했다. 새 테스트 파일·의존성은 추가하지 않았다.
- 관리자·메이드 360/390/768/1440px의 DOM 표시 순서, 페이지 식별·본문·오류 overlay 부재, 44px 토글·접근성 이름·가로 넘침 없음, 예약 현황/전체 상세·Enter/Tab/Escape·모달 포커스·트리거 복귀·Back 통과. 앱 console warning/error·페이지 예외·예상 외 API 요청 0건.
- 기존 퇴실/입실 경계·필터, KST 변환·30분, 기본 시각·누락/잘못된 값, 청소일·이월·앞뒤 손님 날짜·한 종류만 표시하는 회귀 통과. 판정이나 권한은 변경하지 않았다.
- 같은 fixture/역할/390·1440px의 기존 `room-time-badges-admin-after-*.png`, `maid-cleaning-day-after-*.png`와 새 `late-before-early-admin-*.png`, `late-before-early-maid-*.png`를 비교했다. 배지 순서만 달라지고 카드 구성·버튼은 유지됐다. 대표 증거는 `QA/screenshots/late-before-early-maid-390.png`, `late-before-early-admin-1440.png`.
- `node scripts/check-workspace.mjs`, `npm run contract:check`, dev 기준 `npm run contract:diff`, `git diff --check` 통과. API·DB·최종 UX 감사 원문은 변경하지 않았다. 실제 운영 업무 쓰기·실기기/설치 PWA는 미실행이다. 서비스워커 `2026-10-31-9`; 배포 검증은 릴리스 PR에 기록한다.

## 2026-10-31 · 청소 당일의 앞뒤 투숙객 시간 배지 (#284)

검증 흐름: 메이드 내 업무 → 10/31 청소 카드 → 당일 이전 고객 13시 퇴실/다음 고객 15시 입실은 두 배지 표시 → 전날 퇴실/다음 날 입실은 배지 없음 → 펼침/접힘. 관리자 배정 카드의 공통 판정도 같은 기준을 사용한다.

- Browser plugin not available → 기존 Playwright Chromium 151.0.7922.34, 로컬 `http://127.0.0.1:4179`, 합성 API, 브라우저 America/New_York. 운영 고객 데이터나 계정을 사용하지 않았다.
- `scripts/check-room-time-badges.mjs` 통과: 관리자·메이드 360/390/768/1440px에서 페이지 식별/본문·오류 overlay 부재·배지/가로 넘침·44px 토글·접근성 이름, 예약 현황/상세 목적 화면·Enter/Tab/Escape·모달 포커스·트리거 복귀·Back. 앱 console warning/error·페이지 예외·예상 외 API 요청 0건.
- 배정의 `effectiveServiceDate` 우선/`serviceDate` 대체, 이월, 기준일 없음, 당일 두 배지/얼리만/레이트만/둘 다 다른 날, UTC와 KST 날짜가 다른 경계를 확인했다. 기존 레이트 퇴실·다음 입실 경계, 30분 단위, 필터 일치, 누락/잘못된 값·객실 이동 플래그 회귀도 통과했다.
- 같은 역할·합성 객실·일정·뷰포트로 전후를 비교했다. 211호의 당일 두 배지는 유지되고, 350호의 전날 퇴실/다음 날 입실 배지는 제거됐다. 대표 PNG: `QA/screenshots/maid-cleaning-day-before-390.png` → `maid-cleaning-day-after-390.png`, 같은 이름의 1440px PNG. 기존 카드·버튼 목적지는 유지했다.
- `node scripts/check-workspace.mjs`, `npm run contract:check`, `npm run contract:test-diff`, dev 기준 `npm run contract:diff`, `git diff --check` 통과. 최종 UX 감사 원문과 API 계약은 수정하지 않았다.
- 실제 운영 로그인/업무 쓰기, 실기기 iOS/Android·설치 PWA 업데이트는 미실행이다. #279의 종합 회귀 및 오래된 fixture 한계는 아래 기록을 따른다. 서비스워커 `2026-10-31-8`; 배포 신원·호스팅 검증은 릴리스 PR에 기록한다.

## 2026-10-31 · 관리자·메이드 얼리·레이트 배지 (#279)

검증 흐름: 관리자 객실 현황 → 현재 퇴실 13시·다음 입실 15시 객실 → `1인 추가` 옆 `얼리 1시간`·`레이트 2시간` → 얼리/레이트 필터 → 예약 현황·전체 상세·목록 복귀. 메이드는 내 업무 → 접힌 배정 카드의 두 배지 → 키보드 펼침/접힘을 확인했다.

- Browser plugin not available → 기존 Playwright Chromium, 로컬 `http://127.0.0.1:4179`, 업무 API는 합성 fixture로 격리. 브라우저 시간대 America/New_York에서도 KST로 계산한다. 실제 예약·배정·PIN·사진 쓰기는 없다.
- `scripts/check-room-time-badges.mjs`: 관리자·메이드 각각 360/390/768/1440px, 페이지 식별/본문/오류 overlay 부재, 배지 잘림·가로 넘침 없음, 44px 토글·접근성 이름, 예약 현황/상세 목적 화면, Enter/Tab/Escape·모달 포커스·트리거 복귀·Back 통과. 앱 console warning/error·페이지 예외·예상 외 요청 0건.
- 레이트 13시 직전/정각 및 다음 입실 15시 경계, 다음 예약 없음, 얼리/레이트 필터와 카드 일치, UTC/KST 변환, 30분·1시간 30분, 기본 시각, null/잘못된 시각, 다음 예약 시간 누락 시 이전 고객 값 대입 금지, 배정 snapshot의 false/null/객실 이동 근거를 확인했다. 통보 snapshot을 고객 예약 상세 접근으로 대체하지 않는다.
- 같은 역할·합성 객실·일정·뷰포트의 전후 화면을 직접 비교했다. `QA/screenshots/room-time-badges-admin-before-390.png` → `room-time-badges-admin-after-390.png`, `room-time-badges-maid-before-390.png` → `room-time-badges-maid-after-390.png` 및 각각의 1440px PNG. 기존 카드 구성·목적 버튼을 유지하고 배지 행만 추가했다.
- `check-room-state-axes.mjs`, `check-room-reservation-badges.mjs`, `check-checkout-due.mjs`, `check-cleaning-context.mjs` 통과. 독립 상태/집계·필터, 인원·연박/CSV/XLSX, 취소·수동 퇴실·종료일 미정, 실제 AssignmentCard 조회·네 청소 종류·스냅샷 우선·업무 펼침/접힘을 회귀 확인했다. 퇴실 회귀의 검색 뒤 키보드 테스트는 앱의 예약된 포커스 복구가 끝난 후 실행하도록 두 프레임을 기다리게 했다.
- 기존 `check-cleaning-workflow.mjs`는 홈 fixture가 날짜별 roomProjection을 설정하지 않아 조회 중인 점유 바로가기에서 중단했고, `check-backend-v090.mjs`는 이전 작업에서 제거한 필터 값을 선택하는 지점에서 중단했다. 두 오래된 종합 시나리오 전체 통과로 기록하지 않는다. 해당 구간의 현재 정책과 메이드 UI는 위 전용 회귀로 확인했다.
- `check-responsive-ui.mjs` 통과: 관리자·메이드 41개 화면/모달 × 360/390/768/1024/1280/1440px, 주요 목적 화면·44px·라벨/가로 넘침·키보드/포커스/Back·콘솔 이상 없음. Chromium 151.0.7922.34.
- `node scripts/check-workspace.mjs`, `npm run contract:check`, `npm run contract:test-diff`, dev 기준 `npm run contract:diff`, `git diff --check` 통과. 최종 UX 감사 원문과 API 계약은 변경하지 않았다.
- 작업 중 병합된 #282의 투숙 객실 PIN 경고 정책을 보존해 합쳤다. 합친 소스에서 시간 배지 전용 검사와 최신 `check-room-state-axes.mjs`의 PIN 미설정/불일치·실제 차단·퇴실 예정 회귀 및 정적 검사를 다시 통과했다.
- 실제 운영 계정 로그인/업무 쓰기, 실기기 iOS/Android·설치 PWA 업데이트는 미실행이다. 서비스워커 `2026-10-31-7`; 배포 신원·호스팅 확인은 릴리스 PR에 기록한다.

## 2026-10-31 · 객실 현황 내보내기 복구 (#269)

검증 흐름: 관리자 객실 현황 → 날짜/검색/유형/상태 선택 → 내보내기 → 최신 선택일 조회 → CSV/XLSX 다운로드. #259는 기존 내보내기 변경의 병합 PR이며 이번 오류는 #269에 해당한다. 원본 dev에서 31초 경과 후 CSV가 파일 없이 거절되고 객실 GET이 0회인 것을 재현했다.

- `scripts/check-room-export.mjs`: 31초 경과, 오늘·과거·미래 serviceDate, rooms/projection 최신성 불일치 양방향, 실제 재조회 응답의 값·행수·파일 날짜, 검색/유형/주 상태/상세조건 및 필터 선택·해제 통과. 실제 CSV/XLSX를 Python CSV/ZIP/XML 파서로 읽어 내용 일치·선행 0·문자열 셀·수식 없음·고정 머리글·자동 필터·PIN/고객정보 제외를 확인했다. CSV의 수식 방어 접두사는 XLSX의 안전한 inline string 표현과 별도로 확인했다.
- 팝업 상태 새로고침이 선택일 GET과 화면 갱신을 수행하고 필터 범위를 유지한다. 503/403/잘못된 날짜 응답은 성공이나 0건으로 처리하지 않는다. 정상 0건/필터 0건·선택 해제·실패 후 재시도 통과. PIN 상태 실패·운영자 확인·지연과 무관하게 일반 다운로드를 완료했다.
- CSV/XLSX 연속 호출은 GET/다운로드 1회다. 요청 중 모달 닫기/Back/다시 열기, 날짜·필터 변경과 원래 필터 복귀, 로그아웃, 메이드/개발자 역할 변경 후 다운로드 0회를 확인했다. 메이드 직접 호출도 요청하지 않는다.
- 360/390/768/1440px에서 페이지 제목·본문·오류 overlay 부재·가로 넘침 없음·44px 버튼·접근성 이름·Enter/Tab/Escape·포커스 복귀·Back·객실 예약 현황/전체 상세 목적지 통과. 앱 console warning/error·페이지 예외·예상 외 요청 0건(주입한 503/403 resource 오류는 별도 예상 오류).
- `check-room-reservation-badges.mjs`의 인원/연박 카드·KST 경계·필터·실제 CSV/XLSX 회귀 통과. 재조회에 맞게 테스트의 선택일 GET fixture를 추가했다. `check-responsive-ui.mjs`의 관리자/메이드 41화면·모달 × 6폭(360/390/768/1024/1280/1440px)과 키보드·포커스·Back·콘솔 검사 통과. `check-backend-handoff-oct13.mjs`의 PIN 엑셀 실제 파싱·선행0·권한·중복/실패·모달 종료·Drive 분리 및 기존 날짜/배정 회귀 통과. PIN 검사의 첫 실행은 호스트 Python에 openpyxl이 없어 시작하지 못했으며 번들 Python으로 재실행했다.
- 공유 projection 로더를 사용하는 `check-reservation-card-refresh.mjs`와 `check-checkout-due.mjs`도 통과했다. `node scripts/check-workspace.mjs`, `contract:check`, `contract:test-diff`, dev 기준 `contract:diff`, `git diff --check` 통과.
- Browser plugin not available → 기존 Playwright Chromium 151.0.7922.34, `http://127.0.0.1:4177`, 합성 업무 API, 브라우저 America/New_York/Los_Angeles 시간대. 실제 운영값·인증정보를 fixture로 사용하지 않았다. 같은 역할/날짜/fixture/390·1440px의 before/after PNG를 직접 비교했다. 기존 버튼 순서·목적을 유지하고 조회 상태 한 줄을 추가했다.
- 대표 PNG: `QA/screenshots/room-export-before-390.png`, `room-export-after-390.png`, 같은 이름의 1440px PNG, `room-export-error-390.png`.
- 로컬 구현·브라우저 검증과 운영 배포/UAT는 구분한다. 배포 신원·runtime 보존·공개 파일 및 실제 관리자 다운로드 UAT는 릴리스 PR에 기록한다. 실기기 Safari/iOS/Android·설치 PWA 업데이트와 Excel/Numbers 앱 렌더는 미검증이다. 백엔드/API·DB migration 변경은 없다. 서비스워커 `2026-10-31-3`.

## 2026-10-31 · 퇴실점검 대상 필터 제거

사용자 결정에 따라 운영·데모의 객실 상태 필터에서 `퇴실점검 대상`을 제거했다. 사용되지 않는 필터 바로가기와 판정 분기도 정리했다. 이전 URL 및 운영·데모 뒤로가기 기록의 필터 값은 `상태 전체`로 복원한다. 퇴실 예정 집계·필터, 기존 객실 상세의 점검 상태·완료 기록은 유지한다.

- Browser plugin not available → Playwright Chromium 151.0.7922.34, `http://127.0.0.1:4179`, 합성 업무 API만 사용했다.
- 기존 `scripts/check-checkout-due.mjs`의 임시 사본에 항목 부재·기존 URL/뒤로가기 복원 확인을 추가해 실행했다. 360/390/768/1440px의 퇴실 예정 집계·필터·검색·객실 유형·CSV, 예약 현황/전체 상세 목적지, Enter/Tab/Escape·포커스 복귀·모달·Back, 44px·접근성 이름, 가로 넘침 없음이 통과했다. console warning/error·페이지 예외·예상 외 API 요청 0건이다.
- 운영/데모 선택지에서 제거됐고, 기존 live history·demo history·URL 모두 `상태 전체`로 복원되는 것을 확인했다. 같은 관리자·합성 객실·날짜·390/1440px에서 변경 전후를 비교했으며 필터 바깥 화면은 동일하다.
- 대표 증거: `QA/screenshots/room-filter-without-inspection-390.png`, `QA/screenshots/room-filter-without-inspection-1440.png`. 네이티브 select의 항목 부재는 DOM으로 확인했다.
- `node scripts/check-workspace.mjs`, `npm run contract:check`, dev 기준 `npm run contract:diff`, `git diff --check` 통과. 실제 운영 계정 로그인/업무 데이터 변경·실기기 및 설치 PWA 업데이트는 미실행이다. 서비스워커 `2026-10-31-2`.

## 2026-10-30 · 퇴실 예정 집계·필터

검증 흐름: 관리자 오늘 객실 요약 → `퇴실 예정 N개` → 같은 날짜의 객실 필터 → 검색·유형 조건 → 예약 현황/전체 상세 → 뒤로가기. 객실 현황 상단에도 같은 전체 집계 바로가기를 두고 기존 체크아웃 일정 줄에 작은 표시를 추가했다. 기존 4개 요약 카드·주 상태·색·객실 버튼 목적지는 유지한다. 명칭은 이미 퇴실한 객실과 구분하는 `퇴실 예정`으로 통일했다.

- `scripts/check-checkout-due.mjs` 통과. Playwright Chromium 151.0.7922.34, `http://127.0.0.1:4177`, Browser plugin not available. 합성 API로 모든 업무 요청을 격리하고 브라우저 시간대 America/New_York에서도 한국 날짜를 확인했다.
- 360/390/768/1440px의 집계·필터·검색 결과 일치, 전체 집계 클릭 시 검색 해제, 배정 불가와 퇴실 예정 동시 표시, 4개 홈 카드 보존, 페이지 식별·본문·오류 overlay 부재·가로 넘침/표시 잘림 없음·44px·접근성 이름을 확인했다. Enter/Tab/Escape·모달 포커스·트리거 복귀·브라우저 Back·기존 예약 현황/전체 상세와 목록 복귀를 확인했다. 앱 console warning/error·페이지 예외·예상 외 API 요청은 0건이다.
- 11시 퇴실 직전/정각, 13시 레이트, UTC/KST 자정, 미래 시작 시점·과거 종료 시점, 종료일 미정·취소·수동 퇴실·다음 예약 교체를 확인했다. 운영은 서버 projection의 현재 예약과 evaluatedAt으로 집계하고, 미제공/로딩은 0개와 구분한다. 데모 일반/장기·취소·완료 예약에도 같은 기준을 확인했다.
- `scripts/check-reservation-card-refresh.mjs`의 등록·수정·취소 후 카드/상세 갱신, 4개 폭·지연/실패·날짜/세션 응답 경합 회귀 통과. `scripts/check-responsive-ui.mjs`는 첫 실행에서 관리자 로그아웃 뒤 메이드 로그인 대기 timeout이 발생했다. 동일 스크립트에 실패 진단 출력만 추가한 임시 사본으로 재실행해 관리자/메이드 41개 화면·모달 × 6개 폭(360/390/768/1024/1280/1440px), 키보드·포커스·Back·콘솔 검사를 모두 통과했다. 이 재실행을 위해 앱 로그인 코드를 변경하지 않았다.
- 같은 관리자·합성 예약·날짜·뷰포트의 before/after PNG를 직접 비교했다. 대표 증거: `QA/screenshots/checkout-due-before-390.png` → `checkout-due-after-390.png`, 같은 이름의 1440px PNG, `checkout-due-card-390.png`, `checkout-due-home-390.png`, `checkout-due-filtered-1440.png`.
- 검색·유형 조건의 교집합과 바로가기의 전체 집계 복귀, 필터 적용 CSV의 두 객실만 내보내기를 확인했다. `node scripts/check-workspace.mjs`, `npm run contract:check`, `npm run contract:test-diff`, dev 기준 `npm run contract:diff`, `git diff --check` 통과. 최종 UX 감사 원문은 그대로 유지했다.
- 실제 운영 예약/퇴실 쓰기·실기기 iOS/Android·설치 PWA 업데이트는 미실행이다. 과거 날짜는 하루 전체 퇴실 실적이 아닌 기존 일마감 projection의 남은 예정 수다. 서비스워커 `2026-10-30-10`; 운영 배포·소스 신원 확인은 릴리스 PR에 기록한다.

## 2026-10-30 · 입실 예정 연박 배지

검증 흐름: 관리자 객실 현황 → 332호 검색 → 체크인 당일 오전의 `입실 예정` 카드 → `1인 추가` 옆 `4박 1일차` → CSV·엑셀 내보내기. 체크인 예정 시각부터만 표시하던 조건을 한국시간 체크인 날짜 00시부터로 바꿨다. 데모도 같은 날의 입실 예정 예약을 포함한다. 주 상태·점유·버튼 목적·레이아웃은 유지한다.

- `scripts/check-room-reservation-badges.mjs` 통과. Browser plugin not available → Playwright Chromium 151.0.7922.34, 로컬 `http://127.0.0.1:4177`, 업무 API는 합성 fixture로 격리. 브라우저 시간대가 America/New_York여도 KST 기준으로 계산한다.
- 360/390/768/1440px에서 인원/연박 배지의 같은 행·좌우 순서, 잘림·가로 넘침 없음, 주요 버튼 44px·접근성 이름, 페이지 제목·본문·오류 overlay 부재를 확인했다. 내보내기 Enter/Tab/Escape·모달 포커스·트리거 복귀·브라우저 뒤로가기를 확인했고 console warning/error·페이지 예외·예상 외 요청은 0건이다.
- 10/30 16시~11/3 11시 예약은 당일 00시·오전에 `4박 1일차`, 다음 날은 `4박 2일차`다. 체크인 날짜 전/실제 체크아웃 경계/잘못된 시각/종료일 미정/1박은 연박 배지를 숨긴다. 기존 2박 1·2일차, 마지막 숙박 일차 유지, 기준인원·미제공값도 확인했다.
- 실제 다운로드한 CSV와 XLSX의 모든 셀이 일치하며 332호의 `1인 추가`·총 4박·1일차·`4박 1일차`를 확인했다. 기존 열 너비·강조색·고정 머리글·필터 및 PIN/고객명 제외를 유지했다.
- `scripts/check-reservation-card-refresh.mjs`도 4개 폭에서 통과했다. 등록·수정·취소 후 카드/상세 갱신, 검색·주요 버튼 목적지·모달/키보드/뒤로가기, 실패 재시도·날짜/세션 변경 중 오래된 응답 차단을 확인했다. `node scripts/check-workspace.mjs`, `npm run contract:check`, `npm run contract:test-diff`, dev 기준 `npm run contract:diff` 통과.
- 같은 관리자·합성 예약·검색·뷰포트의 전후 PNG를 직접 비교했다: `QA/screenshots/room-reservation-arrival-before-390.png` → `room-reservation-arrival-after-390.png`, `room-reservation-arrival-before-1440.png` → `room-reservation-arrival-after-1440.png`.
- 한계: 실제 운영 예약 쓰기·실기기 iOS/Android·기존 PWA 업데이트는 미실행이다. 서비스워커 `2026-10-30-9`; 운영 배포 결과는 릴리스 PR에 기록한다.

## 2026-10-30 · 예약 저장 뒤 객실 카드 자동 갱신

검증 흐름: 관리자 객실 카드 → 예약 현황 → 새 예약 등록 → 수동 새로고침 없이 상태·일정 갱신 → 전체 상세에서 인원 수정 → 목록 복귀 → 예약 취소 후 카드 복원.

- 원인: 예약 성공 뒤 `/v1/rooms`만 갱신하고 카드가 우선 사용하는 `/v1/rooms?serviceDate=` projection과 열려 있는 상세는 이전 값을 유지했다. 선택 날짜 projection을 즉시 재조회하고 현재 객실 상세도 갱신한다. 각 조회가 완료되는 대로 표시하므로 느린 예약 달력 응답이 카드 갱신을 지연시키지 않는다.
- Playwright Chromium 151.0.7922.34, `http://127.0.0.1:4177`, 360/390/768/1440px. Browser plugin not available. 모든 업무 API는 데모 fixture로 가로챘다.
- `scripts/check-reservation-card-refresh.mjs` 통과: 등록 후 `입실 예정`·체크인/체크아웃, 수정 후 상세·목록 `1인 추가`, 취소 후 `배정 가능`·배지 제거. 1.8초 달력 지연 중에도 카드 갱신을 확인했다. 검색 유지·주요 버튼 목적지·44px 컨트롤·접근성 이름·Enter/Tab/Escape·모달 내부 포커스·상세 뒤로가기·가로 넘침 없음·페이지 식별/본문/오류 overlay 없음·예상하지 않은 console warning/error와 page error 0건을 확인했다.
- projection 503은 오류·다시 조회로 표시한다. 실패를 유도한 HTTP resource 오류만 예상된 콘솔 메시지로 구분했다. 조회 중 날짜 변경과 로그인 세션 종료 뒤 늦은 응답이 새 상태를 덮지 않는지 확인했다.
- 기존 `scripts/check-reservation-bookability.mjs` 통과: 중복/409 입력 보존, 종료 예약 읽기 전용, 장기 투숙, 예약 전·투숙 중 객실 이동, CAS·멱등 키·개인정보 비영속화. `node scripts/check-workspace.mjs`, `npm run contract:check`, `npm run contract:test-diff`, dev 기준 `npm run contract:diff` 통과.

- 운영 릴리스는 `main` 기준으로 예약 카드 수정만 적용했다. 해당 소스에서 같은 브라우저 회귀 4개 폭, 정적 검증, 계약 검증·diff 테스트, `main` 기준 breaking diff를 다시 통과했다. 배포 준비 중 별도 병합·배포된 층수 배정 릴리스도 최신 `main`에서 보존했다.

- 같은 관리자·예약 등록 완료·검색·뷰포트의 수정 전후 PNG: `QA/screenshots/reservation-refresh-before-390.png`, `QA/screenshots/reservation-refresh-after-390.png`, `QA/screenshots/reservation-refresh-before-1440.png`, `QA/screenshots/reservation-refresh-after-1440.png`. 카드 구성·버튼 위치는 유지하고 상태·일정만 최신 서버 값으로 바뀐다.
- 한계: 실제 운영 계정으로 예약 쓰기, 다중 기기 실시간 동기화, iOS/Android 실기기·기존 PWA 업데이트는 실행하지 않았다. 서비스워커 `2026-10-30-8`; 운영 배포 여부는 PR/릴리스 결과로 구분한다.

## 2026-10-30 · 근거리 배정에 층수 반영

사용자 결정에 따라 요금 점수 동률 시 엘리베이터 구역 → 같은 층/가까운 층 → 호수 거리 순으로 비교하도록 데모 계산과 설명을 갱신했다. 운영 계산은 백엔드 PR #530의 공유 Preview core 변경이 담당하며 화면에서 서버 결과를 덮어쓰지 않는다. 이번 변경에 DB migration은 없다. 서버 운영 승격 전에는 설명만 운영에 먼저 배포하지 않는다.

- `check-assignment-floor.mjs`: 같은 층 120→199가 인접 층 201→199보다 우선, 요금·엘리베이터 우선순위 보존, 근무 후보·데모 마감 제약, 999/1001 경계·층 미포함 번호, 같은 비교 대상의 층/호수 점수 결합을 확인했다.
- 관리자 내일 배정 → 배정 기준 설명 → 랜덤 초안 생성 → 되돌리기 → 청소 추가 모달/뒤로가기 흐름 통과. 기존 담당/순서 보존과 초안 복원, 360/390/768/1440px의 화면 식별·내용·오류 overlay·가로 넘침·툴팁 잘림·접근성 이름/설명·Enter/Escape·포커스 복귀·console warning/error 없음 확인. 768px에서 툴팁이 우측으로 넘치는 문제를 발견해 끝 정렬로 수정한 뒤 같은 검사를 통과했다.
- `check-cleaning-assignment-continuity.mjs`: 부분 초안 실패/동일 키 재시도/통보/추가 배정/제안 0건 사유/인라인 담당/미시작 CAS/진행 중 변경 차단과 4개 폭 회귀 통과. 모든 API 쓰기는 fixture로 가로챘다.
- Browser plugin not available. 기존 Playwright Chromium 151.0.7922.34, `http://127.0.0.1:4177` 사용. 대표 PNG 육안 확인 완료. 실제 운영 배정 실행·통보와 실기기 Safari/Android는 미검증이다.
- 백엔드 로컬 검증: Node 22 전체 5,391테스트, Preview 72테스트, Deno 공유 core 7테스트 통과. Full DB NOT RUN이며 최종 릴리스 DB 실행은 백엔드 AGENTS/FINAL_DB_VALIDATION의 별도 승인 대상이다.

대표 PNG: `QA/screenshots/assignment-floor-390.png`, `QA/screenshots/assignment-floor-1440.png`. 서비스워커 `2026-10-30-7`. 운영 반영 여부는 릴리스 PR의 실제 검증 결과로 구분한다.

## 2026-10-30 · 객실 추가 인원·연박 강조 및 CSV·엑셀 일치

사용자 예시인 기준 4명 패밀리의 6명 예약을 `2인 추가`로 강조한다. 운영 카드가 표시하는 예약과 서버 `displayBaseOccupancy`를 사용하며, 같은 요약값으로 CSV·엑셀을 생성한다. 데모의 기존 총 인원 배지도 초과 인원으로 바꿨다. 2박 이상 실제 투숙 기간에 `2박 1일차`/`2박 2일차` 형식의 별도 배지를 표시하며 1박에는 연박 배지가 없다. 한국 시간·조회 날짜를 기준으로 하며 체크아웃 직전까지 마지막 숙박 일차를 유지한다. 기간/기준 인원이 없으면 수치를 추정하지 않는다. 사용자 결정으로 DOCS/17의 이전 총 인원/연박 문구 정책을 갱신했으며 FINAL_UX_AUDIT는 수정하지 않았다.

CSV·엑셀에 기준 인원·예약 인원·추가 인원·추가 문구·총 숙박(박)·숙박 일차·연박 문구를 추가했다. 운영 내보내기에는 해당 예약의 체크인/체크아웃도 포함한다. 엑셀은 숫자 셀, 읽을 수 있는 열 너비, 첫 행/두 열 고정, 자동 필터와 추가 인원/연박 강조색을 제공한다. PIN·고객명은 내보내지 않는다.

- `check-room-reservation-badges.mjs`: 실제 내보내기 버튼의 CSV/XLSX 파일을 내려받아 모든 셀의 내용 일치, 4명 기준 6명→2명 초과, 1박 숨김, 2박 1/2일차, 서버 기준 우선, 누락값, KST·월 경계·체크인 전·퇴실 시점, 검색/인원 추가 필터 결과 일치를 검증했다. XLSX ZIP 내부 XML·셀 유형·스타일·열 너비·고정 머리글·필터·수식 없음 검사 통과.
- 360/390/768/1440px 가로 넘침/배지 잘림 없음, 화면 식별·비어 있지 않은 내용·오류 overlay·console warning/error·페이지 예외 검사 통과. 내보내기 모달 ESC/포커스 복귀 확인. 변경 전후 동일 역할/fixture/뷰포트 비교와 대표 PNG 육안 확인을 완료했다.
- `check-responsive-ui.mjs`: 41개 화면/모달 × 6개 폭 회귀 통과. `check-reservation-bookability.mjs`: 11그룹 통과. `contract:check`, dev 대비 OpenAPI breaking diff 통과.
- `check-backend-v090.mjs`: 날짜 projection·상세 조건/과거 변경 잠금·응답 역전, 배정 UI, 송금, 메이드 제출 관련 앞 4그룹 통과. 이후 `폭탄방 · QA 제출 전 폭탄방` 문구를 기다리는 단계(107행)에서 timeout. 변경 전 dev 소스로 재실행해 같은 실패를 확인했으며 이 전체 스크립트를 통과로 기록하지 않는다.
- Browser plugin not available. 기존 Playwright Chromium 151.0.7922.34, `http://127.0.0.1:4177`, 브라우저 시간대 America/New_York에서도 KST 계산 확인. API는 격리 fixture이며 실제 운영 쓰기 없음. 실제 Excel/Numbers 앱 렌더, 실기기 Safari/Android는 미검증이다.

대표 PNG: `QA/screenshots/room-reservation-cards-390.png`, `QA/screenshots/room-reservation-cards-1440.png`, `QA/screenshots/room-reservation-filtered-390.png`. 서비스워커 `2026-10-30-6`. 배포 파일·runtime 보존·sourceCommit 검증 근거는 릴리스 PR에 남긴다.

## 2026-10-30 · 메이드 청소 유형·베딩 수와 유형별 객실 선택

운영 메이드 `내 업무`는 배정 응답의 청소 종류를 받지만 카드에 표시하지 않았다. 접힌 카드와 펼친 업무 정보에 퇴실·연박·추가·재청소, 베딩 수를 표시했다. 사용자 확정 기준은 스탠다드·프리미어·파셜 오션뷰 프리미어 1개 / 패밀리 투룸 2개다. 배정 타입 스냅샷을 우선하고 현재 객실 마스터로 누락값을 채우지 않는다. 과거 타입 미제공은 `유형 확인 필요`다. 데모 업무 카드·상세도 같은 기준을 적용했다.

관리자 청소 추가의 단순 호수 select를 검색 가능한 유형별 목록으로 바꿨다. 유형 제목은 굵게, 유형 내 호수는 숫자 오름차순이다. 선택 요약·빈 결과·선택 없는 경우 계속 비활성화·48px 선택 영역을 제공한다. 기존 `계속 → 선택 객실 청소 요청` 목적과 역할 제한은 유지했다. 첨부의 기존 select 및 변경 전 동일 역할·fixture·390px 화면과 새 화면을 비교했다.

- `check-cleaning-context.mjs`: AssignmentCard 조회부터 메이드 목록/펼침까지 네 종류와 베딩 수, 현재 타입과 상충하는 스냅샷, 누락 타입, 검색·그룹·정렬·빈 목록·키보드 라디오 선택·선택 객실 요청 화면 연결 통과. 360/390/768/1440px 내용·가로 넘침·터치 영역·푸터 위치 확인, ESC/Back/포커스 복귀 확인. 앱 예외·console warning/error 없음.
- `check-responsive-ui.mjs`: 기존 41개 화면/모달 × 360/390/768/1024/1280/1440px 회귀 통과.
- `check-cleaning-workflow.mjs` 30그룹 및 `check-maid-photo-history-fixes.mjs` 6그룹 통과. 실제 운영 업무 쓰기는 실행하지 않았고 모든 업무 API는 fixture다.
- Browser plugin not available. 기존 bundled Playwright Chromium 151.0.7922.34, 로컬 `http://127.0.0.1:4177`. 스크린샷을 직접 확인했다. 실기기 Safari/Android, 실제 메이드 로그인과 푸시 수신은 미검증이다.

대표 PNG: `QA/screenshots/cleaning-context-picker-390.png`, `QA/screenshots/cleaning-context-picker-1440.png`, `QA/screenshots/cleaning-context-picker-search-390.png`, `QA/screenshots/cleaning-context-maid-390.png`, `QA/screenshots/cleaning-context-maid-1440.png`, `QA/screenshots/cleaning-context-maid-detail-390.png`.
서비스워커 `2026-10-30-5`. 배포 후 sourceCommit·파일 해시·운영 설정 일치 근거는 릴리스 PR에 기록한다.

## 2026-10-30 · 공유 메타데이터의 데모 제목 제거

실제 운영 HTML의 초기 `<title>`이 `CASTLE THE ART 객실관리 · 데모 와이어프레임`이고 공유 메타데이터가 없음을 확인했다. 기본 제목을 `객실관리 · CASTLE THE ART`, description을 `객실관리`로 변경했다. 초기 HTML에 Open Graph의 type/locale/site_name/title/description과 Twitter summary/title/description을 추가했다. 화면별 브라우저 제목은 기존 페이지명과 서비스명만 남기고 데모 접미사를 제거했다. 공개 공유 메타데이터는 정적인 서비스명·페이지명만 포함한다.

`frontend-testing-debugging`의 기존 Playwright 경로 사용(Browser plugin not available). Chromium151.0.7922.34, 로컬 `http://127.0.0.1:4177`. 임시 검증은 저장소 밖에서 실행했다. JavaScript를 끈 크롤러에서 title과9개 메타 태그의 정확한 값·중복 없음·데모/와이어프레임 부재를 확인했다. demo/live 로그인과 관리자 객실 현황·메이드 내 업무의 탭 제목, 이동 후 공유 태그 고정, 360/390/768/1440px 로그인 가로 넘침0·앱 콘솔 warning/error·페이지 예외0을 확인했다. 운영 런타임은 읽기만 했고 로컬 live 런타임 응답을 가로챘으며 실제 인증정보 제출·업무 API 접근은 없다. 본문 레이아웃 변경이 없어 새 UI PNG는 만들지 않았다.

서비스워커 `2026-10-30-4`. 공유 서비스별 실제 미리보기 렌더와 이전 URL 캐시 갱신은 외부 서비스에 달려 있어 통과로 기록하지 않는다. 배포 HTML·메타 태그·빌드 신원 일치 결과는 릴리스 PR에 기록한다.

## 2026-10-30 · 전체 반응형 여백·버튼 정렬 점검

사용자 첨부의 상태 선택 화살표가 테두리에 붙는 문제를 기준으로 기존 화면과 행동 목적을 유지하며 공통 컨트롤을 정리했다. 선택칸 화살표 오른쪽12px/본문40px 여백, 모바일 검색 전체 너비와 상태·내보내기 두 번째 행, 입력 사이8px 간격, 운영 상태 저장 버튼 오른쪽 정렬, 모달 단일 확인/닫기 전체 너비와 취소 왼쪽·확인 오른쪽을 적용했다. 1024px 객실 목록의 고정 열 넘침은 카드 전환 구간을1100px까지 확장해 해결했다. 청소 촬영 구역은 실제 가용 폭에 맞춰 열 수를 줄여 작은 데스크톱에서 촬영 버튼이44px 아래로 눌리는 문제를 해결했다. PIN 시트 내부 스크롤·본문/푸터 여백과 동적 화면 높이를 보완했다. 기존 문구·상태색·카드 역할·내비게이션·API 명령은 유지한다.

`frontend-testing-debugging` 적용. Browser plugin not available → 번들 Playwright Chromium151.0.7922.34, 로컬 `http://127.0.0.1:4177`. `RMS_RUNTIME_MODE=demo python3 scripts/serve.py --port 4177` 뒤 Playwright가 있는 환경에서 `node scripts/check-responsive-ui.mjs`로 재현한다. Windows는 `python`을 사용한다. 테스트의 모달 호출 훅은 요청 가로채기로만 주입하며 제품 코드에는 추가하지 않는다. 업무 API는 합성 fixture로 격리했고 실제 운영 쓰기를 실행하지 않았다.

`check-responsive-ui.mjs`의41개 화면/모달 ×6개 너비(246조합)가 통과했다. 새 화면 순회는 로그인 → 관리자 오늘/객실/검색 빈 상태/달력/내보내기/운영 상태/PIN/예약/객실 상세·수정/간편 예약·전체 화면/청소5탭·생성·검수/메이드4탭·상세/더보기·감사·단가·계정·알림 → 메이드 내 업무/일정/청소 내역/주급/더보기/청소 상세/주급 달력·펼침/알림 설정 → 공통 단일 확인 모달이다. 360/390/768/1024/1280/1440px에서 의미 있는 본문, 페이지 가로 넘침, 버튼·입력 이탈, 주요 컨트롤44px, 버튼 문구 잘림과 접근성 이름을 검사한다. 가로 스크롤이 설계된 달력·표 내부는 페이지 넘침과 구분한다. 각 모달의 하단 행동 위치, Tab/Shift+Tab 내부 이동, Escape 닫기, 브라우저 Back과 트리거 포커스를 확인한다. PIN/예약 모달은360×480·768×390에서도 본문 끝까지 스크롤과 하단 버튼 가림 여부를 추가 검사한다. breakpoint 변경 후 기존 컨트롤 전환이 끝난 상태를 검사한다.

기존 기능 회귀: `check-live-connections`, `check-operational-api`, `check-cleaning-workflow`, `check-reservation-bookability`, `check-maid-photo-history-fixes`, `check-live-navigation`, `check-admin-cleaning-reads`를 실행했다. 객실 운영 저장·확인·오류/재시도, 객실/예약 버튼 목적 화면, 예약 가능일·이동·취소, 배정/검수/사진1~20장·이력·권한·주급/컴플레인과 알림을 확인했다. 의도한 HTTP 오류 fixture 외 앱 콘솔 warning/error·페이지 예외0. 실제로 실행한 합성 흐름에 한정한 결과이며 모든 운영 데이터 조합을 보증하지 않는다.

변경 전후 동일 역할·시나리오·너비 PNG: `QA/screenshots/responsive-operations-before-{390,1440}.png` ↔ `responsive-operations-{390,1440}.png`, `responsive-rooms-before-{390,1024}.png` ↔ `responsive-rooms-{390,1024}.png`. 추가 대표 증거는 `responsive-reservation-*`, `responsive-maid-cleaning-*`, `responsive-maid-photo-1024.png`, `responsive-single-footer-true-*`다. `view_image`로 대표 화면을 비교했다. 첨부 대비 화살표 여백을 확보했고, 기존 토큰·폰트·닫기 위치는 유지하며 입력 아래 저장 행동과 모바일 푸터 정렬을 정리했다. 기존 회귀가 재생성한 무관한 PNG는 커밋에서 제외한다. 모든 증거는 데모/합성 데이터다.

정적 `check-workspace.mjs`·`contract:check`·`contract:test-diff`·dev 기준 `contract:diff`도 통과했다. 서비스워커 `2026-10-30-3`. 실기기 iOS/Android, 소프트 키보드, OS 카메라, 실제 PWA 업데이트 UAT는 미실시다. 모바일 입력16px와 동적 뷰포트 처리는 코드·Chromium 렌더 수준에서 확인했다. 배포 커밋/정적 파일 일치와 운영 read-only 확인 결과는 릴리스 PR에 기록한다.

## 2026-10-30 · 객실 운영 모달 통합·컴플레인 하루 조회

사용자 요청에 따라 객실 운영의 세 팝업을 하나로 합쳤다. 기존 네이비·흰색·회색 토큰, 제목/닫기 아이콘, 입력·버튼 체계를 재사용하는 제한된 모달 재구성이다. 시각 명세: `객실 상태 / 운영 중지 / 객실 이슈`를 전부 펼쳐 표시, 768px 이상 상태·운영 중지 두 열과 이슈 전체 너비, 작은 화면 한 열, 얇은 구분선, 내부 스크롤과 고정 헤더/닫기. 별도 카드·탭·장식 이미지는 추가하지 않는다. 저장·변경 확인은 같은 모달 상단에 표시하고 처리 후에도 모달과 다른 초안을 유지한다. `frontend-app-builder`의 기존 디자인 재사용 예외와 `frontend-testing-debugging`을 적용했다. Browser plugin not available → 번들 Playwright Chromium151, 로컬 `http://127.0.0.1:4177`. 모든 업무 API는 합성 fixture로 가로채며 실제 운영 쓰기는 하지 않았다.

`check-live-connections.mjs`: 실제 버튼 진입 → 상태 선택/자동 복구 → 인라인 확인/돌아가기/저장 → 이슈 등록/해결 → 운영 중지 등록/해제. 각 명령의 최신 room/record CAS, 정확한 payload, 멱등 키, 중복 실행 방지와 저장 후 재조회를 확인했다. 403·409 뒤 초안 보존/최신 버전 재확인, 503 뒤 다른 입력 잠금·같은 키/본문 재확인, 조회 실패/재시도, 조회 중 닫기 후 지연 모달 부활 방지를 확인했다. 기존 override 프리필, 투숙/예약이 있는 객실의 표시 변경에도 점유 변경 API 호출0, 이슈 텍스트 history 미저장, 관리자 전용 직접 진입·메이드 차단, Tab 내부 이동·Escape/Back 닫기·원래 트리거 포커스 복귀를 확인했다. 예약 이동은 기존 목적 화면을 유지한다. 서버에 기존 이슈/중지 본문 수정 endpoint가 없어 등록·해결·해제와 표시 상태 변경만 제공하며, 여러 API의 원자적 일괄 저장으로 표현하지 않는다.

`check-operational-api.mjs`: 컴플레인 비차감 안내 박스 제거·`청소 일자` 표시, 같은 주 수/목·일/다음 월·현재 날짜별 정확한 `earnedOn`과 메이드/수익 양쪽 페이지네이션, 날짜 변경 직후 선택 초기화, 빈/미래/누락 날짜, 조회 오류/재시도, 오래된 응답/후속 cursor 차단, 날짜만 바꾼 stale submit 거절을 확인했다. 브라우저 날짜 입력의 하위 필드를 거친 Tab → 조회 → 담당 청소 → 종류 이동, 등록·판정·본인 응답·종결·주급 원장·Web Push 기존8그룹도 통과했다. 관리자 폼 상태별 360/390/768/1024/1280/1440px 겹침·가로 넘침을 확인했다.

모달 360/390/768/1440px 가로 넘침0, 접근성 이름·44px 컨트롤, 페이지 예외·앱 console warning/error0(의도한 HTTP 오류 fixture 제외). 합성 표시 PNG: `QA/screenshots/room-operations-before-{390,1440}.png`, `live-connections-operations{,-review,-error}-{390,1440}.png`, `complaint-date-before-{390,1440}.png`, `complaint-date-{empty,results}-{360,390,768,1440}.png`. 모달은 뷰포트 PNG를 사용한다. 변경 전후를 `view_image`로 비교했다. 비교 5점: 제목/닫기·아이콘 유지, 네이비/흰색/회색 토큰 유지, 기존 폰트/입력 높이 유지, 세 진입 버튼을 펼친 입력과 저장 버튼으로 변경, PC 두 열/모바일 한 열과 구분선으로 공간 정리. 확인 영역이 하단에 가려지던 첫 렌더를 모달 상단으로 이동해 수정했다. 허용 문구 차이는 영역명/저장·확인·결과와 `청소 일자`/날짜 빈 상태이고 비차감 박스는 삭제했다. 새 마케팅/버전 설명·장식은 없다. 데스크톱과 390px 최종 렌더를 명세와 대조했으며 남은 시각 불일치는 없다. 모바일은 하나의 모달 안에서 스크롤이 필요하다.

`check-cleaning-workflow.mjs` 기존30그룹도 통과했다. 운영 확인 중 발견한 예정 중지/현재 중지 구분을 보완했다. active 기록이 있으면 중복 즉시 등록을 막고 scheduled 기록만 있으면 즉시 중지 등록·확인·취소가 가능함을 같은 모의 테스트에서 확인했다. 서비스워커 `2026-10-30-2`. 실제 이슈/운영 중지/상태/컴플레인 업무 쓰기, 실기기/iOS/PWA 업데이트 UAT는 하지 않았다. 배포 신원·운영 read-only 확인은 릴리스 PR에 기록한다. 운영의 메모 단독 특이사항·사진·PIN·세션/권한·런타임 플래그와 백엔드 계약은 변경하지 않는다.

## 2026-10-29 · 남은 이슈 재점검·메모 단독 특이사항 활성화

열린 이슈 #194/#206/#207/#219/#220/#227과 PR #169/#171의 본문·최신 댓글·패치 및 최근 병합PR30개를 현재 dev `c0a6bea`와 대조했다. #227의 백엔드 API53/DB122 배포 완료 및 실제 운영 OpenAPI의0장/revision0/빈응답 배열을 확인해 snapshot/generated client를 최신화하고 빌드·서버·환경 예시의 기본값을 ON으로 전환했다. 기존 UI/명령·일반청소/폭탄방 사진 정책은 유지한다. PIN 인증 준비 완료와 secret-free 최신버전 경로 미제공을 구분해 Drive import는 계속OFF. 예약 두 PR은 #223/#224에 통합된 동작과11그룹 회귀 확인 후 중복 종료했다.

검증 흐름: 관리자/메이드 청소 이력 → 새 특이사항 → 메모+사진0/1/10장 → 목록·사진없는 기록·관리자 해결, 빈메모/사진만/11장 차단, revision0/누락revision·409·finalize 유실 동일key/payload 재확인. `frontend-testing-debugging` 적용, Browser plugin not available → 기존 Playwright Chromium151, `http://127.0.0.1:4177`. 모든 업무 API는 합성 fixture로 가로챘고 운영 쓰기·백엔드/DB 변경은 하지 않았다.

`check-backend-v090` 기본 ON 두 역할0장과 explicit OFF 사진필수, 목록·해결·권한·4개 너비를 통과했다. Tab 모달 내부·Escape/Back 닫기·트리거 포커스·입력 보존·history 메모 비저장, 가로넘침0·접근성 이름/44px·페이지예외/앱console warning/error0. 예약11그룹, 사진1/5/20장/1·10·20배정/snapshot/null/409/유실/HEIC fallback·4조회 제한, 조회성능12그룹, 연속배정·진행중 변경 차단 회귀를 통과했다. 합성 성능 숫자를 운영 개선율로 환산하지 않는다.

운영 OpenAPI와 cleaning client 검사, 전체타입 재생성/TypeScript, contract check·검토된4개차이/정확한snapshot해시 한정 diff, 기존 breaking-diff 및 다른변경/다른해시 거절 회귀, rollout 기본ON/explicitfalse·server/build parity·demo격리를 확인했다. 새 API의 응답 evidence 최소개수0과 finalize oneOf는 기록된 계약 전환이며 다른계약 실패는 우회하지 않는다. 시스템 Python의 openpyxl 부재는 패키지 설치 없이 번들 Python을 사용해 후속 PIN/날짜 인계 검사(실제 XLSX 파싱·문자열/선행0·같은키 replay·역할/잠금·KST 주/월/연말)를 통과했다. 정적 workspace·PWA 포함 검사와 rollout·계약 검사도 통과했다.

대표 증거: `QA/screenshots/pending-issues-memo-only-{admin,maid}-{360,390,768,1440}.png`, `pending-issues-memo-only-before-maid-{390,1440}.png`. 같은 역할/합성 시나리오의 OFF/ON을 비교했으며 변화는 사진 선택0~10장과 준비중 안내 제거다. `view_image`로 메이드390px·관리자1440px를 확인했다. 기존 회귀가 재생성한 타 화면PNG는 커밋에서 제외한다. 서비스워커 `2026-10-29-7`. 실제 신고0/1/10장·휴대폰/HEIC codec·PWA/OS종료·실패복구·물리PIN UAT는 미실시이고 배포 신원/운영 read-only 결과는 릴리스 PR에 기록한다.

## 2026-10-29 · 운영 알림 안내 박스 제거

사용자 요청: `앱 내부 알림 목록입니다`로 시작하는 안내 박스 전체 삭제. 기준 dev `db60ce3`. 관리자·메이드가 공유하는 운영 알림 목록에서 해당 마크업만 제거하고 필터와 목록을 바로 연결했다. API 오류·빈 상태·읽음 상태·관련 화면의 최신 조회/권한 확인은 유지한다. 검증에서 기존 필터 높이38px와 필터 변경 후 닫을 때 끊긴 모달 내부 요소로 포커스를 돌리던 문제를 발견해 최소44px와 현재 알림함 버튼을 사용하도록 수정했다.

검증 흐름: 관리자/메이드 알림함 Enter → 전체3건/안 읽음2건/처리 필요1건 → 알림 선택 → 읽음 POST·관련 배정 서버 재조회 → 모두 읽음 → 안 읽음 빈 상태. 모든 API는 합성 fixture로 가로채고 실제 운영 쓰기는 하지 않았다. `frontend-testing-debugging` 적용, Browser plugin not available → 기존 Playwright Chromium151, 로컬 `http://127.0.0.1:4177`. 임시 표적 검증 스크립트는 저장소 밖에 두었다.

360/390/768/1440px에서 두 역할의 박스·빈 공간 부재, 필터 다음 목록, 가로 넘침/모달 이탈0, 컨트롤 접근성 이름·44×44px를 확인했다. Tab 모달 내부 이동, Escape/브라우저 Back 닫기·원래 알림함 버튼 포커스 복귀, 읽음/모두 읽음·재조회·빈 상태가 통과했다. 페이지 예외·앱 console warning/error0. 동일 합성 역할·시나리오의 변경 전390/1440px와 변경 후4개 너비 PNG를 기록하고 `view_image`로 관리자390px 전후·메이드1440px를 비교했다. 의도한 차이는 안내 박스 제거와 필터 높이 증가이며 추가 시각 불일치는 없다.

대표 증거: `QA/screenshots/notification-copy-before-{admin,maid}-{390,1440}.png`, `QA/screenshots/notification-copy-{admin,maid}-{360,390,768,1440}.png`. 모든 PNG는 합성 데모 표시이며 실제 운영 데이터는 포함하지 않는다. 서비스워커 `2026-10-29-6`. 기존 `check-cleaning-workflow.mjs` 30그룹 회귀도 통과했다. `check-workspace.mjs`, `check-photo-rollout.mjs`, `contract:check`, dev 기준 `contract:diff`도 통과했다. 실제 배포 신원·운영 read-only 확인은 릴리스 PR에 기록한다. 실제 메이드 로그인·실기기/iOS/PWA 업데이트·외부 푸시 전달 UAT는 하지 않았다.

## 2026-10-29 · 컴플레인 폼 반응형·표현 개선

사용자 요청: 메이드 컴플레인·벌점 접수 화면의 입력칸 겹침과 반응형을 고치고 `원 청소` 등을 자연스럽게 표현. 기준 main `23eebc4`. 기존 5열 폼에 운영 입력6개가 배치되고 선택칸의 최소 콘텐츠 폭이 열을 침범하던 문제를 수정했다. 동일 합성 화면의 변경 전1280px에서 컨트롤 겹침/필드 이탈 검사 실패를 재현했다.

날짜·담당 청소 조회를 별도 행으로 묶고 담당 청소/컴플레인 종류는 2열, 639px 이하에서는 날짜/조회와 나머지 입력 모두1열로 표시한다. grid·필드·입력의 축소를 허용하고 버튼/입력 폭을 부모 안에 유지한다. 공유 데모 폼과 반복 목록도 최소 폭/긴 문구를 처리한다. 실제 입력이 아닌 사유·벌점 readonly 칸은 `벌점은 접수 후 검토·판정할 때 입력합니다` 안내로 바꿨으며 API 입력을 삭제하지 않았다. `청소한 주 / 담당 청소 조회 / 메이드·담당 청소 / 컴플레인 종류 / 처리 이력`으로 표현하고 이월 확인과 입력 오류의 `원 청소`도 다듬었다. 주급 자동 차감 없음·기존 판정·응답·이의·종결·정산 계약은 유지한다.

검증 흐름: 메이드 → 컴플레인·벌점 → 주 선택·담당 청소 조회 → 청소/종류 선택 → 접수 → 검토·판정 → 메이드 확인 → 관리자 완료. `frontend-testing-debugging` 적용. Browser plugin not available → 기존 Playwright Chromium151, 로컬 `http://127.0.0.1:4177`. 모든 업무 API는 합성 fixture로 가로채고 운영 쓰기는 하지 않았다.

`check-operational-api.mjs`: 360/390/768/1024/1280/1440px에서 조회 전·중·실패·빈 결과·긴 담당자 이름5개 상태를 검사했다. 컨트롤44×44px, 폼/필드 경계 이탈·컨트롤끼리 겹침·가로 넘침0. 등록 가능/불가 상태·3개 접근성 이름·readonly 가짜 입력 부재, 빈 선택의 요청0건·자연스러운 오류, 실제 조회 GET·Tab 입력 이동·Enter 접수·판정 모달 Escape/포커스 복귀·접수/판정/메이드 응답·기존8그룹 회귀를 통과했다. 접수된 기록 목록도 같은6개 너비에서 경계를 확인했다. 데모 실제 로그인·컴플레인 폼도6개 너비 겹침/이탈/44px·외부 요청0을 확인했다. 관리자6/메이드4 주요 화면4개 너비 회귀, 페이지 예외·앱 console warning/error0.

`view_image`로 같은 역할·합성 시나리오의 변경 전후1440px 빈 목록과 새390px 긴 이름을 비교했다. 의도한 차이는 폼 배치·문구·판정 안내이며 남은 시각 불일치는 없다. 긴 선택값은 네이티브 select에서 축약될 수 있으며 전체 옵션 텍스트는 유지한다. 증거: `QA/screenshots/complaint-responsive-before-{empty,long}-{390,1440}.png`, `complaint-responsive-{empty,long}-{360,390,768,1440}.png`(합성 데모 표기). 실제 객실·고객·사진 데이터 없음. 서비스워커 `2026-10-29-5`. 실제 업무 쓰기·실기기/Safari/iOS/PWA 업데이트 UAT는 미실시다. 배포 신원·공개 파일 일치·운영 read-only 확인은 릴리스 PR에 남긴다.

## 2026-10-29 · 객실 이슈 등록 두 입력으로 정리

사용자 요청: 객실 이슈 등록에는 `분류 / 상세`만 표시. 심각도 선택·고객 배정 차단 체크와 기술 부제를 제거하고 분류/상세를 한 열로 배치했다. 버튼은 `등록`으로 단축했다. API RoomIssueRequest의 필수 값 severity/blocksGuestAssignment는 이전 폼 기본값인 `warning / true`로 명시해, 컨트롤 삭제 때문에 배정 차단이 false로 바뀌지 않게 했다. 시설 점검/파손/안전 분류, 선택 상세·500자 제한·개인정보 안내, expectedRoomVersion/reasonCode·멱등 키·오류·최신 조회는 유지한다. 기존 이슈의 심각도/차단값이나 다른 운영 입력 폼은 바꾸지 않는다.

검증 흐름: 객실 → 운영 상태 → 객실 이슈 등록 → 분류/상세 입력 → 등록, Escape·Back 취소 → 원래 운영 상태 버튼 복귀. `frontend-testing-debugging` 적용, Browser plugin not available → 기존 Playwright Chromium151, `http://127.0.0.1:4177`, 360/390/768/1440px. 모든 업무 API는 합성 fixture로 가로채고 운영 쓰기는 하지 않았다.

`check-deployed-wireframe-parity.mjs`: 입력2개·접근성 이름·기술 부제 부재·등록 버튼·선택 상세/500자·44px 컨트롤·Tab 포커스·Escape/Back 쓰기0건·포커스 복귀, 실제 등록 body 전체와 기본 심각도/차단·CAS·멱등 키를 검증했다. 기존 홈의 기본 접힘을 반영해 배정 이동 검사에서는 접기를 명시적으로 펼친다. 대상 폼·날짜/느린 응답·배정 레이아웃3그룹, 연결 회귀6그룹, 관리자6/메이드4 화면 회귀 통과. 4개 너비 가로 넘침0, 페이지 예외·앱 console warning/error0.

동일 합성 역할·시나리오의 변경 전후390px와 새1440px를 `view_image`로 비교했다. 의도한 차이는 입력2개/중복 부제 제거·한 열 배치·라벨 단축이며 추가 시각 불일치는 없다. 대표 증거: `QA/screenshots/room-issue-before-{360,390,768,1440}.png`, `room-issue-{360,390,768,1440}.png`(합성 데모 표기). 실제 객실·고객·사진 데이터 없음. 서비스워커 `2026-10-29-4`. 실제 업무 쓰기·실기기/iOS/PWA 업데이트 UAT는 미실시이며 배포 신원·공개 파일 대조·운영 read-only 확인은 릴리스 PR에 기록한다.

## 2026-10-29 · 객실 상태 정정 단순화

사용자 요청: 카드 표시로 사용할 `정정 항목`을 상태 정정 창에서 삭제. 정정 유형과 표시 변경에 쓰이지 않는 실제 점유 변경 시각을 제거하고, `카드 표시 상태` 선택 하나와 기존 영향 안내·취소·변경 확인을 유지했다. 표시 상태6종과 자동 판정 복구(null), 확인 후 저장·버전/CAS·멱등·서버 재조회는 유지한다. 이 창에서는 예약이 있는 객실도 표시 정정만 요청한다. 실제 점유 변경은 기존 예약·수동 체크아웃 흐름을 사용하며 API 계약 자체는 삭제하지 않았다.

검증 흐름: 객실 상세 → 운영 상태 → 상태 정정 → 표시 선택 → 변경 확인 → 확인·저장, 자동 판정 복구, 취소/Escape·브라우저 Back. `frontend-testing-debugging` 적용, Browser plugin not available → 기존 Playwright Chromium151, 로컬 `http://127.0.0.1:4177`, 360/390/768/1440px. 모든 업무 API를 합성 fixture로 가로채고 실제 운영 쓰기는 하지 않았다.

`check-live-connections.mjs`에서 정정 항목/시각 부재·표시 상태7개 선택지·명시적 선택과 자동 복구 payload 전체 일치·expectedRoomVersion/reasonCode/idempotency key·점유 정정 요청0건을 확인했다. 예약이 없는 공실과 예약이 표시된 투숙 객실을 모두 검증했다. 변경 확인 전·취소·Back에는 쓰기0건, 확인 뒤 표시 정정 POST와 최신 조회만 수행한다. 모달 Enter·Tab·Escape·Back, 접근성 이름, 주 컨트롤44×44px와 4개 너비 가로 넘침0을 확인했다. 중첩 모달의 사라지는 버튼을 포커스 복귀 대상으로 삼던 문제는 원래 운영 상태 버튼을 보존해 수정했다.

기존 연결 회귀6그룹(개발자 정원·TTL/CAS/409·계정, 객실 이력/해결/정정, 내보내기·PIN 동기화, 알림·역할, 수행 불가, 반응형)과 관리자6/메이드4 주요 화면 회귀를 통과했다. 페이지 예외·앱 console warning/error0. `view_image`로 동일 합성 역할·시나리오의 변경 전후390px와 새1440px를 비교했다. 의도한 차이는 불필요한 두 입력 제거이며 추가 시각 불일치는 없다.

증거: `QA/screenshots/room-correction-before-{360,390,768,1440}.png`, `room-correction-{360,390,768,1440}.png`. 합성 데모 표기, 실제 객실·고객·사진 데이터 없음. 서비스워커 `2026-10-29-3`. 실제 업무 쓰기·실기기/iOS/PWA 업데이트 UAT는 미실시다. 프리뷰/운영 배포 신원과 공개 파일 대조·운영 read-only 확인은 릴리스 PR에 기록한다.

## 2026-10-29 · 반복 안내 문구 정리

사용자 요청: “미래 예약 가능 여부…”처럼 불필요한 문구를 전반적으로 살펴 삭제하고 PR 병합·운영 배포. 기준 dev `dfc19e7`. 기존 화면의 문구만 정리하며 `frontend-testing-debugging`의 표적 수정 절차를 적용했다.

| 점검 영역 | 변경·유지 기준 |
| --- | --- |
| 객실 목록·간편 예약 | 매 객실의 미래 예약 확인 안내와 달력의 반복 서버 확인 설명 제거. 객실/유형/위치/일정/상태/PIN, 4개 목적 버튼과 빈 날짜 선택 유지. 셀 접근성 이름은 객실·유형·위치·날짜·예약 기간 선택으로 간결화 |
| 예약 현황·등록·변경 | 제목과 중복되는 부제, 서버 확인·기간 판정 시각·상태 버전·수학 구간 설명 제거. 예약 가능/불가 사유, 현재 입실 준비 완료/필요, 확인 중 상태, 필수/선택 입력·기본 시각·정원·오류·읽기 전용·개인정보 안내 유지 |
| 빈 목록·연결 오류 | 메이드·완료 이력의 중복 API 설명과 구현 위치 설명 제거. 빈 상태 제목·기간·미제공 사유·오류·재시도 유지 |
| 관리자·메이드 더보기 | 메뉴 제목/버튼과 중복되는 설명 제거, 설명 없는 항목의 빈 p 제거. 계정·로그인 유지 방식, 설치·알림 권한·마지막 연결 상태 유지 |

검증 흐름: 객실 목록 → 예약 현황/운영 상태/청소/전체 상세, 미래 예약 셀 Enter → 예약 폼 → 기간 판정/입력, 더보기 → 계정 상태 모달 → Escape·Back·포커스 복귀. Browser plugin not available → 기존 Playwright Chromium151, 로컬 `http://127.0.0.1:4177`, 360/390/768/1440px. 모든 업무 API는 합성 fixture로 가로채고 데모는 실제 로그인·내비게이션으로 확인했다.

실제 확인: 관리자6/메이드4 주요 화면, 4개 너비 가로 넘침0, 페이지 예외·앱 console warning/error0. 객실 4개 버튼의 목적·접근성 이름·44×44px, 모달 Tab/Escape/Back·포커스 복귀. 현재 준비 미완료 객실의 미래 비겹침 예약 선택/접수 활성, 중복 불가 사유·상태 role 보존. 예약 회귀11그룹(종료 예약 읽기 전용, 입력 복구, 장기 투숙, 인원/기간 판정, CAS·멱등·객실 이동), 청소 회귀30그룹, 조회 성능 회귀12그룹을 통과했다. 기존 검사의 삭제 문구 기대값만 새 문구/부재로 갱신했으며 명령·권한·CAS·성능 조건은 유지했다.

초기 회귀에서 문구 변환표의 키까지 비워져 텍스트가 반복되는 문제를 발견했고 원래 키를 복구한 뒤 위 검사를 재실행했다. `view_image`로 동일 역할·합성 시나리오의 변경 전후390px 및 새1440px 객실/예약/더보기를 확인했다. 의도한 차이는 반복 안내 삭제와 상태 문구 단축이며 추가 시각 불일치는 없다.

대표 증거: `QA/screenshots/essential-copy-before-rooms-{390,1440}.png`, `essential-copy-rooms-{360,390,768,1440}.png`, `essential-copy-{reservation,more}-{390,1440}.png`. 합성 데모임을 표시했으며 실제 객실·고객·사진 데이터는 커밋하지 않았다. 서비스워커 `2026-10-29-2`. 실제 업무 쓰기·실기기/iOS/PWA 업데이트 UAT는 하지 않았으며 실제 배포 신원·공개 소스 대조·운영 read-only 확인은 릴리스 PR에 기록한다.

## 2026-10-29 · 청소 외 메이드·주급·더보기 목록 개선

사용자 요청: 청소관리 외 화면도 점검해 불필요하게 큰 카드를 리스트로 전환하고 PR 병합·운영 배포. 기준 dev `a76f0fe`, 기존 디자인 체계의 반복 컴포넌트 조정이므로 새 Image Gen 시안은 만들지 않았다. `frontend-app-builder`와 `frontend-testing-debugging`의 기존 디자인 내 표적 수정 절차를 적용했다.

검증 흐름: 메이드 목록 → 상세·이력 / 주급 목록 → 산출 내역 / 더보기 → 계정 상태 모달 → Escape·Back·포커스 복귀. Browser plugin not available → 기존 Playwright Chromium151, `http://127.0.0.1:4177`, 360/390/768/1440px. 운영 방식 화면은 합성 API로 가로채고, 데모는 실제 로그인·내비게이션으로 확인했다. 운영 업무 mutation·실기기 UAT는 하지 않았다.

| 전체 화면 점검 | 판단·변경 |
| --- | --- |
| 관리자 오늘 | 객실/청소 집계와 목적 버튼은 요약 기능이 있어 유지 |
| 관리자 객실·간편 예약 | 이미 리스트/기간 그리드이므로 유지 |
| 청소 | 이전 PR #232/#233 리스트 유지, 입력·사진 상세 유지 |
| 메이드 주간 근무표 | 7일 근무표는 유지, 사람별 요약과 가능일 변경 요청 요약을 구분선 목록으로 변경 |
| 메이드 근무 기록·컴플레인 | 7일 계획/통보/실적 구조, 이미 행인 컴플레인과 등록 폼 유지 |
| 관리자 주급·메이드 주급 | 공유 운영 주급 반복 항목과 데모 관리자 항목을 리스트화. 지급액·대기액·잠금 사유·송금 컨트롤·산출 목적지 보존 |
| 관리자·메이드 더보기 | 아이콘/설명/행동을 한 행에 묶고 모바일은 행동을 다음 줄에 배치 |
| 메이드 내 업무·일정 | 업무 접힘/사진 및 가능일 입력 폼은 용도가 있어 유지 |

| 디자인·기능 대조 | 실제 확인 |
| --- | --- |
| 컨테이너/간격 | 외곽 둥근 카드·내부 통계 상자를 구분선/텍스트로 변경. 메이드390px 326→168px·1440px199→73px, 관리자 주급390px382→254px·1440px255→136px, 더보기1440px139→73px (동일 합성 첫 항목, 반올림) |
| 정보/문구 | 변경 전후 전체 본문 textContent 및 버튼 action/id/maid/disabled/접근성 이름 동일. 긴 이름·미제출·비활성·지급 대상 없음·미송금/송금 완료 fixture |
| 서체/색/아이콘 | 기존 남색·상태 배지·아이콘 유지, 제목15px/본문12~13px. 상태는 색과 문구로 전달 |
| 반응형 | 4개 너비 가로 넘침0, 모든 행 컨트롤44×44px 이상. 좁은 메이드 상세 사이드바 주급도 검사 |
| 행동/권한 | 계정 상태 Enter·Tab·Escape·Back·포커스 복귀, 메이드 상세/주급 산출 실제 GET/목적 화면, 메이드 타인 주급 명령 차단. 지급 컨트롤·재시도·CAS/idempotency 기존 합성 회귀 |
| 렌더링 | 정확한 페이지·빈 화면 아님·오류 overlay 없음·page exception/앱 console warning/error0. 관리자6/메이드4 주 화면 회귀 |

`view_image`로 변경 전390/1440 및 새 메이드/주급/더보기 화면을 대조했다. 의도한 차이는 리스트 컨테이너·밀도·모바일 일정3열이며 정보·문구·행동의 불필요한 추가/삭제는 없다. 초기 모바일 통계가 한 열로 남는 문제를 발견해 3열로 수정한 뒤 재검증했다. 공유 주급의 사이드바는 한 열로 제한했다. 남은 시각 불일치 없음.

검증: `check-compact-management-lists.mjs`(합성 운영 관리자/메이드 5조합·데모9명), `check-deployed-visual.mjs`(로컬 전체 화면), `check-live-connections.mjs`, `check-data-performance.mjs`(기능 회귀, benchmark 생략), `check-operational-api.mjs`, workspace/PWA/hash·photo-rollout·contract check/test-diff/diff. 기존 data-performance의 PNG byte 동일 조건은 명시적 디자인 변경에 따라 **본문·금액·버튼·비활성/송금 상태 동일** 검사로 대체했으며 성능·실패·응답 역전 검사는 유지했다. 결과는 최종 PR에도 기록한다.

증거: `QA/screenshots/management-list-{maids,pay,more}-admin-{360,390,768,1440}.png`, `management-list-{pay,more}-maid-{360,390,768,1440}.png`, `management-list-before-{surface}-{role}-{390,1440}.png`. 모두 합성 데모 표기. 실제 운영 데이터 사진을 fixture로 커밋하지 않았다. 서비스워커 `2026-10-29-1`. 실제 배포 신원·공개 소스 일치·운영 read-only 확인은 릴리스 PR에 남긴다.


## 2026-10-22 · 청소 반복 항목을 리스트로 정리

사용자가 큰 카드를 리스트형으로 바꾸도록 요청했다. 기존 디자인 체계 안의 표적 수정으로 Image Gen 새 시안은 만들지 않았으며, 기준 dev `ac4c6f0`의 같은 역할·합성 데이터·너비를 비교했다. 범위는 청소관리 진행 중·검수·완료와 공유 청소 이력이다. 관리자/메이드 내비게이션·업무 권한·상세 목적 화면·업무 명령은 유지했다.

Browser plugin not available → 기존 Playwright Chromium151, `http://127.0.0.1:4177`, 360/390/768/1440px. 실제 업무 API는 합성 fixture로 가로챘다. 대표 PNG에는 합성 데모 표시를 넣었다.

| 확인/디자인 대조 | 결과 |
| --- | --- |
| 반복 컨테이너 | 큰 둥근 카드·항목별 배경 상자를 구분선 행으로 변경. 같은 진행 중 1건 높이390px:416→188px,1440px:284→77px |
| 정보/문구 | 객실·담당자·상태명·서비스일·시작 가능·업무 마감 보존. 긴 담당명/미설정/3행 목록 검증 |
| 행동/목적지 | 배정 이력/배정 관리 두 버튼과 관리4개 행동 유지. 검수·완료 상세 이동/검색/만료 사진/비활성 상세 유지 |
| 서체/색 | 기존 서체·남색·상태색/상태명 유지. 라벨11~12px·주 정보13~16px로 구분, 새로운 시각 자산 없음 |
| 배치/반응형 | 데스크톱은 정보와 행동을 한 행, 모바일은 일정3열·두 버튼 한 줄. 가로 넘침0·최소44px·접근성 이름 유지 |
| 키보드/모달 | Enter·Tab 포커스 유지·Escape·Back·포커스 복귀, 관리자4개 목적지와 메이드 권한 차단 회귀 |
| 품질 | 의미 있는 화면/빈 화면 아님/오류 overlay 없음, page exception·앱 console warning/error0 |

기존 화면과 새 PNG를 `view_image`로 직접 대조했다. 의도한 차이는 카드/배경 상자 제거·일정 묶음·목록1열·행 간격이며, 정보/행동/내비게이션 문구의 불필요한 추가·삭제는 없다. 남은 디자인 불일치 없음. 입력/검수/사진 상세의 표면은 유지했다.

검증 명령: `node scripts/check-admin-cleaning-reads.mjs`, `node scripts/check-cleaning-workflow.mjs`, 로컬 origin의 `node scripts/check-deployed-visual.mjs`, `node scripts/check-photo-rollout.mjs`, `node scripts/check-workspace.mjs`, `npm run contract:check`, `npm run contract:test-diff`, `npm run contract:diff -- --base-ref origin/dev`. 실제 통과 결과는 PR에 기록한다.

대표 증거: `QA/screenshots/cleaning-list-progress-{360,390,768,1440}.png`, `cleaning-list-inspection-{360,390,768,1440}.png`, `cleaning-list-done-{360,390,768,1440}.png`, `cleaning-list-before-{390,1440}.png`. 실계정 mutation·실사진·iOS/Android 설치앱은 미실행. 서비스워커 `2026-10-22-6`. 운영 반영은 최종 릴리스 PR에서 배포 신원·공개 소스 일치를 확인한다.


## 2026-10-22 · #227 사후 특이사항 메모 단독 등록 후보

기준 dev `6fc4d44`. 사용자 정책 인계는 사후 새 특이사항 메모 필수·사진0~10장이며, 현재 운영 API/DB는 사진1장 이상이므로 `RMS_SUPPLEMENTAL_MEMO_ONLY=false`를 production/preview 기본값으로 둔다. 실제 운영 메모 단독 등록을 완료했다고 표시하지 않는다. 기존 화면에는 준비 중 이유를 안내한다. API snapshot·일반 청소 필수 사진·폭탄방 증빙 정책은 바꾸지 않았다.

검증 환경: Browser plugin not available → 기존 Playwright Chromium151, `http://127.0.0.1:4177`, 360/390/768/1440px. 모든 업무 요청은 합성 API로 가로챘다.

| 확인 | 결과 |
| --- | --- |
| 기본 OFF | PASS · 사진0장 요청0회, 기존 사진1~10장·준비 중 안내. production/preview/local 동일 기본값 및 명시 true만 후보 활성화 |
| 합성 ON | PASS · 메모+0/1/10장, 빈메모+0/사진 차단,11장 선택 거절. 0장 upload0회·evidence[]·서버 반환 revision0 사용, 누락 revision은 finalize 차단 |
| 목록/권한/재시도 | PASS · 사진 없음 메모 기록·사진 버튼 없음·관리자 해결·기존 제출 불변.409 재조회, finalize 응답 유실 시 같은 key/payload replay·이미 등록된 report 복구·개발자 직접 명령 차단 |
| UI/보안 | PASS · 4개 너비/overflow·의미 있는 화면·overlay 없음·console warning/error/page exception0. Tab/모달/Escape/Back/포커스 복귀, 재진입 메모 보존·history 메모 비저장 |
| 기존 회귀 | PASS · `check-backend-v090.mjs` 전체, cleaning-workflow30그룹 및 rollout. 원 source의 같은 역할/fixture OFF 모달390/1440 비교, 기본1~10장 목적·입력 위치 유지 |

대표 증거: `WIREFRAME/QA/screenshots/v090-memo-off-form-{360,390,768,1440}.png`, `v090-memo-only-form-{360,390,768,1440}.png`, `v090-memo-only-record-390.png`, `supplemental-memo-before-{390,1440}.png`. 합성 데모 표기를 넣었다. 서비스워커 `2026-10-22-5`.

현재 서버의0장 신고/실기기/실제 업무 mutation은 미실행이다. backend#474의 운영 계약·DB 적용 인계와 snapshot/client 갱신 전 ON 배포하지 않는다. #227은 OPEN으로 유지하며 실행 조건은 `DOCS/39_SUPPLEMENTAL_MEMO_ONLY_HANDOFF.md`에 기록했다. 최종 릴리스 PR에 실제 운영 배포 신원과 OFF 확인을 남긴다.

## 2026-10-22 · 남은 6개 이슈 재점검·관리자 청소 조회 병행

기준 dev `6dee336`과 운영 main `3482da8`이다. 흐름은 관리자 청소관리 진입 → 독립 배정/변경 요청/검수 목록 조회 → 완전한 기존 카드와 `배정 이력 / 배정 관리` 표시다. Browser plugin not available로 기존 Playwright Chromium 151, `http://127.0.0.1:4177`, 360/390/768/1440px에서 합성 API만 사용했다. 실제 업무 쓰기 없음.

| 확인 | 결과 |
| --- | --- |
| 새 병행 조회 | PASS · 어느 응답도 끝나기 전에 3개 읽기 시작. 불완전한 카드/관리 액션 노출 없음. cursor 전체 수집·반복 cursor 오류·503 오류를 0건으로 오인하지 않음 |
| 늦은 응답 | PASS · 날짜·load revision·세션 변경과 형제 읽기 실패 뒤 오래된 cursor 추가 요청 중단. 새 날짜 응답만 유지 |
| 기존 UI 비교 | PASS · 같은 데모/역할/너비의 변경 전후 카드 HTML 동일, 390/1440 PNG 비교. 두 버튼·기존 관리 목적지 유지 |
| 렌더링·입력 | PASS · 4개 너비, 가로 넘침 없음, 의미 있는 청소관리 화면·오류 overlay 없음. Enter/Tab/Escape/Back/포커스 복귀, page exception·app warning/error 0건 |
| 기존 회귀 | PASS · cleaning-workflow 30그룹, assignment-continuity, lazy-cleaning, data-performance(기능 검사·benchmark 생략), photo-performance(기능 검사·benchmark 생략), backend-handoff, live-connections |
| 사진/자정/PIN | PASS · 배정 1/10/20개 snapshot ON/OFF 조회량 일정. 같은 key/Blob/item·snapshot/null/오류·직렬 큐. KST 주/월/연말·stale write·업로드 보존, 합성 XLSX 실제 파싱 및 문자열·앞자리0·장기4/6자리 |
| 문서·공개 계약 | PASS · 문서 21의 계정 권한/목록 endpoint/조정 version/사진 큐 오래된 설명 정정. backend #175 확정 정책에 따라 사진 보관 변경 없음. 공개 health200, OpenAPI154/166 원문 SHA가 고정 snapshot과 동일 |

새 검사 `node scripts/check-admin-cleaning-reads.mjs`. 연결 검사도 새 `배정 관리 → 담당 불가` 진입을 사용한다. 대표 PNG: `WIREFRAME/QA/screenshots/remaining-cleaning-read-{360,390,768,1440}.png`, `remaining-cleaning-read-before-{390,1440}.png`. 합성 데모 표시를 넣었으며 실제 운영 계정 이미지를 fixture로 커밋하지 않았다. 서비스워커 `2026-10-22-4`.

열린 이슈의 프런트 구현·외부 UAT 구분은 `DOCS/38_REMAINING_FRONTEND_ISSUES.md`를 따른다. 실제 메이드 계정·휴대폰/PWA·실사진 사용자 UAT·운영 p50/p95·실제 자정 업무·Drive 인증/pinVersion 복구는 미검증/후속이다. 변경 소스의 PR/운영 배포 신원과 검증 결과는 최종 릴리스 PR에 기록하며, 이 로컬 QA를 운영 mutation UAT로 표현하지 않는다.

## 2026-12-04 · 현장 완료·미제출 청소의 관리자 강제 회수 (#321)

- 진행 중 → 배정 관리에서 관리자만 GET으로 현재 후보를 확인한다. 후보가 없으면 강제 회수 버튼을 숨긴다. 조회 실패 시 재조회할 수 있다. 확인 문구에 수행·사진 보존 및 이전 담당의 업로드·제출 종료를 표시한다.
- 서버가 반환한 네 필드 그대로 POST한다. 통신 결과 불명 시 같은 요청 키와 본문으로 확인한다. 제출 또는 담당 변경이 먼저 확정된 409는 배정과 후보를 다시 읽고 재확인한다. 회수 성공과 후임 통보를 별도로 표시한다.
- 관리자에게 반환된 재배정 대상 ID와 버전을 최신 미배정 목록에서 대조한 뒤 기존 담당 지정 → 초안 저장 → 통보 흐름을 사용한다. 대체 청소의 ID가 원본과 다른 경우, 조회 실패 후 다시 지정, 기존 담당 제외, 추정 버전·자동 배정 방지를 검증했다.
- `node scripts/check-assignment-force-recall.mjs` 합성 브라우저 PASS. 360/390/768/1440px, 모바일 버튼 44px, 키보드 Enter·Escape, 관리·확인 화면, 메이드 접근 차단, 중복 처리 방지 및 앱 console 오류 0건. 운영 배정·수당·사진에는 쓰지 않았다. 실제 운영 계정과 실기기 확인은 별도다.
- 화면 증거: `WIREFRAME/QA/screenshots/force-recall-management-390.png`, `force-recall-management-1440.png`, `force-recall-confirm-390.png`.

## 2026-10-22 · 청소 진행중 카드의 두 버튼과 배정 관리

기준 `dev 8669874`, 사용자 첨부 진행중 카드의 5개 행동을 `배정 이력 / 배정 관리` 두 버튼으로 변경했다. 흐름은 관리자 `청소관리 → 진행중 → 배정 이력` 및 `배정 관리 → 담당 변경/해제/담당 불가/수행 상태·인계`다. Browser plugin not available로 기존 Playwright Chromium 151.0.7922.34, `http://127.0.0.1:4177`에서 합성 API fixture로 검증했다. 실제 운영 배정은 변경하지 않았다.

| 확인 범위 | 결과 |
| --- | --- |
| 카드 구성·목적지 | PASS · 카드에는 정확히 두 버튼. 배정 이력은 기존 이력 GET·모달, 배정 관리는 관리 4개 행동을 표시하며 열기 자체의 API 요청 없음 |
| 기존 관리 기능 | PASS · 담당 변경/배정 해제/담당 불가/수행 상태·인계 각각 기존 확인창·폼 진입. 담당 변경 저장의 기존 CAS·idempotency·취소 요청 결정 회귀 유지 |
| 반응형·품질 | PASS · 카드/모달 360/390/768/1440px, 가로 넘침 없음·44px 이상 카드 버튼·접근성 이름·의미 있는 화면·오류 overlay 없음 |
| 키보드·복귀 | PASS · Enter로 관리 열기, Tab 포커스가 모달 안에 유지, Escape 및 브라우저 Back으로 닫기, 하위 기능 취소 후 카드의 배정 관리로 포커스 복귀 |
| 역할·민감 정보 | PASS · 메이드의 관리 직접 호출은 모달·요청 0건. 기존 token/PIN/고객명 URL/history/storage/console 차단 회귀 유지 |
| 회귀·오류 | PASS · `check-cleaning-workflow.mjs` 30그룹. 합성 HTTP 오류 외 app console warning/error·page exception 없음 |

증거는 `WIREFRAME/QA/screenshots/cleaning-progress-actions-before-{390,1440}.png`, `cleaning-progress-actions-{360,390,768,1440}.png`, `cleaning-assignment-management-{360,390,768,1440}.png`다. 같은 관리자·배정 fixture·뷰포트로 기존 카드와 비교했으며 객실·담당·상태·서비스일·시작/마감 표시는 유지했다. 서비스워커 `2026-10-22-3`. `node scripts/check-workspace.mjs`, PWA·rollout 검사, `npm run contract:check`, `npm run contract:test-diff`도 통과했다.

한계: 실제 계정·실기기·운영 mutation·새 Preview/production 배포는 이번 검증에 포함하지 않았다. 변경된 모든 업무 요청은 로컬 합성 fixture에서만 수행했다.

## 2026-10-22 · 보호된 Preview 배포 검증

dev `8669874`를 기존 보호된 Preview에 배포했다. 인증 GET 자산은 소스와 byte 일치, index SHA `44ade2c6848804d7d61634cf0a5b91465594f3541ac26d81e40fbf3a1a2fb4c0`, SW `2026-10-22-2`. 실제 live/preview/session·snapshot/계획일/Excel true·Drive false, 익명 보호 302, Preview origin CORS·health/OpenAPI PASS. 실제 Chrome 로그인·빈 폼 포커스·privacy 링크와 복귀·신규 코드 확인. 앱 warning/error 없음(Vercel 로그인 외부 FedCM 경고 1건 구분).

인증 GET으로 받은 배포 파일을 로컬에서 렌더하고 demo runtime만 가로채 관리자 6개·메이드 4개 화면을 360/390/768/1440px에서 검증했다. 페이지 식별/의미 있는 화면/오류 overlay 없음/overflow 없음/콘솔·예외 없음/목적지 PASS. 대표 증거는 `preview-oct22-admin-390.png`, `preview-oct22-calendar-1440.png`. 배정 1/10/20개에서 사진 1장 업로드 후 전체 배정 재조회 0회, 초기 상세 GET 포함 대상 slots GET OFF=2/ON=1로 일정했다. 실제 계정의 업무·사진·PIN·급여 쓰기는 수행하지 않았다. 전체 신원·명령·실제 확인 한계는 `DOCS/37_PREVIEW_MAIN_RELEASE_VERIFICATION.md`를 따른다.

## 2026-10-22 · 남은 프런트 이슈와 릴리스 준비

흐름: 종료 예약 열기 → 읽기 전용, 중복 예약 → 입력 보존/객실 재선택, 과거 승인·미종료 배정 → 이력/관리자 처리 필요. Browser plugin not available로 Playwright Chromium 151.0.7922.34, `http://127.0.0.1:4177`, 360/390/768/1440px에서 검증했다. 모든 업무 API는 합성 fixture이며 운영 쓰기 없음.

| 확인 | 결과 |
| --- | --- |
| 예약 #168/#170 | PASS · 취소/체크아웃 완료는 bookability 0회·명령 없음. 사전 겹침/생성409 뒤 기간·인원·고객 이름/모달 DOM 유지, 안내 확인 뒤 객실 포커스, 다른 객실 재시도. 503은 기존 같은 key 결과 확인 유지 |
| 사진 #188/#189 | PASS · 5MiB -1/정확히/+1, 미지원 MIME. 거부 입력 업로드 0회·안전한 용량/형식·미전송 문구. 정상 입력 bytes, 서버 오류/requestId, accepted/null snapshot·수동 같은 key/Blob/item·직렬 큐 회귀 |
| 메이드 #202 | PASS · 같은 과거 날짜 approved+scheduled, 승인 이력 cleaning-history 상세, 수행 photo-slots/submissions 0회·시작/업로드/제출 버튼 없음. 객실별 403/409/410/503이 목록을 대체하지 않음 |
| 구조 #194 | PASS · 같은 scope 중복 함수 26종 제거, 정적 재발 차단. demo 유지, live 직접 URL·새로고침·Back/Forward·역할 가드·0건/오류 분리 |
| UI 품질 | PASS · 페이지 식별·의미 있는 렌더·오류 overlay 없음·가로 넘침 없음, 44px 주 버튼/이름·키보드·포커스/모달·사진 확대/Back·app warning/error 및 page error 없음. 의도된 HTTP 오류 fixture 제외 |
| 계약 #142 | PASS · npm ci·결정적 생성·154/166·34 CAS·20 cursor·필수 Idempotency·error/민감 필드·기존 breaking 회귀. 잘못된 base ref는 실패하며 실제 snapshot 없는 초기 base만 허용 |
| 기존 회귀 | PASS · reservation-bookability, lazy-cleaning, photo-performance (벤치 제외), cleaning-workflow 30그룹, live-navigation, backend-handoff-oct13 |

대표 PNG: `reservation-readonly-oct22-{360,390,768,1440}.png`, `reservation-conflict-oct22-{360,390,768,1440}.png`, `maid-past-readonly-oct22-{360,390,768,1440}.png` (`WIREFRAME/QA/screenshots/`). 기존 같은 역할 카드와 목적지/모달을 비교했다. 중복 예약 알림에 중첩되던 toast는 제거하고 기존 모달 inline alert와 확인 버튼을 사용한다. 과거 판정은 선택 조회일이 아니라 실제 KST 현재일과 비교한다.

한계: 실제 계정 protected GET/물리 PIN·Drive·실사진 업로드·실기기 HEIC/카메라/PWA·운영 p50/p95는 미검증. Preview 배포/원격 CI/main 병합은 이 절 작성 시 대기이며 실제 결과는 후속 기록한다. 정책/이슈별 미완료 범위는 `DOCS/36_FRONTEND_RELEASE_READINESS.md`를 따른다.

## 2026-10-22 · 이슈 후속: 사진 재시도·계획일·PIN Excel 분리

기준 `origin/dev 29bafc9`. 흐름: 관리자 객실 내보내기 → PIN Excel 다운로드/Drive 잠금 → 메이드 사진 실패·동일 요청 재시도 → 오늘·내일 배정·KST 자정. Browser plugin not available로 기존 번들 Playwright Chromium 151.0.7922.34를 사용했다. 로컬 origin `http://127.0.0.1:4177`, 360/390/768/1440px. 업무 API는 합성 fixture로 가로챘으며 실제 PIN·사진·예약·배정·급여는 변경하지 않았다.

| 실제 확인 범위 | 결과 |
| --- | --- |
| 페이지·품질 | PASS · 페이지 식별, 의미 있는 화면, 오류 overlay 없음, 가로 넘침 없음. 의도한 HTTP 오류 fixture 외 app console warning/error·page error 없음 |
| PIN 사용 조건 | PASS · export만 켠 관리자에서 Excel 활성/Drive 비활성 및 준비 사유 표시. 직접 preview/apply 0건. maid/developer와 모든 flag OFF의 직접 export/import 0건 |
| Excel 내용·오류 | PASS · 다운로드 파일을 openpyxl로 열어 `시트 1`, B/C열, 문자열, 앞자리 0, 6자리 보존 확인. 중복 클릭 1요청, 403·잘못된 workbook에서 다운로드 0건, 실패 뒤 재시도 활성화 |
| 다운로드 경합 | PASS · 모달 이탈·세션 교체 뒤 늦은 응답으로 다운로드하지 않음. 이전 세대의 finally가 새 세대의 진행 잠금을 풀지 않으며 새 세대만 다운로드 |
| PIN 기존 계약 | PASS · 서버의 현재 long_stay로만 직접 4/6자리 허용, 5자리 거절, 일반/자동 생성 4자리. 명시 조회·원문 제거·권한 회귀, synthetic PIN/token의 URL/history/storage/console 노출 없음 |
| 사진 오류 구분 | PASS · IN_FLIGHT는 서버 처리 중, provider/quota 조회 503은 저장소 연결 안내. quota 초과·lease 한도·terminal은 재시도 버튼과 직접 실행 차단, 문의 번호 표시. provider 원문 미표시 |
| 사진 재시도 | PASS · 자동 재시도 0건. 수동 중복 클릭에도 같은 item/경로/key/hash로 1개씩 전송, 실패한 사진과 대기 사진 보존. accepted·미완료 operation·응답 유실·snapshot null/불일치/조회 실패 회귀 |
| 계획일·자정 | PASS · 주/월/연말 경계, 이전 날짜 초안 명령 차단, 선택일 availability/change body, 원 날짜/담당/별도 target ID 보존, 느린 이전 응답 폐기. 업로드 큐·명시 조회일 보존 |
| 설정·빌드 | PASS · production/preview/로컬 serve의 기본값 일치, plan/export true·Drive false, 환경 우선순위·rollback·demo 격리. PWA shell 캐시·민감 경로 제외, worker `2026-10-22-1` |
| 키보드·목적지 | PASS · 44px PIN 주 버튼, 접근성 이름, 모달 Tab/Escape, 기존 CSV/xlsx/앱→Drive 버튼 label/action 동일. 기존 내비게이션·사진 확대·Back/Forward·포커스 회귀 |
| 기존 업무 | PASS · 청소 30그룹, 앱 내부 이동·다른 객실 명령 중 순차 큐·동일 key, 필요 시 상세/보이는 사진 우선 조회, 가능일 일괄/송금 표시 batch·금액 검증·역할 가드 |
| 운영 읽기 | PASS · health 200, OpenAPI 154 paths/166 operations, 공개키 검증·로컬 origin CORS. generated cleaning 타입 검사 및 전체 타입 재생성 결과 byte 일치 |

초기 검사 실패는 실제로 보완했다. API 검사의 과거 고정 150/162를 배포 계약 154/166으로 갱신했고, serve/build 설정 비교 fixture에 기존 serve 필수값인 sessionPersistence를 명시한 뒤 통과했다. 공개 Swagger는 여전히 151/163이므로 생성기를 고정 운영 OpenAPI로 연결했다. 일부 사진 오류 코드의 generated enum 누락은 임의 수정하지 않고 [최신 인계](../DOCS/35_FRONTEND_OCT22_ISSUE_FOLLOWUP.md)에 정확히 남겼다.

검사: `check-workspace.mjs`, `check-pwa.mjs`, `check-photo-rollout.mjs`, `check-api-integration.mjs`, `generate-cleaning-client.mjs --production --check`, `check-backend-handoff-oct13.mjs`, `RMS_QA_SKIP_BENCH=1 check-photo-performance.mjs`, `check-photo-queue-handoff.mjs`, `check-cleaning-workflow.mjs`, `check-live-navigation.mjs`, `check-lazy-cleaning.mjs`, `check-data-performance.mjs`, `check-operational-api.mjs`, `git diff --check`. 브라우저 스크립트는 `node scripts/<이름>`으로 실행한다. 전체 타입은 `openapi-typescript@7.13.0`으로 운영 OpenAPI를 다시 생성해 비교했다.

대표 PNG는 전부 합성 QA 자료이며 390/1440px를 육안 대조했다. 기준 소스와 같은 역할·fixture·뷰포트를 사용했다. 내보내기는 기존 모달 아래에 PIN 동작만 추가하고 기존 버튼 목적을 보존했으며, 사진은 같은 카드에서 실패 문구·재시도 명칭만 바뀐다. 과거 회귀가 덮어쓴 기존 PNG는 복원하고 처음부터 있던 사용자 미추적 PNG는 보존했다.

- `QA/screenshots/backend-handoff-pin-export-before-{390,1440}.png`
- `QA/screenshots/backend-handoff-pin-export-only-{360,390,768,1440}.png`
- `QA/screenshots/photo-recovery-oct22-before-390.png`
- `QA/screenshots/photo-recovery-oct22-{360,390,768,1440}.png`

NOT RUN: 운영/Preview 배포·환경변수 변경, 실제 PIN Excel/Drive·물리 도어락 변경·신규 업무 쓰기, 서버 자정 SQL 실증, iOS/Android 카메라/갤러리·실제 HEIC·저속망·설치 앱 Back·OS 종료. 사진 이번 검사에서는 성능 benchmark를 생략했으며, 기존 data-performance의 합성 표본은 운영 체감 개선율로 해석하지 않는다. Drive 가져오기는 backend #463과 물리 확인 pinVersion 경로가 해결될 때까지 잠근다. 관련 이슈의 실제 업무 UAT 항목은 완료로 닫지 않는다.

## 2026-10-13 백엔드 추가 이슈 검수

기준 dev 795da7e. 흐름: 객실 예약 등록 → 선택 날짜/객실 유지, 진행 중 → 미퇴실 신고 재조회, 청소 배정 → KST 날짜 경계, 관리자 내보내기 → 합성 PIN preview/apply/download. 실제 운영 쓰기는 하지 않았다.

- PASS `check-backend-handoff-oct13.mjs`: LA timezone에서도 KST 당일 16시 전/후 기본 날짜, 명시 미래 날짜, 겹침 시 객실 유지, 느린 preview 중 작성 보존. 객실 변경 후 날짜 유지.
- PASS: 미퇴실 신고 loading/error/stale/empty와 키보드 재조회. AUTH_CONTEXT_UNAVAILABLE은 로그인 후 me 실패/기존 세션 갱신 모두 세션 삭제 없이 재확인.
- PASS: PIN flag OFF 및 maid/developer 요청 0건, 관리자 다운로드 blob을 openpyxl로 열어 시트 1·B/C열·문자열·앞자리 0·6자리 보존 확인. PIN 목록은 화면 미표시. 유실 후 모달 재진입·만료 후 동일 token/key 결과 확인, stale/config/행 오류, 원본 오류 텍스트 미노출, history/storage 원문·token 없음.
- PASS: 서버 현재 long_stay 예약 기준 4/6자리 입력, 5자리 거절, 일반/랜덤 4자리 유지. 실제 도어락 변경 없음.
- PASS: KST 일요일→월요일/월말/연말, 자정 전 초안 명령 차단, 현재 계획일 availability, 이전 날짜 늦은 응답 폐기, 원 serviceDate/담당/별도 target 2건 보존, 고유 행, 업로드 큐/명시 조회일 유지. flag OFF에서는 기존 change body 유지.
- PASS: 기존 `check-reservation-bookability.mjs`, `check-cleaning-workflow.mjs` 30그룹, `check-lazy-cleaning.mjs`, `check-live-navigation.mjs`, `check-photo-queue-handoff.mjs`, `check-live-connections.mjs`. 예약 생성·수정/취소/이동, 버튼 목적지, 접힘/필요 시 조회, 검수/주급/사진·모달 Back/Forward·포커스·권한 회귀. 검수 사진 개수 단언은 비동기 이미지 생성·디코딩 완료 후 확인하도록 안정화하고 재실행 통과.
- 환경: http://127.0.0.1:4177, Playwright Chromium 151.0.7922.34, Browser plugin not available. 360/390/768/1440px 페이지 식별·비어 있지 않은 화면·가로 넘침·접근성 이름·키보드·콘솔 검사. 의도한 HTTP 오류 fixture 외 app warning/error 없음.
- 합성 PNG: `QA/screenshots/backend-handoff-reservation-date-{360,390,768,1440}.png`, `QA/screenshots/backend-handoff-pin-import-{360,390,768,1440}.png`. 390/1440px 육안 확인. 기존 예약 폼과 청소 표의 구조/버튼 유지, 새 PIN 전송은 기존 내보내기 안에 제공. 과거 검사 PNG는 복원하고 사용자 미커밋 PNG는 보존한다.
- PASS: 운영 OpenAPI client `--production --check` 151 paths / 163 operations, PWA cache/보안 검사. worker 2026-10-13-1, 강제 새로고침 없음.
- NOT RUN: 운영 PIN export/import·도어락 변경·신규 예약/배정/사진 쓰기, 실제 모바일·백그라운드 종료 복구. 백엔드 자정 SQL/Drive 검증은 프런트 합성 검증과 별개다. 미배포 계약은 두 flag 기본 false.
- 백엔드 활성화 차단: 가져온 PIN의 물리 확인을 위한 secret-free 최신 pinVersion 조회 경로. [인계](../DOCS/34_BACKEND_OCT13_FRONTEND_HANDOFF.md)에 endpoint/필드를 정리했다.
- PASS: `node scripts/check-workspace.mjs`, `git diff --check`. 정본 감사 문서는 변경하지 않았다.
- Production Ready `dpl_ANcKYiRXTx9Cv8gQky9i6GwSdigS` (`room-management-system-prod-dbgcbxuqx.vercel.app`) → `https://room-management-system-prod.vercel.app/`. live/production/local, photoUploadSnapshot true, assignmentPlanningDate/roomPinTransfer false. 공개 HTML·worker byte 일치.
- Preview Ready `dpl_CY593VBsZtUp8BDFbFMQW8NtW3DV` (`room-management-system-prod-xhwe7un4u.vercel.app`) → `https://room-management-system-prod-preview.vercel.app/`. live/preview/session, 동일 flags. 인증 CLI에서 해당 배포 feedback script만 제외한 HTML과 worker byte 일치. 고정 alias 및 공개 보호 302 유지.
- 앱 소스 commit `221ebfe`. HTML SHA256 `09c990a028ed1f48d127cf676b72e9d9f6ecb8eab675b43f32518a55eea51ee3`, worker SHA256 `5eaa4ea27fe4bf96907c5206f7b42575d25ec7215047317fcefdac4530f8de76`. 후속 commit은 배포·검증 증거 문서뿐이다.
- 운영 인앱 PASS: 전송/작성 대기 없음 확인 → 새로고침·새 버전 적용 → 메이드 로그인 유지 → 10/11 0건 → 날짜 입력 10/13·URL 동기화·2건 모두 접힘 → Back 10/11·0건. console warning/error 없음. 계정 전환, 신규 업로드/삭제/검수 제출, 관리자 운영 쓰기와 사진 원문 캡처는 하지 않았다.

## 2026-10-11 날짜 이동·지연 응답 후속 검수

기준 `dev d3016d1`. 검증 흐름: 내 업무 날짜 선택 → 다른 날짜 → Back/Forward·새로고침 → 같은 날짜의 API 목록 확인. 별도로 업로드 2장을 지연시킨 동안 날짜 변경 → 전송 완료 → Back → 원래 객실 저장본 확인. 운영 쓰기는 하지 않고 기존 API fixture로 전부 가로챘다.

- 재현/수정: 메이드 날짜 링크에 관리자 `assignment-tomorrow` 상태가 적용되어 하루 뒤로 조회하는 회귀를 수정 전 자동 검사로 재현했다. 메이드 날짜 변경 시 URL이 이전 날짜로 남는 문제도 수정했다. 날짜 지우기는 기존 날짜로 복구하며 빈 날짜 API 호출은 하지 않는다.
- PASS: `check-live-navigation.mjs` 직접 링크·URL·Back/Forward·새로고침·빈 입력, 기존 홈 검수/내일 배정 목적지·역할 가드·주급·사진 모달/포커스 회귀.
- PASS: `check-lazy-cleaning.mjs` 날짜 A → B → A의 첫 A 조회를 보류해도 새 A 조회를 별도로 수행. 이전 날짜 카드가 로딩 중 노출되지 않고 이전 상세/사진의 늦은 응답을 폐기한다. 기존 기본 접힘·상세 재시도·화면 근처 이미지·앱 전체 최대 4조회·입력 포커스 보존 유지.
- PASS: `check-photo-queue-handoff.mjs` 날짜를 바꿔도 대기 2장과 원래 assignment/attempt 유지, 순차 전송 후 원래 날짜에 돌아오면 저장한 사진 모두 조회. 기존 다른 객실 조작·추가 선택·실패 슬롯 격리·동일 key 재시도 통과. 서버 저장 완료 전 검수 제출 가드 유지.
- PASS: `check-photo-performance.mjs` 비벤치 회귀(snapshot/null/불일치/유실/409/미완료 operation·같은 key/bytes·추가 선택/20장 한도·메모리 URL). `check-cleaning-workflow.mjs` 30그룹 통과. 서버 계약·업로드 동시성·보존 기간은 변경하지 않는다.
- 환경: `http://127.0.0.1:4177`, Playwright/Chromium 151.0.7922.34. Browser plugin not available; 배포 읽기 검수는 기존 인앱 제어 도구 사용. 360/390/768/1440px 넘침 없음, 페이지 식별/비어 있지 않은 화면/키보드/접근성 이름/44px/모달/Back·포커스/console warning/error 검사 통과.
- 대표 합성 증거: `QA/screenshots/maid-date-return-{360,390,768,1440}.png`. 기존 접힌 객실 카드·날짜 입력·버튼 구조는 그대로이며 날짜와 데이터 범위만 수정했다. 사용자 미커밋 PNG는 보존하고 기존 회귀가 다시 생성한 과거 PNG는 복원한다.
- PASS 모바일 제한 조건: `RMS_QA_MOBILE_EMULATION=true node scripts/check-lazy-cleaning.mjs`로 터치 탭·기기 배율 2·CPU 4배 감속·API 응답별 250ms 추가 지연을 적용해 동일 회귀를 통과했다. 지연 응답은 route fixture이며 실제 통신 대역폭/통신 단절을 모사한 결과나 실기기 성능 수치로 해석하지 않는다.
- PASS: `node scripts/check-workspace.mjs`, `node scripts/check-pwa.mjs`, `git diff --check`. 390/1440px 대표 PNG 육안 확인. 정본 감사 문서는 변경하지 않았다.
- NOT RUN: 실제 iOS/Android 갤러리·HEIC 20장·저속 통신망·OS 백그라운드/앱 종료 후 복구·새 운영 사진 업로드/삭제/제출. 앱 내부 이동 중 전송 유지와 새로고침/로그아웃/앱 종료 후 전송 보장은 별개이며 후자는 제공하지 않는다.
- 백엔드 최신 이슈 #206의 v0.9.4/API45 1차 종료 인계에 변경 없음 확인. 이번 수정은 프런트 날짜/조회 범위 처리이며 새 endpoint·DB·권한 변경 요청은 없다. Worker `2026-10-11-1`, 강제 새로고침 없음.
- Production Ready `dpl_7oG699U1grqE4HivJrrhuz8tTKw6` (`room-management-system-prod-oz5a8g3f7.vercel.app`) → `https://room-management-system-prod.vercel.app/`. live/production/local, snapshot true, 공개 HTML·worker byte 일치.
- Preview Ready `dpl_EhNhMEt7eMANoVZXV2N8TiCsmcBe` (`room-management-system-prod-du860cpvp.vercel.app`) → `https://room-management-system-prod-preview.vercel.app/`. live/preview/session, snapshot true, 인증 CLI에서 해당 배포 feedback script만 제외한 HTML과 worker byte 일치. 첫 인증 호출은 scope 누락으로 보호 응답을 받았고 명시적 팀 scope로 확인했다. 고정 alias 및 공개 보호 302 유지.
- 앱 소스 commit `f1491e0`. HTML SHA256 `c309e79e948e8f167349d522674e7a23ad0ba2f611e129f8506202ea4ffef864`, worker SHA256 `189491346517dea28c17ca44f14535f12538066ffa5411680d2d419fd42b646d`. 후속 commit은 배포 증거 문서뿐이다.
- 운영 인앱 PASS: 전송/작성/모달 대기 없음 확인 → 일반 새로고침·새 버전 적용 → 10/11 업무 2건 → 날짜 입력으로 10/10 선택 시 URL 동기화·0건 → Back 10/11·2건/모두 접힘 → Forward 10/10 → 새로고침 후 10/10·0건 유지 → 10/11 복귀. console warning/error 없음. 운영 신규 업로드·삭제·검수 제출 및 사진 원문 캡처/로그 없음.

## 2026-10-10 기본 접힘·필요 시 상세 조회

기준 `dev 82bc340`. 검증 흐름: 내 업무 진입 → 접힌 객실 목록 먼저 표시 → 객실 펼치기 → 해당 상세와 화면 근처 사진만 조회 → 다른 객실 명령/업로드 → 확대·뒤로가기. 기존 UI의 기본 접힘과 조회 시점만 변경하며 업무 쓰기는 전부 합성 fixture로 가로챘다.

- PASS: `check-lazy-cleaning.mjs`. 느린 수행 상태 전에 첫 목록 표시, 기본 모두 접힘, 닫힌 객실 상세/이미지 요청 0건, 요청 중 접기/재열기, 15초 신선도·중복 요청 병합, 객실별 실패/재시도, 명령 후 해당 객실 GET 3개만 수행. 촛불/추가 특이사항 지연이 사진 표시를 막지 않음.
- PASS: 화면 위아래 300px 안쪽부터 메이드 사진 조회. 20장 중 초기 6장만 요청한 fixture 확인. 두 객실을 함께 펼쳐도 인증 사진 GET 최대 4개, 개별 실패 재시도, 보관 만료 metadata 반영 시 메모리 URL 해제/확대 제거. 날짜·인증 변경의 늦은 응답 폐기.
- PASS: 홈 검수/배정, 관리자 근무표, 데모 메이드 가능일·주급 상세 기본 접힘. 명시적으로 펼친 상태는 재렌더링에서 유지. 근무표 데이터는 요약/담당 선택/저장 검증에도 필요하므로 기본 조회 유지. 기존에 접히지 않던 화면은 새 패널로 바꾸지 않음.
- PASS: `check-photo-queue-handoff.mjs`, `check-cleaning-workflow.mjs` 30그룹, `check-maid-photo-history-fixes.mjs`, `check-live-navigation.mjs`. 전송 중 다른 객실 시작·완료·추가 선택·이동, 입력 DOM/포커스/선택 영역, 동일 key/bytes 재시도, 검수 제출 가드, PIN/역할/촛불/이력/확대/Back/Forward 유지. 새 부분 조회에 맞춰 경합 검사는 명시적 전체 조회와 업로드를 겹쳐 검증한다.
- PASS: `check-photo-performance.mjs` 1/5/20장 및 실패 회귀. snapshot/null/불일치·accepted 후 확인 실패·응답 유실·409·미완료 operation·HEIC fallback·한도·추가 선택·URL 수명·로그아웃. 업로드 최대 1개 유지. `check-data-performance.mjs`의 근무표/주급 묶음/홈 점진 표시 회귀 통과.
- 합성 비교: 같은 3객실/조회 지연을 적용한 기존 `82bc340`은 첫 카드 1311ms, 변경 후 199ms. 해당 첫 진입 총 요청 25 → 5개, 상세/이미지 요청 20 → 0개. 단일 로컬 표본이며 서버 전송·실기기 속도 개선율이나 p50/p95로 해석하지 않는다. 재현: `RMS_QA_BASELINE=82bc340 node scripts/check-lazy-cleaning.mjs`.
- 환경: 로컬 `http://127.0.0.1:4177`, 기존 Playwright/Chromium 151.0.7922.34. Browser plugin not available; 운영 읽기 전용 확인에는 기존 인앱 제어 도구를 사용한다. 360/390/768/1440px 가로 넘침 없음, 비어 있지 않은 화면, 키보드 Enter/Space/사진 Back·포커스 복귀, 접근성 이름/44px 객실 토글, console warning/error 및 page error 없음.
- 증거: `QA/screenshots/lazy-cleaning-collapsed-{360,390,768,1440}.png`, `QA/screenshots/lazy-cleaning-expanded-{360,390,768,1440}.png`. QA 가상 객실/사진만 기록. 모바일 접힘·데스크톱 펼침 PNG를 육안 확인했고 기존 카드/버튼 구조를 유지한다. 과거 회귀 PNG는 복원하며 사용자 미커밋 PNG는 보존한다.
- 백엔드 최신 인계 v0.9.4/API45의 기존 JSON/snapshot/null/CAS/순차 큐 계약과 호환한다. 신규 DB/Drive/권한/보존 변경 없음. `check-workspace.mjs`, `check-pwa.mjs`, `git diff --check` 통과. worker는 `2026-10-10-4`이며 강제 새로고침은 추가하지 않는다.
- NOT RUN: 새 운영 업로드/제출/삭제, 실제 iOS/Android·갤러리·HEIC·20장·저속망·OS 백그라운드/종료 후 복구. 기존 사진 조회와 새 전송 실측을 구분한다. 앱 내부 이동 중 전송은 계속되지만 새로고침·로그아웃·앱 종료 후 전송 보장은 없다.
- 최종 추가 PASS: 늦은 `loadLiveViewData` 완료가 다른 객실의 작성 중 입력 DOM·내용·포커스를 유지하는 회귀를 보강했다. 보관 만료된 content는 메모리에서 해제하고 확대를 제거한다.
- 2026-10-11 KST Production `dpl_DrgNpkuSHwKSLuf3ybJKGUY5uDPv` (`room-management-system-prod-20hlu4he1.vercel.app`) → `https://room-management-system-prod.vercel.app/`: Ready·고정 alias, live/production/local, snapshot true, HTML·worker byte 일치.
- Preview `dpl_HkLGqmAumCvjufBoH2YwYkunSUsb` (`room-management-system-prod-gyiczc5w0.vercel.app`) → `https://room-management-system-prod-preview.vercel.app/`: 인증 CLI로 live/preview/session, snapshot true. 해당 배포 feedback script 하나만 제외한 HTML과 worker byte 일치. 고정 alias 및 기존 공개 보호 302 유지.
- HTML SHA256 `4efe5de23b4e87705d5251106c42a0ea31fa05cdfac0e33508ba5165bf759009`, worker `2026-10-10-4` / SHA256 `92aaba7f98eae708e30dcb74990c48a22340e13c202cba2785ded6a5ad29d2a3`. 앱 소스 commit `830555a`이며 후속 변경은 배포 증거 문서만이다.
- 운영 인앱 PASS: 전송·작성 대기 없음 확인 후 새로고침/새 버전 적용. 한국시간 자정 경과로 10/10 조회는 빈 상태, 10/11 조회는 본인 통보 업무 2건을 모두 닫힌 상태로 표시. 한 객실 펼침 → 상세 로딩 → 화면 근처로 스크롤 → 기존 사진 12장 디코딩 → Enter 확대 → 브라우저 Back → 원 사진 버튼 포커스 복귀 확인. console warning/error 없음. 두 객실을 다시 닫고 10/11 내 업무 화면을 남겼다. 원문 사진/인증정보는 캡처·로그·문서에 저장하지 않았고 신규 업로드/삭제/검수 제출도 하지 않았다.

## 2026-10-10 사진 전송 중 업무 전환

기준 `dev 43db494`. 검증 흐름: 객실 A 사진 선택 → 전송 대기 즉시 표시 → 객실 B 시작/현장 완료·추가 사진 선택 → 더보기로 이동 → 양쪽 사진 저장 확인 → 내 업무 복귀. 쓰기는 전부 합성 fixture로 가로챘으며 운영 사진·검수 상태는 변경하지 않았다.

- 재현/수정: 변경 전 HTML에서 객실 B 명령의 늦은 조회가 A의 새 사진 1장을 0장으로 표시하는 경합을 재현했다. 같은 수행/배정/slot의 더 최신 서버 revision만 보존하며 새 삭제·동일 revision 보존 metadata·담당 변경을 무시하지 않는다.
- PASS: `check-photo-queue-handoff.mjs`. 다른 객실 시작/현장 완료, 양쪽 4장 연속 추가, 이동 후 계속 전송, 실패 슬롯 격리와 동일 key 재시도, 전송/확인 중 검수 제출 버튼·명령 차단, 완료 후 버튼 활성화. 전송 완료 때 다른 객실 메모 DOM·내용·focus·selection 유지. 동시 업로드 최대 1개.
- PASS: `check-photo-performance.mjs` 전체 1/5/20장 합성 비교 및 실패 6그룹. 순차 CAS·snapshot/null/불일치·accepted 후 조회 실패·유실·409·미완료 operation·같은 key/bytes·HEIC 불가 fallback·추가 선택/20장 초과·이동/로그아웃·메모리 URL·보이는 사진 우선 조회·키보드 확대/Escape/포커스 유지. 이번 현재/snapshot 경로의 큐 시작·완료 전체 화면 렌더는 0회. 운영 시간 개선율 아님.
- PASS: `check-live-navigation.mjs`, `check-maid-photo-history-fixes.mjs`. 목적 화면/Back/Forward/역할 가드·이력/확대·촛불/제출 회귀. 청소 전체 검사에서 이전 구역형 장수 표시의 부분 갱신 누락을 발견해 함께 수정했다.
- 360/390/768/1440px 가로 넘침 없음, 페이지 식별·비어 있지 않은 화면·오류 overlay 없음·console warning/error 및 page error 없음. 기존 Playwright/Chromium 151.0.7922.34, 로컬 `http://127.0.0.1:4177`; Browser plugin not available. 기존 인앱 검수 도구는 배포 읽기 전용 검수에 사용한다.
- 평상시 390px 기존/수정 PNG는 byte 동일. 변화는 선택 직후 toast와 기존 상단 연결 영역의 전송/확인 장수이며 카드·버튼 목적은 유지한다. 대표 모바일/데스크톱 PNG를 육안 확인했다.
- 증거: `QA/screenshots/photo-queue-idle-{before,after}-390.png`, `QA/screenshots/photo-queue-handoff-{360,390,768,1440}.png`. 전부 QA 가상 객실/사진이다.
- NOT RUN: 이번 변경 뒤 운영 추가 업로드/삭제/검수 제출, 실제 iOS/Android 갤러리·HEIC·20장·저속망·OS 앱 전환/종료. 새로고침/로그아웃/앱 종료 후 전송 완료를 보장하지 않는다. 서버 DB/Drive 성능 개선은 별도 작업이다.
- 최종 PASS: `check-cleaning-workflow.mjs` 30그룹, 최종 수정 뒤 사진 비성능 회귀 재실행, `check-workspace.mjs`, `check-pwa.mjs`, `git diff --check`. 기존 회귀가 생성한 과거 PNG는 복원하고 신규 증거만 기록했다. 사용자 미커밋 PNG는 변경하지 않았다.
- Production `dpl_A9jhRihUFn3uXHvkj2RnGhBBRew3` (`room-management-system-prod-2ibrx4u0k.vercel.app`) → `https://room-management-system-prod.vercel.app/`: Ready 및 고정 alias, live/production/local, snapshot true, HTML/worker byte 일치 확인.
- Preview `dpl_FvM93Fs7zykKs4tsBAtbnVgAg1X6` (`room-management-system-prod-dwne1qert.vercel.app`) → `https://room-management-system-prod-preview.vercel.app/`: 인증 CLI로 live/preview/session, snapshot true, HTML의 해당 배포 feedback script 하나만 제외하고 byte 일치, worker 일치. 기존 공개 보호 302 유지.
- HTML SHA256 `0fd8eb56e1554b892aad06450fc239fee4c0d82c65013a1d1241571a4cd43343`. Worker `2026-10-10-3` / SHA256 `03e1d0904c395fb27971cc81d4f4f874b20ff7e2598d0c0dc3bfde7c76ad68a2`. 자동 강제 새로고침은 추가하지 않았다.
- 운영 인앱 PASS: 전송/작성 대기 없음 확인 후 일반 새로고침, 신규 상태 표시 DOM 탑재, 기존 사진 6장 디코딩, Enter 확대, Back과 원래 버튼 포커스 복귀, console warning/error 없음. 더보기의 새 버전 적용으로 대기 worker를 반영했다. 실제 사진 원문은 캡처/로그/문서에 기록하지 않았다.

## 2026-10-10 사진 snapshot 운영·프리뷰 전체 적용

사용자의 명시적 전체 적용 지시, 기준 `dev 91ec7dd`. 앱 HTML/CSS/JS와 worker는 변경하지 않고 빌더 기본값, 환경 예시, Vercel Production·Preview 환경값을 true로 바꾸고 양 채널을 재배포했다. 아래 UAT 당시 false 기록은 역사적 checkpoint이며 현재 전역 설정은 true다. 서버 DB·Drive 최적화는 별도 작업이다.

- PASS: `check-photo-rollout.mjs` 격리 fixture에서 양 채널 기본 true, 명시적 false 롤백, 로컬 환경/프로세스 환경 우선순위, demo 설정 분리. 실제 credential·운영 API 쓰기 없음.
- PASS: `check-photo-performance.mjs` 전체 1/5/20장 비교 및 6그룹. snapshot/null/불일치/accepted 후 GET 실패/응답 유실/409/미완료 operation/동일 key·bytes, HEIC 불가 fallback, 추가 선택/20장 초과, 이동·로그아웃·메모리 URL, 최대 4조회·확대·키보드·포커스. 360/390/768/1440px 넘침 없음. 합성 snapshot 경로의 슬롯 GET은 각 선택 배치 1회로 20장도 21회에서 1회다. 실제 운영 속도 개선율로 해석하지 않는다.
- PASS: `check-cleaning-workflow.mjs` 30그룹, `check-workspace.mjs`, `generate-cleaning-client.mjs --production --check`, `git diff --check`. 최신 공개 계약 151 paths/163 operations 확인. 사진 검증·제출·권한·CAS·순차 큐 계약 유지.
- 합성 회귀: 기존 Playwright/Chromium 151.0.7922.34, `http://127.0.0.1:4177`. Browser plugin not available; 실제 운영 화면 검수에는 사용자가 요청한 인앱 브라우저 제어 도구를 사용했다. 합성 업무 mutation은 전부 fixture로 가로챘다. UI 소스 변경이 없어 기존 캡처를 새 결과로 덮어쓰지 않았다.
- Production: `dpl_6ETg12p2mjZQ3Kse8eBMyvQs8v1n`, `room-management-system-prod-ajhkp1n87.vercel.app` → `https://room-management-system-prod.vercel.app/`. 공개 runtime live/production/local, snapshot true. HTML/worker byte 일치.
- Preview: `dpl_AbqkYLb5GSzRPraMnULknm599fQc`, `room-management-system-prod-75rjivpk9.vercel.app` → `https://room-management-system-prod-preview.vercel.app/`. 인증 CLI로 runtime live/preview/session, snapshot true. HTML은 정확한 Vercel feedback script 하나만 제외하고 일치, worker byte 일치. 고정 alias 재확인과 기존 공개 보호 302 유지.
- HTML SHA256 `26ab0aa9909a8ed1e79fea43f6e5df7cf2ef48d0eaabd0589f24eaa5bbb3b214`, worker `2026-10-10-2` / SHA256 `4876161825cb213fcc385e1fc0daa50bd002f47a091762e896b9e7930215a5fe`. runtime은 캐시하지 않으므로 새 앱 문서에서 새 값을 읽는다. 전송 중인 메모리 큐를 끊는 강제 갱신은 추가하지 않았다.
- PASS: 배포 후 운영 인앱 일반 새로고침 → 내 업무 → 기존 사진 6장 모두 디코딩 → 확대 → Back → 원 사진 버튼 포커스. 정확한 URL/제목, 비어 있지 않은 화면, 오류 overlay 없음, console warning/error 없음. 개인정보·실제 사진 원문 캡처는 저장소에 기록하지 않았다.
- NOT RUN: 이번 배포 뒤 새 운영 업로드/검수 제출/삭제. 같은 HTML·snapshot true의 정상 쓰기는 직전 지정 계정 5+1장 UAT로 확인했고 재실행하지 않았다. 실제 iOS/Android·HEIC·20장·저속망·실제 null/409/응답 유실은 여전히 미실행이다.

롤백: 양 채널 환경값을 false로 저장하고 `RMS_PHOTO_UPLOAD_SNAPSHOT=false`로 재빌드·배포한 뒤 runtime 값을 확인한다. 환경값 변경만으로 정적 배포가 갱신되지 않는다. 사용 중 문서는 업로드 종료 후 새로 열어야 한다. 상세는 `DOCS/32_PHOTO_PERFORMANCE_INTEGRATION.md`를 따른다.

## 2026-10-10 지정 계정 사진 업로드 UAT

사용자 지정 계정/객실, 운영 URL `https://room-management-system-prod.vercel.app/`, 인앱 브라우저 제어 도구. 운영 HTML SHA256은 아래 v0.9.3 배포 및 `dev 7f04adc` 소스와 동일했다. 코드·전체 배포 설정을 바꾸지 않고 현재 탭 runtime 응답의 snapshot 옵션만 일회성 true로 적용했다. 사용자가 5장 다중 선택 후 1장을 직접 추가했고, 일시 timing 관찰은 원문·이름·인증값·업무 ID 없이 시간/bytes/status/헤더만 메모리에 기록한 뒤 제거했다.

- PASS: 6개 upload POST `includePhotoSlots=true`/200, 6장 등록 완료. 각 선택 배치 시작 슬롯 GET 1회 뒤 업로드 간/직후 GET 없이 유효 snapshot 반영.
- PASS: 다른 화면에서 내 업무로 복귀 후 인증 content GET 6건/200, 6장 모두 `complete && naturalWidth > 0`. 저장본 긴 변 1280px, 확대 및 Escape/브라우저 Back, 사진 유지와 포커스 복귀. 확대 닫기 때 추가 content GET 없음.
- PASS: 일시 계측 제거 및 일반 설정 새로고침 후에도 6장 모두 디코딩 완료.
- PASS: 추가 1장 성공 응답의 `Server-Timing`과 `Cache-Control: no-store`를 브라우저 JS에서 읽음. 검수 요청 제출/승인/사진 삭제는 실행하지 않음.
- 첫 5장 요청 10.703/6.654/6.442/6.141/5.935초. POST 시작~마지막 완료 35.893초, 선행 슬롯 GET 포함 37.503초. POST 사이 공백 합계 약 18ms. 파일 선택·준비/전체 렌더 시간 또는 OFF 대비 개선율로 해석하지 않음.
- 추가 1장 493,071 bytes/약 10.58초. 서버 timing(ms): DB 4128.2, Drive 4491.5, body 9.9, decoder init 140.2, decode 489.3, photo total 9263.8, API total 9851.5. 합계는 포함 관계이며 중복 합산하지 않음.
- 6장 재조회는 최대 4동시, 개별 요청 2.156~2.443초, 첫 응답 2.156초/전체 약 4.647초. 서버 Drive 1.253~1.514초, DB 48.4~90.3ms. 실제 운영 표본 1회이며 cold/warm 평균·모바일 벤치마크가 아님.
- NOT RUN: 실제 iOS/Android 갤러리·HEIC·20장·저속망, 실제 null/409/응답 유실 복구. 기존 fixture와 구분하고 운영 장애를 유발하지 않음. 이번 확인은 기존 인앱 viewport만 사용했으며 4개 반응형 폭 재검증은 하지 않음.
- 사진 원문이 있는 화면은 저장소 QA 캡처에 남기지 않았다. 정상 UAT 통과와 체감 속도 개선 완료를 구분한다. 전체 운영/프리뷰 snapshot 옵션은 false이며 배포를 변경하지 않았다.

결과: [프런트 #206](https://github.com/makee-ham/room-management-system/issues/206#issuecomment-6095868309), [백엔드 #411](https://github.com/wrongstory/room-management-system-backend/issues/411#issuecomment-6095870502). DB 세부 왕복/잠금/확정 및 Drive 세부 단계의 최적화, 작은 비공개 썸네일, 안전한 병렬 계약을 후속 요청했다. 최신 인계는 `DOCS/32_PHOTO_PERFORMANCE_INTEGRATION.md`를 따른다. 아래 이전 checkpoint의 사진 UAT 미실행 표시는 이 정상 경로 범위에서 갱신한다.

## 2026-10-10 백엔드 v0.9.3 묶음 조회 연결

기준 `dev e2b95d8`. 백엔드 최신 #207 인계와 release `72771b5`의 batch/가능일 완전성/공통 timing 문서를 확인했다. 공개 health 200, 운영/게시 OpenAPI paths/components 동일, 151 paths/163 operations 및 CSV 문자열 계약 검사·타입 재생성 PASS. 기존 후보 문서의 미배포 상태는 이 checkpoint로 대체한다. SQL/운영 DB 변경 없음.

주급 목록 첫 페이지는 계속 즉시 표시하고, 송금 표시는 도착한 페이지 최대 10명씩 조회한다. 한 묶음 전체를 검증한 뒤 반영한다. `404 ROUTE_NOT_FOUND`만 기존 단건 3병렬로 fallback하며 401/403/500/업무 404는 오류다. 실패 카드의 명시적 단건 재조회, 토글/CAS/금액 재확인, 세대 폐기를 유지했다. 배정 주 근무표도 활성 메이드별 N회 대신 전체 1회로 조회한다.

### 검증과 수정

- `check-data-performance.mjs` 12그룹 PASS: 0/1/10/20명 CSV·요청 수·페이지별 묶음 1개, 누락/순서/주차/잘못된 marker 전체 거부, 401/403/500/업무 404/route 404 분리, 20명 legacy 경로, 카드별 GET 재조회, 부분 합계 금지, 늦은 묶음·주차·로그아웃·본인 권한, 즉시 상세/Back/summary 충돌, 홈 점진 표시, 가능일 current/변경 요청/후보 500의 오류·재시도·배정 잠금.
- 360px 조회 실패 상태에서 재조회 버튼이 가로 넘침을 일으키는 기존 문제를 발견했다. 재조회 버튼만 다음 줄에 배치해 정상·오류 모두 360/390/768/1440px 넘침 없음, 최소 44px 버튼·키보드 Enter 재시도 확인. 정상 주급 화면은 이전 dev와 390/1440px PNG byte 일치.
- `check-backend-v090.mjs`, `check-operational-api.mjs`, `check-live-connections.mjs`, `check-cleaning-workflow.mjs`, `check-photo-performance.mjs`(이번 실행은 benchmark 제외), `check-live-navigation.mjs`, `check-live-performance.mjs`, `check-maid-photo-history-fixes.mjs` PASS. 송금 on/off·재확인·409, 실제 지급 원장 불변, 사진 1~20장/다중 선택/직렬 큐/null fallback/이력/확대, 촛불/검수/배정/권한/Back을 합성 API로 확인했다.
- 기존 회귀 fixture 4개에 신규 batch 정상 응답을 추가했다. 내비게이션 첫 실행의 미지원 mock 오류는 이를 최신 계약으로 보완한 뒤 재실행해 통과했다. 제품의 오류 검증을 완화하지 않았다.
- Browser plugin not available. 기존 Playwright/Chromium 151.0.7922.34, `http://127.0.0.1:4177`. 페이지 URL/제목·비어 있지 않은 화면·오류 overlay 없음·console warning/error 및 page error 없음. 테스트 요청과 mutation은 전부 가로챈 QA 가상 데이터다.
- 증거: `QA/screenshots/v093-{before,after}-{390,1440}.png`, `v093-error-{360,390,768,1440}.png`. 정상 데스크톱과 모바일 오류 카드 육안 확인. 사용자 PNG와 기존 QA 캡처는 덮어쓰지 않는다.

### 합성 성능

같은 fixture로 각 3회. 목록 첫 페이지 30ms/후속 60ms, 단건 marker 80ms, 묶음은 네트워크 60ms + 3개 병렬 그룹당 20ms를 가정했다. 첫 표시는 카드 DOM 삽입, 전체 표시는 모든 송금 조회 중 표시 종료 뒤다. p95는 3회 중 최댓값이며 운영·실기기 p95나 DB 개선율이 아니다.

| 인원 | 이전 첫 표시 p50/p95 ms | 현재 첫 표시 p50/p95 ms | 이전 전체 p50/p95 ms | 현재 전체 p50/p95 ms | 목록+송금 HTTP 전/후 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1 | 45 / 46 | 41 / 42 | 136 / 137 | 135 / 142 | 2 / 2 |
| 10 | 44 / 46 | 43 / 45 | 398 / 398 | 197 / 204 | 11 / 2 |
| 20 | 44 / 44 | 44 / 44 | 666 / 673 | 352 / 355 | 22 / 4 |

배정 주 가능일 조회도 10명일 때 10→1회다(후보 1회 별도). batch 내부 DB RPC는 여전히 N회이며 같은 DB snapshot이 아니다. 공통 `api_total`은 handler 시간으로만 해석한다. 실제 인증 계정 batch/근무표/사진 성공 UAT, 휴대폰 실기기 성능은 NOT RUN. 사진 snapshot flag는 false 유지하며 지정 대상 정상 UAT 뒤 프런트가 활성화한다. 실제 null 강제 재현 때문에 다른 개발을 막지 않는다. 백엔드 후속과 프런트 후속은 [문서 33](../DOCS/33_DATA_PERFORMANCE_INTEGRATION.md)에서 구분한다.

### 배포와 정적 검사

- `check-workspace.mjs`, `check-pwa.mjs`, `generate-cleaning-client.mjs --production --check`, `git diff --check` PASS. 최종 UX 감사 원문 불변. 게시 OpenAPI SHA256 `110623b8ad92c532d902bb7d8e5a57c6bb8309f65519a4e9b84e384f2ae57f60`.
- 신규 batch 공개 무인증 GET은 `401 MISSING_ACCESS_TOKEN`, 운영 Origin CORS 일치, Server-Timing 없음 확인. 인증 성공·실제 개인정보 조회 검증과 구분한다.
- Production: `https://room-management-system-prod.vercel.app/`, `dpl_8hzYSZUeWTQVtd6QpbQRM7erf8Wd` (`room-management-system-prod-b60dk8r15.vercel.app`). 공개 HTML/worker byte 일치, live/production, snapshot false 확인.
- Preview: `https://room-management-system-prod-preview.vercel.app/`, `dpl_8WumXKV3pZYDYfV7bfiM7jbgjNH3` (`room-management-system-prod-204dap2dm.vercel.app`). 기존 배포 보호 유지. 인증 CLI로 알려진 Vercel feedback script만 제외한 HTML 일치, worker byte 일치, live/preview, snapshot false 확인 후 alias 연결.
- 최종 HTML SHA256 `26ab0aa9909a8ed1e79fea43f6e5df7cf2ef48d0eaabd0589f24eaa5bbb3b214`, worker `2026-10-10-2` / SHA256 `4876161825cb213fcc385e1fc0daa50bd002f47a091762e896b9e7930215a5fe`. 두 채널은 같은 운영 API/DB를 사용한다.
- `check-deployed-visual.mjs` PASS: 실제 배포 HTML의 관리자 6/메이드 4 화면, 4개 폭, 넘침·console/page error 없음. runtime을 demo로 가로챈 시각 검증이며 실계정 UAT가 아니다.

## 2026-10-09 최신 인계 반영과 조회 성능 #207

인계 PR #209를 검사 후 dev `41ac17a`에 병합했다. 백엔드 v0.9.2/main `32c100e`, API 43의 공개 health 200 및 운영/게시 OpenAPI paths/components 동일성을 재확인했다. 게시 SHA256 `b1ab571818063e07964f139fa10a2225f93ba3945a98e303784b4b8bf22a6eff`, 150 paths/162 operations. 아래 이전 #206의 Draft/미배포 기록은 당시 checkpoint이며 최신 상태가 아니다.

사진 nullable/snapshot 타입 재생성 및 생성기 계약 검사 PASS. pending operation의 보존 필드 두 null에 대해 상태 GET 재시도, accepted 후 새 업로드 없음, CAS/동일 key/Blob 회귀 PASS. 실제 인증 사진 성공 응답·Server-Timing UAT는 지정 계정/객실 미확정으로 실행하지 않았고 snapshot flag는 false 유지한다.

`check-data-performance.mjs` 8그룹 PASS: 가능일 일괄/퇴사 제외/행 상한 fallback, 첫 페이지 표시·총액 보류·송금 조회 최대 3건, 부분 실패/중복/cursor 반복, marker 단건 재조회, 즉시 상세/summary mismatch, 상세 중 늦은 목록 응답, 주차 경합/로그아웃/본인 권한, 홈 단계별 표시, 360/390/768/1440px/포커스/Enter/Back/console. 기존 카드를 같은 역할·뷰포트로 비교했으며 정상 완료 상태의 구조·버튼 목적은 동일하다. 차이는 로딩·부분 실패 안내와 카드별 재조회다.

Browser plugin 미제공으로 기존 Playwright/Chromium 151.0.7922.34를 사용했다. 모든 업무 API와 mutation은 합성 fixture로 가로챘다. 주급 최초 카드/전체 표시, 실제 버튼 이동, 페이지 identity/비어 있지 않음/오류 overlay 없음, 가로 넘침과 console warning/error 없음 확인. 정상 모바일·데스크톱 및 부분 오류 PNG를 육안 확인했다.

### 합성 조회 시간

동일 HTTP 지연(목록 30ms/후속 60ms, marker 80ms), `fe09fa7` 대 현재, 각 3회. 첫 표시는 카드 DOM 삽입, 전체 표시는 로드 완료 및 모든 송금 조회 중 표시 종료 뒤 시점이다. p95는 3회 중 최댓값이며 운영/실기기 성능 지표가 아니다. HTTP 수는 주급 목록과 marker 합계다.

| 인원 | 변경 전 첫 표시 p50/p95 ms | 변경 후 첫 표시 p50/p95 ms | 변경 전 전체 p50/p95 ms | 변경 후 전체 p50/p95 ms | 주급 HTTP 전/후 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1 | 132 / 135 | 43 / 44 | 138 / 140 | 139 / 144 | 2 / 2 |
| 10 | 891 / 895 | 44 / 46 | 895 / 898 | 392 / 403 | 11 / 11 |
| 20 | 1834 / 1839 | 44 / 45 | 1841 / 1844 | 656 / 664 | 22 / 22 |

가능일 본 조회 수는 1/10/20명 각각 기존 1/10/20회에서 모두 1회이며 변경 요청 GET 1회는 별도다. 주급 batch API는 아직 운영에 없어 HTTP 수는 유지되고 순차 대기만 줄었다. 원격 row 상한 미실측과 상세 전체 페이지 검증 유지 등 한계는 [문서 33](../DOCS/33_DATA_PERFORMANCE_INTEGRATION.md)을 참고한다.

### 회귀와 증거

- `check-photo-performance.mjs` 전체 비교·6그룹 및 nullable 보강 후 비성능 회귀 PASS. 1/5/20장·4배 CPU·지연·409·유실·취소/이동·로그아웃·HEIC fallback·4개 폭·뷰어/Escape. 실제 codec/휴대폰 통신망은 미검증.
- `check-cleaning-workflow.mjs` 30그룹, `check-live-navigation.mjs` 5그룹, `check-live-connections.mjs` 6그룹, `check-backend-v090.mjs` 5그룹, `check-operational-api.mjs` 8그룹, `check-live-performance.mjs` 12그룹 PASS.
- 기존 테스트의 낡은 가능일 응답 필드와 날짜별 room projection, 예약 생성 뒤 목록 fixture를 현재 API 계약에 맞게 수정했다. 실패를 숨기거나 운영 validation을 완화하지 않았다.
- 대표 캡처: `QA/screenshots/data-performance-{360,390,768,1440}.png`, `data-performance-partial-390.png`. 전부 QA 가상 데이터다. 사용자 제공 `admin-cleaning-toc-390.png`는 수정하지 않았다.
- `check-workspace.mjs`, `check-pwa.mjs`, `generate-cleaning-client.mjs --production --check`, `git diff --check` PASS. 최종 UX 감사 원문은 변경하지 않았다.

### 조회 성능 개선 배포

- Production: `https://room-management-system-prod.vercel.app/`, `dpl_3UPWnUbFy1Mnse4rxD2wcQruDjt6` (`room-management-system-prod-1ncr7gd6u.vercel.app`). 공개 HTML/worker byte 일치, live/production 및 snapshot false 확인.
- Preview: `https://room-management-system-prod-preview.vercel.app/`, `dpl_AvBAiuDcE4uGku2soFQPvWeTJVC3` (`room-management-system-prod-9la1k78gq.vercel.app`). 기존 보호 유지. 인증 CLI로 HTML의 알려진 Vercel feedback script만 제외한 byte 일치, worker byte 일치, live/preview 및 snapshot false 확인 후 alias 연결.
- HTML SHA256 `0f994036e2b017ad7a53a556b59b179f57becaa13088da789059588534c98c24`, worker `2026-10-09-3`. 두 채널은 동일 운영 API/DB를 사용한다.
- `check-deployed-visual.mjs` PASS: 배포 HTML의 관리자 6/메이드 4 화면, 360/390/768/1440px, 가로 넘침·console warning/error·page error 없음. runtime을 demo로 가로챈 시각 검사이며 운영 로그인/쓰기 UAT가 아니다.

## 2026-10-09 사진 성능 이슈 #206

프런트 `dev` `314f0d7` 기준. 백엔드 #412의 `5630b62` 계약을 확인했고 Draft/운영 미배포라 `photoUploadSnapshot=false`로 배포한다. 활성화 조건은 [문서 32](../DOCS/32_PHOTO_PERFORMANCE_INTEGRATION.md)에 있다. 기존 청소 섹션·버튼 순서와 1~20장 다중 선택을 유지했고 대기 미리보기·누적 진행률·개별 재시도만 기존 사진 영역에 추가했다.

검증 흐름: 메이드 내 업무 → 갤러리 다중 선택 → 즉시 미리보기/다음 사진 준비 → 순차 전송/verified 확인 → 청소 이력 사진 조회 → 확대/Escape/복귀. 기존 `314f0d7`과 동일 역할·데이터·폭에서 비교했다. 표시는 색뿐 아니라 대기/업로드/확인 필요/등록 완료 문구로 구분한다.

| 검사 | 결과 |
| --- | --- |
| `check-photo-performance.mjs` | PASS · 1/5/20장 × 기존/현재/snapshot 9개 성능 fixture와 오류/이동/로그아웃/개별 재시도/추가 선택/HEIC fallback/표시 우선순위/키보드 6그룹 |
| `check-cleaning-workflow.mjs` | PASS · 30그룹 · 기존 배정/청소/검수/PIN/20장/폭탄방/구형 슬롯/전역 순차 큐 |
| `check-maid-photo-history-fixes.mjs` | PASS · 6그룹 · 계정 권한/현장 완료/촛불 초안/7일 이력/사진 확대/늦은 응답 |
| `check-live-navigation.mjs` | PASS · 5그룹 · 목적지/날짜/역할/Back/Forward/Blob 수명 |
| `check-backend-v090.mjs` | PASS · 5그룹 · 최신 객실/주급/제출 후 촛불·특이사항 |
| `check-live-connections.mjs` | PASS · 6그룹 · 계정/객실/카탈로그/알림 권한 |
| 정적 검사 | `check-workspace.mjs`, `check-pwa.mjs`, `git diff --check` PASS |

Browser plugin 미제공으로 Playwright/Chromium 151.0.7922.34 사용. `http://127.0.0.1:4177`에서 360/390/768/1440px 가로 넘침·접근성 이름·페이지 식별/비어 있지 않음·오류 overlay 없음·console warning/error 및 page error 없음, 실제 버튼과 키보드 확대/Escape/포커스 복귀를 검증했다. 모든 업무 API 쓰기는 합성 fixture이며 실제 운영 쓰기는 하지 않았다.

### 합성 성능 측정

CPU 4배 감속, 사진 준비 80ms/POST 140ms/metadata GET 60ms 지연. 같은 합성 JPEG를 사용한 단일 실행값이며 운영 스마트폰/Drive 속도 개선율이 아니다. 최초/전체 표시는 이미지 디코딩(`complete && naturalWidth > 0`)까지 확인한다. 기존 압축과 확인 후 메모리 미리보기 재사용은 비교 전후 모두 존재한다.

| 사진 | 버전 | 최초 표시 ms | 업로드 종료 ms | 전체 표시 ms | 슬롯 GET | content GET | 전체 화면 render |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 기존 | 834 | 836 | 837 | 2 | 0 | 2 |
| 1 | 현재/옵션 OFF | 58 | 492 | 500 | 2 | 0 | 2 |
| 1 | 옵션 ON fixture | 55 | 416 | 420 | 1 | 0 | 2 |
| 5 | 기존 | 928 | 1991 | 1995 | 6 | 0 | 6 |
| 5 | 현재/옵션 OFF | 138 | 1420 | 1425 | 6 | 0 | 2 |
| 5 | 옵션 ON fixture | 127 | 1107 | 1115 | 1 | 0 | 2 |
| 20 | 기존 | 1187 | 7663 | 7668 | 21 | 0 | 21 |
| 20 | 현재/옵션 OFF | 429 | 4890 | 4899 | 21 | 0 | 2 |
| 20 | 옵션 ON fixture | 423 | 3636 | 3641 | 1 | 0 | 2 |

20장 이력 content GET에 250ms 지연을 각각 주입한 별도 조회: 최초 표시 277ms, 전체 표시 1349ms, 동시 4개, 초기 상세 외 전체 화면 재생성 0회. 스크롤 후 현재 보이는 사진을 다음 읽기 우선순위로 선택한다. 저장 실패/응답 유실은 동일 key/bytes 재시도, accepted 후 GET 실패와 미완료 operation은 POST 재전송 없이 조회만 재시도하는 것을 확인했다. 20장 정상 전송의 전체 POST 동시는 1개다. 일부 사진 검증 거절 후 새 사진 선택 시에도 남은 큐와 누적 전체 장수가 일치하는 회귀를 추가했다.

대표 합성 PNG: `QA/screenshots/photo-performance-{360,390,768,1440}.png`, `photo-performance-retry-390.png`. 실제 객실 사진은 QA 파일에 저장하지 않았다. 기존 테스트가 재생성한 unrelated PNG는 커밋에서 제외한다. 물리 iOS/Android 갤러리, 실제 HEIC codec, OS 종료/백그라운드, 물리 저속 통신망, 운영 Drive 성능/UAT는 미검증이다.

서비스 워커 `2026-10-09-2`, 앱 HTML SHA-256 `2b7941cbdcb5bde52cdb5a61db80d6be346d728d112909b311b924c7b7f326ed`. 최종 감사 원문은 변경하지 않았다.

### 배포 확인

- Production: `https://room-management-system-prod.vercel.app/`, `dpl_4D971W2JCxwZhY1ymJjoP2wwRCbT` (`room-management-system-prod-8xaf0shlg.vercel.app`). 공개 HTTP로 HTML byte 일치, live/production, snapshot OFF, worker 일치를 확인했다.
- Preview: `https://room-management-system-prod-preview.vercel.app/`, `dpl_3fg3QWXZK17SZRZbuWutt955YFE1` (`room-management-system-prod-daes8d6mo.vercel.app`). 보호 설정을 유지했다. 인증된 CLI로 알려진 Vercel feedback script 외 앱 HTML byte 일치, live/preview, snapshot OFF, worker 일치를 확인하고 alias를 갱신했다.
- `check-deployed-visual.mjs` PASS: 배포 HTML의 관리자 6개·메이드 4개 뷰와 4개 폭, 넘침/console warning/error/page error 없음. runtime을 demo로 가로챈 배포 UI 검사이며 실제 운영 데이터 검수와 구분한다.
- 두 채널은 같은 운영 API/데이터베이스를 사용한다. #412는 최종 확인 시에도 Draft/미배포여서 새 query는 보내지 않는다. 운영 사진 업로드 성능과 실기기 HEIC 검증은 추후 지정 계정 UAT가 필요하다.

## 2026-10-08 메이드 사진·제출·계정 권한 후속 수정

프런트 `dev`의 `3bb0bb3`에서 시작했다. 백엔드 main은 `d9e053b`로 동일함을 재확인했다. 기존 와이어프레임 정보구조는 유지하며 사용자 지시대로 현장 완료 버튼만 청소 제출의 검수 요청 버튼 옆으로 이동했다.

- 계정 관리: 업무 관리자 더보기/메이드 상세의 진입과 변경 액션, 구 history 진입을 제거·차단했다. 개발자 계정 관리와 본인 비밀번호 변경은 유지한다. 관리자 업무 조회에 필요한 계정 목록 API는 유지하며 서버 권한 축소와 혼동하지 않는다.
- 사진 업로드: 이전 업로드 후 검증한 슬롯 응답을 다음 CAS 명령에 재사용한다. 정상 20장 배치의 슬롯 GET은 40회에서 21회로 감소했다. JPEG 재인코딩에 성공한 사진은 서버 verified 확인 후 메모리 미리보기로 재사용한다. 테스트 20장에서는 content 재다운로드 20회가 0회, 장당 113,271 bytes가 28,426 bytes였다. 이는 합성 이미지의 요청/크기 비교이며 실제 모바일 속도 배율이나 Drive 응답 SLA가 아니다.
- 사진 조회: 클릭 즉시 로딩 상세를 연 뒤 메타데이터·사진을 점진 표시한다. 갤러리별 최대 4개 GET, 개별 실패 재시도, 만료 사진 요청 차단, 확대/Escape/Back, 이탈 후 늦은 응답 차단을 확인했다. 업로드는 기존 앱 전체 1건 순차 큐를 유지한다.
- 촛불: 사진 갱신에도 입력 초안을 유지한다. 새 제출에서 최신 공유 촛불 GET 후 필요한 수량 변경 POST/CAS를 먼저 완료한다. 감소는 실제 회수 확인과 동일 version을 요구하며 409/실패는 제출을 차단한다. 과거 제출 3개/회수 후 현재 1개는 정상 별도 값으로 보존한다. 두 API의 원자성은 프런트에서 보장하지 않는다.

`check-maid-photo-history-fixes.mjs` 6그룹 PASS: 실제 버튼 진입, 관리자/개발자 권한, 20장 배치 요청 수, 완료 위치, 촛불 초안/초기 동기화/감소 확인/409, 지연·실패·만료 사진과 뒤로가기. 모든 API 쓰기는 합성 fixture로 가로챘다. Browser plugin 미제공으로 Playwright/Chromium 151.0.7922.34 사용. 360/390/768/1440px 넘침, 44px 완료 버튼, 키보드·모달·사진 확대, console warning/error 및 page error 없음 확인.

대표 PNG: `QA/screenshots/maid-fixes-admin-more-390.png`, `maid-fixes-history-390.png`, `maid-fixes-submission-{360,390,768,1440}.png`. 제출 PNG는 해당 섹션으로 스크롤한 viewport이고 이력 PNG의 과거 3개/현재 1개는 회수 기록 보호 fixture다. 변경 전 기존 업무 카드 구조와 대조했으며 의도된 차이는 완료 버튼 위치, 계정 관리 제거, 점진 로딩/재시도뿐이다.

최종 코드 회귀: `check-maid-photo-history-fixes.mjs` 6그룹, `check-cleaning-workflow.mjs` 30그룹, `check-live-navigation.mjs` 5그룹, `check-live-connections.mjs` 6그룹, `check-backend-v090.mjs` 5그룹, 합계 52그룹 PASS. `check-workspace.mjs`, `check-pwa.mjs`, `git diff --check` PASS. 서비스 워커는 `2026-10-08-4`이다. 운영 읽기 확인에서 발견한 로딩 제목도 정리하고 해당 제목을 포함한 6그룹을 재실행했다.

운영 기존 관리자 세션에서 수정 전 실제 이력 버튼이 목록을 유지한 채 사진 전체를 기다린 뒤 상세를 여는 현상을 확인했다. 조회만 했고 실제 사진 업로드·촛불 변경·검수는 실행하지 않았다. 물리 iOS/Android 갤러리, 모바일 통신 환경 성능, 운영 쓰기 UAT는 미검증이다.

### 후속 수정 배포 확인

- Production: `https://room-management-system-prod.vercel.app/`, `dpl_GVGzw5rRL2ABczein6x7vdFh4gXm` (`room-management-system-prod-dys9boa2e.vercel.app`). 앱 HTML byte 일치, live/production runtime, worker `2026-10-08-4` 확인.
- Preview: `https://room-management-system-prod-preview.vercel.app/`, `dpl_8dHtYcZ9DMDEMC5T35cVANpeP1tW` (`room-management-system-prod-dgxzsp2tm.vercel.app`). 보호 설정 유지. 인증된 CLI로 앱 HTML byte 일치와 알려진 Vercel feedback script만 추가됨, live/preview runtime 및 worker 확인 후 alias를 교체했다.
- 앱 원본 SHA-256: `9016eb96140252fabaeb5118b53e0a38e2f8f155ba56a3f78bb0a1b67772e3ff`. 두 채널은 같은 운영 API/데이터베이스를 사용한다.
- `check-deployed-visual.mjs` 최종 PASS: 배포 HTML의 관리자 6개/메이드 4개 뷰, 360/390/768/1440px 넘침·console warning/error·page error 없음. runtime만 demo로 가로챈 검사이며 실제 운영 쓰기는 아니다.
- 기존 운영 관리자 세션으로 계정 관리 메뉴 제거, 완료 목록 → 즉시 로딩 상세 → 실제 사진 로드/확대 → 브라우저 Back으로 상세·목록 복귀를 확인했다. 갤러리의 표시 이미지 14개는 모두 `complete`와 양수 `naturalWidth`를 확인했다. 실제 사진 원문은 QA 파일로 저장하지 않았다.
- 기존 테스트가 재생성한 PNG 변경은 제외하고 위 대표 합성 PNG 6개만 추가했다. 백엔드 권한·촛불 두 명령의 비원자성·provider 지연은 문서 31에 별도 인계했고 컨펌 전 이슈 게시를 하지 않았다.

## 2026-10-08 최신 백엔드 v0.9.0 연결

백엔드 main `d9e053b01deea4e3d68facdd190dc41d32978538`, 릴리스 #403 및 #387의 실제 배포 기록과 운영 OpenAPI(150 paths / 162 operations)를 대조했다. 아래 9월 기록의 송금 표시·제출 후 수정 API 미지원 설명은 이번 연결의 현재 상태가 아니다. endpoint별 계약과 남은 작업은 [문서 31](../DOCS/31_BACKEND_V090_FRONTEND_INTEGRATION.md)에 정리했다. 프런트 컨펌 전이므로 백엔드 이슈는 게시하지 않았다.

| 검사 | 결과 | 확인 범위 |
| --- | --- | --- |
| `check-backend-v090.mjs` | PASS · 5그룹 | 날짜별 room projection·7개 상세 조건·과거 변경 잠금·응답 경합, 배정 스냅샷/0원/CAS, 송금 표시 on/off/409/금액 재확인/기존 paid 원장과 독립, 메이드 제출 후 촛불/회수·추가 신고 2장 일괄 선택/11장 차단/업로드 응답 유실 복구·확정·사진 확대/Back, 관리자 종결·제출 전 신고/사진 만료·미퇴실 목록 전체 페이지/최신 CAS 팝업 |
| `check-cleaning-workflow.mjs` | PASS · 30그룹 | 기존 배정/검수/PIN, 일반 사진 0/1/20/21장·다중 추가·7일 이력, 원 제출 불변·사진 큐·오프라인 복귀·권한 |
| `check-live-navigation.mjs` | PASS · 5그룹 | 홈 검수/내일 배정 정확한 목적지, 날짜·상세·모달 Back/Forward, 역할·주차 경합, 사진 URL 수명 |
| `check-deployed-wireframe-parity.mjs` | PASS · 3그룹 | 기존 청소 목차·6섹션·5열·상세 필터·객실 이슈 팝업·날짜·4개 폭 |
| `check-operational-api.mjs` | PASS · 8그룹 | 주급 산출/정정 최신 adjustment book CAS, 컴플레인·Push 회귀 |
| `check-live-connections.mjs` | PASS · 6그룹 | 객실·계정·카탈로그·운영 기록·업무 권한 회귀 |
| `check-cleaning-assignment-continuity.mjs` | PASS · 9그룹 | 배정 선택/저장·통보/부분 실패/재시도·후속 배정 |
| `generate-cleaning-client.mjs --production --check` | PASS | 운영 OpenAPI 150 paths / 162 operations와 생성 타입 일치 |
| `check-api-integration.mjs` | PASS · 공개 읽기 | 운영 health·OpenAPI·publishable key·기존 POST preflight. 신규 PUT 허용은 별도 실패로 아래 기록 |
| `check-workspace.mjs` / `check-pwa.mjs` | PASS | 정본 hash·inline 문법·기존 권한/보안/배포 계약·서비스 워커 `2026-10-08-2` |

Browser plugin 미제공으로 Playwright + Chromium 151.0.7922.34를 사용했다. 합성 데이터로 360/390/768/1440px 가로 넘침, 접근성 이름·키보드·포커스·모달·뒤로가기, console warning/error와 page error를 확인했다. 모든 업무 쓰기는 요청을 가로챈 fixture이며 실제 운영 저장 통과를 의미하지 않는다. 실제 iOS/Android 갤러리 선택창·PWA OS Back·Drive purge·도어락 물리 변경은 미검증이다.

대표 PNG: `QA/screenshots/v090-assignment-{360,390,768,1440}.png`, `v090-payroll-390.png`, `v090-supplemental-form-390.png`, `v090-history-390.png`. 전체 페이지 PNG의 고정 하단 내비게이션은 첫 viewport 하단에 나타난다. 실제 스크롤/클릭은 별도로 검사했다.

검증 중 보완: 신규 endpoint 응답 fixture와 admin 권한 가드를 맞추고, 추가 신고의 중복 업로드 방지·모달 이탈 후 재등장 방지·로컬 사진 초기화·오래된 응답 차단을 확인했다. 생성기가 `allOf` 조건이 있는 object의 기본 필드를 누락하던 문제도 고쳤고 `--check`는 생성 결과와 파일의 byte 일치까지 검사한다. 사진 처리 전체 검사에서 HEIC 업로드 대기 timeout이 1회 있었으며 같은 검사 재실행과 최종 실행은 모두 30그룹 통과했다. 사진 원문·PIN·비밀값은 증거 문서에 기록하지 않는다.

### 운영 차단과 미완료 범위

- **송금 표시 저장: 운영 PUT CORS 실패.** 실제 Production origin의 OPTIONS 응답은 204이나 `Access-Control-Allow-Methods`에 PUT이 없다. 올바른 프런트 PUT 연결과 브라우저 저장 성공을 구분한다. 공통 CORS 수정/재배포가 필요하며 정확한 재현 요청은 문서 31에 있다.
- 제한 계정의 보존 세션 재진입·scope별 작업 화면과 추가 증빙의 관리자 provider 작업 인계/장기 복구 화면은 아직 미연결이다. 새 제한 계정 API가 없다고 보고하지 않는다.
- 과거 객실은 서버의 선택일 projection이지만 홈 검수는 현재 대기열, 주급은 선택 주차의 현재 원장이다. 과거 시점의 검수·주급 복원을 주장하지 않는다.
- 실제 운영 업무 쓰기 UAT는 지정 테스트 메이드/객실/주차로 별도 필요하다. 이번 작업에서 운영 배정·주급·신고·PIN을 임의 변경하지 않았다.

### 배포 후 직접 확인

- 기존 관리자 Chrome 세션으로 Production의 홈 날짜 변경, 날짜별 객실 상태/읽기 전용, 오늘 복귀, 상세 조건 7개, 객실 운영 상태와 원래 이슈 등록 팝업을 확인했다. 입력·서버 기록은 실행하지 않았다.
- 홈 청소 배정이 `tab=assignment-tomorrow`로 이동하고 다음날 배정일·현재 서버 배정/요금 스냅샷을 표시하는 것을 확인했다. Preview의 기존 관리자 세션도 새 청소 레이아웃과 최신 API 데이터 조회에 성공했다.
- 실제 기존 주차의 송금 표시 GET과 객실별 확정/미확정 산출 내역을 확인했다. 이 과정에서 상세 로딩 완료 후 스위치가 비활성으로 남던 프런트 문제를 발견해 finally의 현재 화면 갱신으로 수정하고 회귀 검사를 추가했다. PUT/금액 정정/원장 취소는 실행하지 않았다.
- 배포 묶음 생성은 QA 이미지·문서·타입·숨김 파일을 제외한다. 운영 실행에 필요한 파일과 기존 데모 참조 자산은 유지한다. 로컬 QA 원본은 삭제하지 않았다.
- 최종 Production: `https://room-management-system-prod.vercel.app/`, deployment `dpl_CoUXBfbPYUr7o6c2ckYXQGuNzFbb` (`room-management-system-prod-hzhge77id.vercel.app`). 원본 HTML byte 일치, live/production runtime, worker `2026-10-08-2` 확인. 최종 배포에서도 실제 주급 산출 상세의 스위치 활성 복구를 직접 확인했다.
- 최종 Preview: `https://room-management-system-prod-preview.vercel.app/`, deployment `dpl_HS4Gx2gofkxEhbnmqYiiecHEdedS` (`room-management-system-prod-12xpye6i3.vercel.app`). 보호 설정 유지. 인증된 CLI 응답의 앱 HTML은 로컬 원본과 byte 일치하며 알려진 Vercel feedback script만 뒤에 추가된다. runtime은 live/preview이다.
- 두 배포 앱 원본 SHA-256: `82d2bc35f4d6813b6328192079f39eff9e5c9ae3b8aa303b034003342d518ac9`. 두 채널은 같은 운영 API/데이터베이스를 사용한다.
- `check-deployed-visual.mjs` 최종 PASS: 실제 배포 HTML로 관리자 6개/메이드 4개 뷰, 360/390/768/1440px 넘침·console warning/error·page error를 확인했다. 이 자동 검사는 runtime만 demo로 가로채므로 실제 운영 데이터 쓰기 통과가 아니다. 새 PNG 7개를 남기고 테스트 실행으로만 바뀐 기존 PNG는 이번 변경에서 제외했다.

## 2026-09-29 배포·프리뷰 와이어프레임 정합성

- 청소의 데모/운영 배정 화면이 공통 레이아웃·랜덤 카드·요약 렌더러를 사용한다. 같은 관리자 역할의 390/1440px 정본과 운영 adapter 화면을 비교했다. 데이터는 합성 fixture이며 실제 운영 수량과 다르다.
- 홈/객실 이전·다음·달력·오늘을 활성화하고 KST 예약 범위와 배정 날짜 조회를 연결했다. 날짜 Back/Forward와 늦은 이전 요청의 응답 차단, 선택일 유지 및 청소 탭 이동을 검사했다. 과거 운영 상태가 제공되는 것처럼 표시하지 않는다.
- 상태 조건 아래 상세 조건 7개, 객실 운영 상태의 이슈 등록 팝업, 이슈 CAS/멱등성, 포커스 복귀를 확인했다. 송금 참조번호 팝업을 제거했다. **참조번호 없는 저장과 메이드 제출 후 수정은 API 미지원으로 비활성이며 완료가 아니다.**
- 운영 OpenAPI 0.6.0과 백엔드 main/최신 dev를 다시 대조했다. 작업 중 PIN 수정 #316이 release #319/main 1780728로 배포됐으며 백엔드의 조회 smoke 성공 기록을 확인했다. 실제 PIN 변경 저장 테스트와 구분한다. 요청별 완료/제한과 이슈 초안은 [문서 30](../DOCS/30_DEPLOYED_WIREFRAME_API_PARITY.md)에 모았다.

| 검사 | 결과 | 이번 확인 범위 |
| --- | --- | --- |
| `check-deployed-wireframe-parity.mjs` | PASS · 3그룹 | 상세 조건, 이슈 팝업/요청, 홈·객실 날짜/달력/Back/Forward/경합, 선택 날짜 청소 이동, 정본 6섹션/5열/단가/얼리·레이트, 4폭 |
| `check-cleaning-workflow.mjs` | PASS · 30그룹 | 배정·검수·사진 0/1/20/21 및 일괄 추가, 별도 증빙, 최근 7일 사진 이력/확대, 권한/PIN 저장 계약, 사진 큐/부분 실패 |
| `check-cleaning-assignment-continuity.mjs` | PASS · 9그룹 | 선택만으로 서버 변경하지 않음, 저장·통보, 부분 실패/재시도, 현재 작업 변경 차단, 미배정 후속 배정 |
| `check-live-navigation.mjs` | PASS · 5그룹 | 홈 검수/내일 배정 목적지, 상세/모달 Back, 역할/주차 경합 |
| `check-live-connections.mjs` | PASS · 6그룹 | 객실·계정·카탈로그·변경 권한/CAS, 진행 중 탭의 담당 불가 액션 |
| `check-operational-api.mjs` | PASS · 8그룹 | 주급/이력 조회, 송금 미지원 상태에서 참조번호 폼/쓰기 없음, 컴플레인/Push fixture |

Browser plugin 미제공으로 Playwright + Chromium 151.0.7922.34를 사용했다. 360/390/768/1440px 가로 넘침, 버튼 접근성 이름, 키보드/모달 포커스, 콘솔 warning/error와 page error를 확인했다. 쓰기는 모두 intercepted fixture다. 실제 운영 사진·배정·주급·PIN은 변경하지 않았다. 실제 iOS/Android 갤러리와 설치 앱 물리 뒤로가기는 미검증이다.

대표 PNG: `QA/screenshots/parity-cleaning-{360,390,768,1440}.png`, `parity-filters-390.png`, `parity-room-issue-390.png`, `parity-home-date-390.png`. 전체 페이지 캡처의 고정 하단 내비게이션은 첫 viewport 위치에 나타나며 실제 스크롤/상호작용은 따로 검사했다. 서비스 워커는 `2026-09-29-5`이다.

운영 읽기 검증 중 이슈/운영 중지 route가 문서에 있는 limit/cursor를 거부해 400을 반환하는 불일치를 발견했다. status만 허용하는 Edge route guard가 원인이며 status를 명시해도 limit을 보내면 실패했다. 프런트는 limit을 생략하고 서버 기본 page 크기를 사용한다. 회귀에서 status 값과 limit 생략을 강제하며 nextCursor 실패를 조회 성공으로 숨기지 않는다. 상세 코드 위치와 request ID는 문서 30 B07이다.

### 최종 배포 확인

- Production: `https://room-management-system-prod.vercel.app/`, deployment `dpl_DHxThkdKi25GnBtkssretFYp5k56` (`room-management-system-prod-cehei4c4o.vercel.app`). HTML 원본 byte 일치, live/production runtime, worker `2026-09-29-5` 확인.
- Preview: `https://room-management-system-prod-preview.vercel.app/`, deployment `dpl_4tuBrjM6PMXzrKUeFwmrW2mboquA` (`room-management-system-prod-lxqn0kg5i.vercel.app`). 기존 보호 설정 유지. 인증된 Vercel CLI 응답은 로컬 HTML과 정확히 일치하며 끝에 해당 배포 ID의 Vercel feedback script 한 개만 추가됨을 별도 확인. runtime은 live/preview.
- 두 배포의 앱 원본 SHA-256: `6f45a263cf9997e7a42db3a54d5e4cf14aa764a25acfe9e3995b4849f47836a3`.
- `check-deployed-visual.mjs` PASS: 실제 Production HTML을 가져와 관리자 6개/메이드 4개 주요 뷰, 360/390/768/1440px를 확인했다. 이 자동 검사는 runtime만 demo로 가로채므로 운영 데이터 쓰기 통과를 뜻하지 않는다.
- 기존 관리자 Chrome 세션의 읽기 전용 확인: Production 홈 날짜 이동과 내일 배정 목적지, 상세 필터 7개, 청소 공통 레이아웃과 API 기본 단가, 객실 운영 상태 정상 조회, 이슈 등록 팝업. Preview에서도 새 청소 레이아웃과 날짜 URL을 확인했다.
- Production의 기존 객실 PIN 조회 성공 후 즉시 숨김을 직접 확인했다. PIN 원문은 결과·문서·이미지에 출력하지 않았으며 새 PIN 입력/실제 도어락 변경은 하지 않았다.
- `check-workspace.mjs`, `check-pwa.mjs`, artifact 생성, `git diff --check` PASS. 배포 준비 중 중간 preview artifact 생성 경합이 1회 발생해 잘못 만들어진 임시 배포를 삭제했고 최종 파일·채널을 재검증해 다시 배포했다. 공개 alias는 정상 artifact 확인 후 교체했다.

아래 과거 릴리즈의 송금 참조번호 입력/청소 순서/템플릿 메뉴 설명은 현재 UI가 아니다.

## 2026-09-29 청소 와이어프레임 복원·순서 제거

- 청소 목차, 접는 근무표, 랜덤 배정, 객실별 담당 선택, 메이드별 요약, 저장·통보를 운영 API에 연결했다. 청소 순서 표시·입력은 제거했다.
- 더보기 청소 템플릿 메뉴와 직접 액션 진입을 차단했다. 서버 사진 슬롯 계약은 유지한다.
- 주급은 송금 여부 스위치로 표시하고 현재 API의 start/paid를 한 번의 확인 흐름으로 연결했다. 실제 참조번호 입력은 API 필수이며 완료 해제는 지원되지 않아 비활성이다.
- 메이드 제출 후 촛불·새 특이사항 변경은 데모에서 별도 객실 상태로 다룬다. 운영 모드에는 권한 있는 API가 없어 명시적 비활성 상태를 표시한다. 제출 사진/검수 결과를 수정하거나 관리자 API로 우회하지 않는다.
- Playwright/Chromium 151.0.7922.34 사용: Browser plugin 미제공. 운영 쓰기는 모두 로컬 fixture로 차단했다.
- PASS: 청소 30그룹, 연속 배정 9그룹, 운영 API 8그룹, 추가 API 연결 6그룹. 360/390/768/1440px 가로 넘침·주요 버튼·모달·사진 확대·역할·콘솔 오류를 검사했다.
- 청소 전체 검사 첫 실행에서 증빙 버튼 대기 timeout 1회가 있었고 재실행 30그룹은 통과했다. 실제 모바일 갤러리 OS 선택창과 인증된 운영 쓰기 UAT는 수행하지 않았다.
- 대표 PNG: `QA/screenshots/live-wireframe-cleaning-{390,1440}.png`, `admin-cleaning-continuous-{390,1440}.png`, `live-admin-payroll-390.png`, `cleaning-api-maid-390.png`.
- 서비스 워커 `2026-09-29-2`. 아래 이전 릴리즈의 템플릿 발행/순서/지급 다단계 설명은 현재 UI가 아니다.

백엔드 차이와 요청은 [문서 29](../DOCS/29_CLEANING_WIREFRAME_BACKEND_REQUESTS.md)에 정리한다. 최종 감사 원문은 변경하지 않는다.

## 2026-09-29 API 누락 연결 검증

Browser plugin이 제공되지 않아 Chromium 151.0.7922.34 + Playwright로 검사했다. 보호 API와 업무 변경은 모두 로컬 fixture로 가로챘고, 실제 운영 API는 health/OpenAPI/CORS/publishable key만 읽기 전용으로 확인했다. 현재 연결 결과와 B01~B07 협의 항목은 [문서 28](../DOCS/28_FRONTEND_CONNECTION_BACKEND_MEETING.md)에 있다.

| 검사 | 결과 | 확인 범위 |
| --- | --- | --- |
| `check-live-connections.mjs` | PASS · 6그룹 | 카탈로그/정원 preview·CAS·TTL·409·등록/비활성, 실제 객실 사건/중지/이슈·해제·표시 정정, CSV PIN 제외, PIN 시트 접수 fence, 관리자 계정 진입, 최초 3슬롯 템플릿 발행, 감사/활동/진단, 오프라인 격리 정정, 알림 페이지/정확한 날짜·요청·지급 주차, 메이드 과거 배정 이력, 수행 불가 CAS |
| `check-cleaning-workflow.mjs` | PASS · 30그룹 | 배정·통보·검수·현장 완료·PIN·권한, 응답 유실 동일 키 재시도·409, 사진 0/1/20/21장·7+13/7+14·삭제/재추가·부분 실패, 폭탄방/특이사항 분리, 증빙 판정 전 전체 검수 잠금, 불인정 후 승인 해제, 7일 이력/확대/Back, 1920px 최적화, 두 객실 큐와 내부 화면 이동·동시 업로드 최대 1건, 실제 브라우저 offline→online 완료 전송 |
| `check-cleaning-assignment-continuity.mjs` | PASS · 10그룹 | 미배정 대상·부분 실패·동일 키 재시도·연속 통보·후속 배정·날짜별 후보 조회·수동 지정·진행 중 직접 변경 차단 |
| `check-live-navigation.mjs` | PASS · 5그룹 | 홈→검수/내일 배정·하위 탭 직접 링크·Back/Forward·모달·사진 Escape·권한·주차 stale 응답·검수 후 주급 갱신 |
| `check-operational-api.mjs` | PASS · 8그룹 | 관리자/본인 주급·정정·지급 상태 기록, 컴플레인 원 청소 조회/접수/판정/이의 확인/종결, Push 구독·폐기 |
| `check-reservation-bookability.mjs` | PASS · 10그룹 | 6개 카드 상태·예약 인원·구간/기간 경계·장기투숙·생성/취소·객실 이동 preview/CAS/TTL |
| `check-reservation-arrival-room-move.mjs` | PASS · 6그룹 | 데모 정본의 입실 예정/예약 상태·예약 전/투숙 중 객실 이동·모달 Escape. 테스트 runtime을 demo로 명시해 운영 설정과 독립시킴 |
| `check-live-performance.mjs` | PASS · 12그룹 | 즉시 화면/모달 표시·shell 유지·기간 캐시·중복 요청 합치기·낙관적 예약 표시. 날짜가 바뀌어도 같은 fixture를 검증하도록 시계 고정 |
| `check-candle-stepper.mjs` | PASS · 5그룹 | 수량 증가·감소 확인·실패 후 version 갱신·포커스·PWA 버전 형식 검사. 과거 배포 버전 문자열 고정 검사는 제거 |
| `check-pwa.mjs` | PASS | manifest/icon·정적 shell cache 경계·업데이트 메시지·민감 Push 데이터 차단 |
| `check-api-integration.mjs` | PASS | 실제 production origin의 CORS, 운영 health 정상, OpenAPI 0.6.0 131 paths / 141 operations |
| `check-workspace.mjs` / `build-pages-artifact.mjs` | PASS | 필수 파일 154개·inline script 문법·역할/액션/보안 정적 계약·정본 hash·배포 artifact 생성 |

### UX/UI 확인

- 360/390/768/1440px에서 주요 관리자/메이드 화면 가로 넘침, 빈 접근성 이름, 콘솔 warning/error와 page error를 검사했다. 사진·객실 조작의 44px 터치 영역, Enter/Escape·포커스 복귀·모달과 상세 Back/Forward를 확인했다.
- 기존 와이어프레임의 객실 4개 주요 버튼과 청소의 근무표→랜덤 초안→담당 수정→메이드별 요약 순서를 유지한다. API 필드를 나열한 대체 대시보드로 바꾸지 않는다.
- 대표 변경 PNG: `QA/screenshots/live-connections-catalog-{390,1440}.png`, `live-connections-room-{390,1440}.png`, `live-connections-accounts-{390,1440}.png`, `live-wireframe-cleaning-{390,1440}.png`, `live-flat-cleaning-photos-{390,1440}.png`, `live-admin-complaint-1440.png`, `live-admin-payroll-390.png`.
- 전체 페이지 PNG의 고정 하단 내비게이션이 첫 viewport 하단에 보이는 것은 캡처 방식이다. 실제 viewport·스크롤·포커스·주요 버튼 이동을 별도로 검증했다.
- 최종 정책 감사 원문은 변경하지 않았다. 서비스 워커 버전은 `2026-09-29-1`이다.
- Production artifact의 실제 HTML hash·runtime·worker 확인 결과는 해당 배포 PR의 결과 기록에 남긴다. 브라우저 fixture 검사와 인증 후 운영 UAT를 구분한다.

### 운영 미검증 범위

실제 계정의 청소 배정/사진 업로드/승인·반려/주급 기록, 실제 Drive 정규화·원본 삭제, Push 전달, 여러 관리자 동시 변경, 제한 계정, Android/iOS 갤러리·카메라·설치 앱 물리 Back은 아직 UAT가 필요하다. 테스트용 메이드/객실을 지정받지 않았으므로 운영 기록을 임의로 만들거나 지급 상태를 변경하지 않았다. 아래 과거 PASS를 이 범위의 실운영 통과로 해석하지 않는다.

- 검증일: 2026-09-22
- 추가 검증일: 2026-09-22 · 객실 촛불 감소 확인 흐름 (#172)
- 문서 갱신일: 2026-09-23 · 사진 개별 업로드·메모리 큐·수신/저장 계약 확정
- 대상: `WIREFRAME/index.html`
- 정책: `DOCS/19_ROOM_PIN_SHEET_CLEANING_HISTORY_DECISIONS.md`, `DOCS/16_WEEKLY_AVAILABILITY_ASSIGNMENT_POLICY.md`, `DOCS/18_TYPE_PHOTO_TEMPLATE_POLICY.md`
- 객실·단가 정본: `DOCS/17_ROOM_CATALOG_LONG_STAY_DECISIONS.md`
- 관련 이슈: GitHub issue #2, #4, #6, #8, #10, #12, #14, #16, #18, #20
- 실행: `python3 scripts/serve.py` → `http://127.0.0.1:4173/index.html`
- 상호작용 브라우저: Codex 인앱 브라우저, Google Chrome 151 headless + Playwright
- 스크린샷: 기존 배정·예약·객실 특이사항 PNG에 더해 객실 정보 수정·수동 체크아웃·청소비 예상 지출·간편 예약·예약 취소·예약 숙박 인원·객실 카드 4상태·연박 진행·중복 예약 요약 행 제거 후 하단 예약 버튼 유지·배정 일정 배지, 관리자·메이드 `ⓘ` 도움말, 메이드 구역별 사진 전용 화면, 객실별 주간 예약 탐색, 1440×1000·390×844 근무표 다음 랜덤 초안과 메이드 카드별 총 청소요금, 오늘·내일 배정 탭·당일 취소 확인·메이드 변경 알림, 390×844 얼리/레이트 시각이 보이는 메이드별 순서 수정 화면을 저장했다. `maid-zone-camera-390.png`, `maid-zone-camera-1440.png`는 체크리스트가 제거되고 TV 필수 슬롯이 추가된 현재 `v7` 사진 전용 화면으로 교체했다. `maid-tv-on-required-390.png`와 `admin-tv-on-inspection-1440.png`에는 각각 메이드의 빈 TV 필수 슬롯과 제출 뒤 관리자 검수 사진을 저장했다. 도움말·주간 예약·오늘·내일 청소 배정·사진 전용 흐름의 360/390/768/1440px 반응형 행렬은 Codex 인앱 브라우저에서 확인했고, 이전 객실 특이사항 파일 선택과 청소비 카드의 Enter·Space 활성화는 같은 로컬 URL의 Chrome + Playwright로 검증했다.

> 8월 객실 마스터 반영 전의 회귀 기록과 PNG에 쓰인 데모 객실번호는 당시 fixture 식별자다. 현재 동일 시나리오는 `1208→117`, `201→350`, `202→332`, `203→528`, `301→536`, `302→639`, `401→142`, `402→211`, `412→352`로 실제 8월 객실에 매핑했다. 아래 기존 기록은 당시 실제 확인 근거로 보존하고, 현재 객실 마스터·위치 표시는 다음 절에서 별도로 재검증했다.

> 2026-08-16 이후 타입별 기본 청소요금은 시트 값 `16,000 / 20,000 / 20,000 / 30,000원`이 운영 정본이다. 이전 임시 금액을 사용한 기록과 PNG는 현재 단가 검증 근거가 아니며, 아래 `재검증 예정` 기대값을 실제 브라우저에서 다시 확인한 뒤 새 증거로 교체해야 한다.

## 추가 검증 · PR #192 검수 사진 URL 수명주기와 모바일 폭

2026-09-26 PR #192를 최신 `dev`에 적용해 로컬 fixture와 Vercel Preview 운영 연결 화면을 함께 확인했다. 검수 사진 원문이나 URL은 저장·로그에 남기지 않았고 승인·반려 등 운영 mutation은 실행하지 않았다.

| 검증 | 결과 | 실제 확인 내용 |
|---|---|---|
| 사진 URL 수명주기 | PASS | 관리자 검수 상세의 사진 Blob URL 11개가 실제 픽셀로 로드됐다. 운영 알림 모달을 열고 닫은 뒤에도 같은 URL과 픽셀이 유지됐고 사진 재조회도 발생하지 않았다. 검수 상세 이탈·세션 정리에서는 URL을 해제하는 로컬 회귀를 통과했다. |
| 모바일 검수 상세 | PASS | 운영 데이터에서 `<figure>` 기본 좌우 여백 때문에 390px 문서가 11px 넘치던 원인을 확인하고 `.inspection-photo { margin: 0; }`으로 보정했다. 360/390/768/1440px 가로 넘침 0px를 회귀로 고정했다. |
| 반응형·오류 | PASS | Chrome 153 + Playwright에서 검수 상세 네 너비와 사진 로드, 일반 모달 왕복, 승인·반려 fixture를 확인했다. console warning/error와 page error는 0건이었다. 대표 PNG는 `QA/screenshots/live-wireframe-inspection-detail-390.png`, `QA/screenshots/live-wireframe-inspection-detail-1440.png`이다. |
| PWA 갱신 | PASS | 설치 앱의 새 HTML·스타일 반영을 위해 서비스 워커를 `2026-09-26-1`로 올렸다. Preview 재배포 뒤 고정 origin의 최신 worker와 화면을 다시 확인한다. |

## 문서 계약 갱신 · 사진 개별 업로드와 ZIP 폐기

2026-09-23 사용자 결정에 따라 ZIP 생성·업로드·보관을 전부 폐기하고 사진 슬롯별 개별 업로드만 정본으로 확정했다. 앱이 열린 동안의 한 장씩 처리하는 메모리 큐, 디코딩 가능한 사진의 선택 직후 최적화, 고정 5초 전체 수신 제한 제거, 30초 무진행 idle, 5MiB 바이트 상한, `객실호수_YYYY-MM-DD` KST 비공개 Drive 폴더와 opaque 객체명을 `DOCS/19_ROOM_PIN_SHEET_CLEANING_HISTORY_DECISIONS.md`와 연동 문서에 반영했다.

이번 변경은 문서만 갱신했다. 프런트 메모리 큐·클라이언트 이미지 최적화와 백엔드 idle timeout·폴더 생성은 아직 구현·브라우저·실기기·hosted 환경에서 검증하지 않았으므로 PASS로 기록하지 않는다. 기존 `즉시 촬영 업로드` 절의 PASS는 PR #177 당시의 파일 선택→개별 요청·CAS·반응형 검증 범위만 의미하며, 새 큐·최적화·수신 시간·Drive 폴더 계약까지 통과했다는 뜻이 아니다.

## 추가 검증 · 메이드 객실별 접기·즉시 촬영 업로드

Browser plugin이 제공되지 않아 Chrome 153 + Playwright를 사용했다. 운영 모드 인증 상태와 메이드 배정·attempt·사진 슬롯 응답을 로컬에 주입하고 모든 protected API와 mutation을 fixture로 가로챘다. 운영 API는 `/openapi.json`만 읽기 전용으로 확인했으며 운영 로그인·사진 업로드·DB 변경은 실행하지 않았다.

| 검증 | 결과 | 실제 확인 내용 |
|---|---|---|
| 객실별 접기 | PASS | `내 통보 업무`의 각 객실을 하나의 접이식 영역으로 묶었다. 진행 중·현장 완료·업로드 대기·반려 업무는 첫 조회에서 펼치고, 없으면 첫 객실만 펼친다. 토글은 `aria-expanded`·`aria-controls`를 가지며 클릭과 Enter로 본문을 접고 펼쳤다. 접기 동작은 전체 렌더 없이 해당 객실 DOM만 갱신한다. |
| 촬영·갤러리 분리 | PASS | 각 서버 사진 슬롯에 `바로 촬영`과 `갤러리`를 분리했다. 카메라 입력은 `accept=image/jpeg,image/webp,image/heic,image/heif`, `capture=environment`, 갤러리 입력은 capture 없음으로 확인했다. 파일 선택 change 직후 별도 저장 버튼 없이 업로드가 시작됐다. |
| 업로드 상태·CAS | PASS | 카메라와 갤러리 모두 마지막 조회의 assignment ID/revision과 slot `currentRevision`을 전송했다. mock 415에서는 성공 상태를 만들지 않고 슬롯별 실패를 표시했으며, 재선택 뒤 서버 슬롯 재조회 결과가 `verified`일 때만 필수 충족으로 바뀌었다. |
| 스마트폰 원본 정규화 계약 | PASS(로컬 계약) | 프런트는 JPEG/WebP/HEIC/HEIF 원본을 최대 5MiB까지 전송하고 5MiB+1 fixture는 요청 0건으로 사전 차단했다. 기존 한계보다 큰 307,201바이트 JPEG와 HEIC fixture는 즉시 업로드 요청으로 전달했다. 서버는 방향·metadata·해상도/품질을 정리한 300KiB 이하 JPEG/WebP만 저장하는 계약이다. 운영 반영 여부는 배포 뒤 `/openapi.json`과 hosted smoke에서 별도 확인한다. |
| 반응형·접근성 | PASS | 360/390/768/1440px에서 객실 토글과 사진 버튼 가로 넘침 0px, 보이는 주요 조작 44×44px 이상, console warning/error와 page error 0건을 확인했다. 대표 PNG는 `QA/screenshots/maid-room-collapse-camera-390.png`, `QA/screenshots/maid-room-collapse-camera-1440.png`이다. 물리 모바일 후면 카메라 실행은 데스크톱 자동화로 검증하지 않았다. |
| PWA 갱신 | PASS | 스마트폰 원본 입력 계약이 설치 앱에 반영되도록 서비스 워커를 `2026-09-23-6`으로 올렸다. Production 배포 뒤 새 worker 활성화와 정적 자산 hash를 다시 확인한다. |

## 추가 검증 · 청소 배정 미배정·연속 확정 흐름

Browser plugin이 제공되지 않아 Chrome 153 + Playwright를 사용했다. 운영 모드 인증 상태와 OpenAPI v0.5.1 형태의 청소 배정 응답을 로컬에 주입하고 모든 protected API와 mutation을 fixture로 가로챘다. 운영 API는 `/health`와 `/openapi.json`만 읽기 전용으로 확인했으며 운영 로그인·protected GET·mutation·DB 변경은 실행하지 않았다.

| 검증 | 결과 | 실제 확인 내용 |
|---|---|---|
| Preview 전 미배정 | PASS | 청소 배정 화면 진입 시 `/v1/assignments`와 `/v1/assignments/commit-impact`를 함께 조회했다. `remainingUnassignedTargets`의 350·516·629·762호 4건을 랜덤 배정 전부터 `담당 없음 · 청소 완료 아님`으로 표시하고 `committableDrafts`, `blockedDrafts`와 분리했다. |
| Preview 구분 | PASS | `fixedAssignments` 1건, `proposedAssignments` 2건, `remainingUnassignedTargets` 2건, `blockedTargets` 2건을 랜덤 배정 카드 안에서 별도 그룹으로 표시했다. 제안 0건 응답에서는 미배정 762호와 `NO_ELIGIBLE_FOLLOW_UP_CANDIDATE`를 표시하고 프런트가 제안을 만들지 않았다. |
| 제안 전체 초안 저장 | PASS | `POST /v1/assignments/drafts`를 제안 2건에 순차 호출했다. 각 요청은 target·maid·sequence·version payload와 제안별 안정적인 Idempotency-Key를 사용했다. 두 번째 요청에 mock 409를 반환해도 첫 성공 카드를 유지하고 실패 사유를 표시했으며, 실패 건만 같은 key로 재시도한 뒤 최신 배정·commit impact를 다시 읽었다. |
| 연속 알림 확정 | PASS | 확정 버튼을 누를 때 commit impact를 즉시 재조회하고 최신 fingerprint·assignment/availability version으로 `/v1/assignments/commit`을 호출했다. 첫 확정 뒤 남은 2건을 다시 Preview했고, 두 번째 초안 저장·확정 뒤에도 남은 1건과 직접 지정 경로가 유지됐다. 날짜 전체를 완료나 잠금 상태로 만들지 않았다. |
| 수동 지정·미시작 변경 | PASS | 미배정 762호에서 메이드와 순서를 직접 골라 대상 1건 초안을 저장했다. 통보됐지만 `scheduled`인 배정은 lifecycle impact 확인 뒤 기존 `/change`를 사용했고, 프런트에서 알림 endpoint를 추가 호출하지 않았다. |
| 진행 중 변경 차단 | PASS | lifecycle impact가 `in_progress`이면 `/change` 요청을 보내지 않고 기존 `수행 상태·인계 관리`의 `현재 작업 중단·인계` 절차로 안내했다. |
| 반응형·오류 | PASS | `scripts/check-cleaning-assignment-continuity.mjs`와 기존 `scripts/check-cleaning-workflow.mjs`가 통과했다. 360/390/768/1440px에서 가로 넘침, console warning/error, page error가 0건이었다. 대표 PNG는 `QA/screenshots/admin-cleaning-continuous-390.png`, `QA/screenshots/admin-cleaning-continuous-1440.png`이다. |
| PWA 갱신 | PASS | 청소 배정 화면 변경이 기존 설치 앱에도 반영되도록 서비스 워커를 `2026-09-23-4`로 올렸다. 이 작업에서는 Production 배포를 실행하지 않는다. |
| 운영 API 연결 | PASS(읽기 전용) | 2026-09-23 운영 `/health`는 `status: ok`, OpenAPI는 `0.5.1`이며 commit-impact/preview/drafts/commit operationId와 현재 request/response schema를 확인했다. 인증이 필요한 실제 배정 데이터와 mutation은 실행하지 않았다. |
| 백엔드 PR #251 | OPEN · BLOCKED · 미반영 | 2026-09-23 재확인 head는 `3950ff5280db8c9e3db63ee01d90a61291d19cac`, base는 `dev`다. application check는 성공했지만 migration의 `db:test:concurrency`가 객실 PIN assignment entitlement 제약 위반으로 실패해 아직 병합되지 않았다. PR 설명과 두 커밋 모두 운영 배포 없음으로 기록돼 있다. 따라서 현재 운영 API의 제안 0건 가능성을 유지하고 진행 중 메이드의 후속 후보를 프런트에서 추측하지 않았다. |

## 추가 검증 · 운영 화면 전환과 데이터 로딩 성능

Browser plugin이 제공되지 않아 Chrome 153 + Playwright를 사용했다. 운영 모드의 인증 상태를 로컬에 주입하고 모든 API를 90~180ms 지연 fixture로 가로채 화면 전환, 상세 진입, 모달 표시와 동일 요청 병합을 실제 조작했다. 운영 계정 로그인·운영 데이터 조회·mutation은 실행하지 않았다.

| 검증 | 결과 | 실제 확인 내용 |
|---|---|---|
| 현재 화면 우선 조회 | PASS | 관리자 첫 화면은 객실·주급·청소·알림에 필요한 6개 요청만 실행했다. 계정·객실 유형·예약·가능일·컴플레인·청소 이력·근무 이력 요청은 해당 화면에 들어가기 전에는 보내지 않았고 동일 URL 중복도 0건이었다. |
| 읽기 캐시·요청 병합 | PASS | 화면별 성공 조회를 30초 동안 재사용하고 같은 화면 로드를 동시에 3회 요청해도 동일 URL은 한 번만 전송했다. 메이드 가능일은 최신 계정 목록을 먼저 받은 뒤 메이드별 조회를 실행했다. |
| 화면 렌더 | PASS | 운영 내비게이션은 사이드바·상단·하단 shell을 유지하고 본문만 갱신했다. 객실 화면 전환 피드백은 최종 로컬 측정 30.2ms였고 앱 전체 렌더는 0회였다. 운영 모드에서는 데모 원장 불변성 검사를 반복 계산하지 않는다. |
| 상세·모달 | PASS | 객실 상세는 목록 캐시를 즉시 표시한 뒤 객실 단건과 roomId 예약을 병렬 1회 조회했다. 예약 상세 모달은 응답 전에 `예약 상세 불러오는 중` 상태로 즉시 열리고, 단건 예약과 기간 판정 완료 뒤 기존 입력 화면으로 교체됐다. |
| 쓰기 후 갱신 | PASS | 예약·객실 mutation 뒤 연관 목록은 조용히 병렬 재조회하고 현재 화면을 한 번만 갱신한다. 성공을 추측하거나 mutation을 자동 재시도하지 않으며 CAS·멱등 키·실패 후 최신 상태 확인 계약을 유지했다. |
| 주급 상세 | PASS | `items / lateEarnings / adjustments` 세 종류의 첫 페이지를 직렬이 아닌 병렬로 조회하고 종류별 cursor 순서는 유지했다. |
| 반응형·오류 | PASS | 390×900과 1440×1000에서 예약 모달 가로 넘침이 없고 page error와 console warning/error가 0건이었다. 대표 PNG는 `QA/screenshots/live-performance-modal-390.png`, `QA/screenshots/live-performance-modal-1440.png`이다. |
| PWA 갱신 | PASS | 최적화된 HTML이 기존 설치 앱에도 반영되도록 서비스 워커를 `2026-09-22-3`으로 올렸다. |

## 추가 검증 · 객실 촛불 감소 확인

운영 DB는 읽기 전용으로 352호의 현재 촛불 수량 1개와 기록 1건을 확인했다. 운영 촛불 수량 변경이나 실제 현장 회수는 수행하지 않았다. 기존 스테퍼는 감소 시에도 `physicallyVerified=false`를 고정 전송하여 서버 제약을 위반했다. 수정 후 `−`는 기존 수량 기록 모달을 열어 변경 후 수량을 미리 채우고, 현장 확인 체크 전에는 API 요청을 보내지 않는다. `+`는 기존 즉시 기록을 유지한다. 변경된 HTML이 기존 설치 앱에 갱신되도록 서비스 워커 캐시 버전을 `2026-09-22-2`로 높였다.

| 검증 | 결과 | 범위 |
|---|---|---|
| `node scripts/check-candle-stepper.mjs` | PASS | Chrome 153 + Playwright에서 실제 객실 상세 UI를 조작했다. 로컬 mock API로 0→1→2 연속 증가, 2→1 확인 모달, 미확인 요청 0건, 확인 후 감소 요청의 `physicallyVerified=true`, 이어지는 재증가와 매 요청의 최신 room version을 검사했다. |
| 실패 후 최신 상태 | PASS | 확인된 감소 요청에 mock 409 `STALE_VERSION`을 반환하고 서버 수량·version을 앞서 변경했다. 화면은 성공으로 표시하거나 0으로 만들지 않고 `GET /v1/rooms`로 3개·v7을 다시 읽었으며, 다음 증가는 v7로 4개를 요청했다. |
| 모바일·데스크톱 | PASS | 390×900과 1440×1000에서 감소 모달, 44px 이상 `−/+` 버튼, 가로 넘침 0px, Escape 닫기와 감소 버튼 초점 복귀, console warning/error와 page error 0건을 확인했다. 대표 PNG는 `QA/screenshots/live-room-candle-decrease-confirm-390.png`, `QA/screenshots/live-room-candle-decrease-confirm-1440.png`이다. |
| PWA 캐시·운영 배포 | PASS | PR #173을 `dev`에 병합하고 Vercel production deployment `dpl_AKrVjfkwPw9p5AJavd8yxVzCUM9Z`로 배포했다. 고정 origin의 `index.html` SHA-256 `f5494dbadacd45e43a10b5a2b15fa1a5683d27f68359735320c82d7590cfed3f`은 병합 정본과 같고, 배포된 서비스 워커는 `SW_VERSION = 2026-09-22-2`와 `max-age=0, must-revalidate`를 반환했다. runtime config를 demo로 가로챈 hosted smoke에서 관리자·메이드 전체 1차 내비게이션, 360/390/768/1440px, console/page error 0건을 확인했다. |
| 운영 API 계약 | PASS(읽기 전용) | 운영 OpenAPI의 현재 버전은 0.5.1이며 `POST /v1/rooms/{roomId}/candles`의 operationId, 필수 `expectedRoomVersion/reasonCode/count`, `physicallyVerified` 기본 false 계약은 기존 0.5.0과 동일했다. 운영 인증·촛불 mutation은 실행하지 않았다. 전체 API 검사기의 버전 assertion도 0.5.1로 갱신해 128개 path·138개 operation을 확인했다. |
| `node scripts/check-workspace.mjs` | PASS | 단일 HTML 구문·정본 해시·주요 화면의 정적 계약을 검사했다. |
| 실제 운영 화면 352호 감소 | NOT RUN | 현장 회수 사실을 확인할 수 없으므로 운영 수량이나 이벤트를 변경하지 않았다. 프런트 배포 후 관리자가 실제 회수한 경우에만 확인한다. |

> 아래 과거 절의 `전날 배정` 표기는 당시 화면명과 검증 기록이다. 현재 활성 UI에서는 같은 흐름을 `내일 배정`으로 표시하고 별도의 `오늘 배정`을 함께 제공한다.

## 추가 검증 · 운영 예약 상세·변경 모달 복구

> 2026-09-22 `RMS_RUNTIME_MODE=demo python3 scripts/serve.py --port 4180`으로 로컬 HTTP를 실행했다. Browser plugin을 사용할 수 없어 Google Chrome 153 headless + Playwright로 `객실 → 350호 전체 상세 → 예약 관리 → 예약 상세·변경`을 실제 조작했다. 배포 OpenAPI v0.5.0의 조회 계약은 읽기 전용으로 확인했고, 예약 변경·취소 등 쓰기 요청은 로컬 fixture에서만 가로챘다.

| 항목 | 결과 | 실제 확인 내용 |
|---|---|---|
| 누락 원인 | 확인 | `POST /v1/reservations/bookability/preview`가 v0.5.0부터 필수로 받는 `guestCount`를 기존 프런트가 보내지 않았다. 상세 모달 렌더 전에 수행하는 preview가 400으로 중단되어 배포 화면에서 모달이 열리지 않는 경로를 확인했다. |
| 객실 상세 진입 | 통과 | `GET /v1/rooms/{roomId}`와 `GET /v1/reservations?roomId={roomId}`를 함께 읽은 뒤 기존 객실 상세 카드의 `예약 관리` 버튼으로 같은 정보구조의 모달을 열었다. |
| 인원 계약 | 통과 | 객실 유형 카탈로그의 `baseOccupancy`·`maxOccupancy`를 사용해 350호에 `기본 2명 · 최대 2명`을 표시했다. preview·PATCH에는 같은 `guestCount: 2`를 보냈고 최대 인원에서 `+` 버튼을 비활성화했다. |
| 상세·변경 행동 | 통과 | `예약 취소 / 다음 예약 등록 / 닫기 / 예약정보 수정 저장` 네 행동을 유지했다. 체크아웃을 1시간 늦춘 뒤 `PATCH /v1/reservations/{reservationId}`에 현재 version·멱등 키·운영 사유와 인원수를 보내고 모달이 닫히는 흐름을 확인했다. |
| 개인정보 | 통과 | 단건 응답의 `guestName`은 열린 모달의 현재 DOM에서만 사용하고 전역 예약 projection에는 복사하지 않았다. URL·요청 기록·console에 고객명·PIN·비밀값이 남지 않음을 확인했다. |
| 반응형·회귀 | 통과 | 360/390/768/1440px에서 모달의 가로 넘침이 없었고 기존 예약 등록·취소·객실 이동, 청소 배정·PIN·메이드 흐름의 브라우저 회귀도 통과했다. console warning/error와 page error는 0건이었다. |
| 운영 배포 | 통과(읽기 전용) | Vercel production 고정 origin의 `index.html` SHA-256이 로컬 정본 `6fdac9419395ce4a74dd36325a90b541c8d1926507b37a3bdad65e3a2b3cb021`과 일치했다. live·production·local runtime, 서비스 워커 `2026-09-22-1`, production origin CORS 204를 확인했다. hosted smoke는 runtime config만 demo로 가로채 전체 1차 내비게이션·네 너비·console/page error 0건을 확인했고 운영 로그인·mutation은 실행하지 않았다. |
| 대표 PNG | 통과 | `QA/screenshots/live-reservation-detail-api-modal-390.png`, `QA/screenshots/live-reservation-detail-api-modal-1440.png`에 API fixture로 열린 예약 상세·변경 모달을 저장하고 시각 확인했다. |

## 추가 검증 · 메이드 근무 가능일 상시 제출

> 2026-09-21 `RMS_RUNTIME_MODE=demo python3 scripts/serve.py --port 4174`로 로컬 HTTP를 실행했다. Browser plugin을 사용할 수 없어 Google Chrome 153 headless + Playwright로 메이드 제출·재제출과 관리자 집계·이력을 실제 조작했다. 운영 API는 읽기 전용으로 OpenAPI v0.5.0의 128개 path·138개 operation과 가능일 상시 제출 계약을 별도로 대조했으며, 운영 계정으로 쓰기 요청은 보내지 않았다.

| 항목 | 결과 | 실제 확인 내용 |
|---|---|---|
| 제출 안내·잠금 제거 | 통과 | 메이드 근무 일정에 `모든 요일 · 모든 시각 제출·수정 가능`을 표시하고 일요일 시작·마감에 따른 잠금, 마감 뒤 변경 요청 분기를 제거했다. |
| 월요일 00:00 | 통과 | 미제출 상태에서 7개 요일 버튼과 직접 제출 버튼이 모두 활성화됐고, 키보드 Enter로 요일 변경과 최초 제출을 완료했다. |
| 토요일 23:59 | 통과 | 기존 제출의 `제출 내용 수정`을 키보드로 열자 7개 요일과 `수정 내용 다시 제출`이 모두 활성 상태였다. |
| 직접 재제출 | 통과 | 최초 제출 뒤 별도 관리자 승인 없이 수정 화면을 열어 요일을 바꾸고 직접 재제출했다. 관리자 집계도 9/9 제출로 즉시 갱신됐다. |
| 이전 버전 보존 | 통과(브라우저·정적) | 재제출 뒤 관리자 근무 기록의 최신 제출 시각이 `8/17 00:00`으로 바뀌었다. 제출 때마다 새 version을 이력 배열에 추가하고 `submissionVersions`로 개수를 유지하는 경로를 정적으로 확인했다. |
| 운영 API 계약 | 통과(읽기 전용) | 배포 API OpenAPI v0.5.0에서 현재 주·다음 주를 어느 요일이든 직접 제출·변경하는 설명, `AVAILABILITY_WEEK_OUT_OF_RANGE`, `PAST_AVAILABILITY_DATE_NOT_ALLOWED`를 확인하고 폐기된 `OUTSIDE_AVAILABILITY_WINDOW`가 없음을 확인했다. |
| 뒤로·앞으로·모달 | 통과 | 근무 일정↔내 업무를 뒤로·앞으로 이동해 상태를 복원했고, 관리자 근무 기록 주차 선택 모달은 선택 뒤 닫히고 배경 잠금이 해제됐다. |
| 반응형·접근성 | 통과 | 360×800, 390×844, 768×900, 1440×900에서 가로 넘침 0px, 이름 없는 보이는 활성 컨트롤 0개, 근무 가능일 화면의 활성 버튼 44px 미만 0개였다. |
| 콘솔 | 통과 | 제출·재제출·역할 전환·관리자 집계·뒤로/앞으로·네 너비 확인 뒤 console warning/error와 page error 0건이었다. |
| 대표 PNG | 통과 | `QA/screenshots/maid-weekly-availability-anytime-390.png`에 모든 요일·모든 시각 안내와 7개 요일 수정 상태를 390×844 실제 브라우저 화면으로 저장하고 시각 확인했다. |

## 추가 검증 · Google Drive 객실 PIN 시트·청소 사진 이력

> 2026-09-04 최신 `origin/main` 기준 작업 브랜치를 `RMS_RUNTIME_MODE=demo python3 scripts/serve.py --port 4174`로 실행하고 Codex 인앱 브라우저에서 관리자·메이드 흐름을 실제 조작했다. 담당 메이드의 PIN 접근 기준은 `배정 통보 순간부터 최종 검수 전까지`다. Google Drive 쓰기·사진 서버 보관·실시간 다중 사용자 전파는 백엔드가 없는 정적 와이어프레임이므로 상태와 보안 경계만 시뮬레이션했다.

| 항목 | 결과 | 실제 확인 내용 |
|---|---|---|
| 객실 내보내기 분리 | 통과 | 관리자 객실 `내보내기`에서 CSV, 엑셀(.xlsx), `Google Drive 스프레드시트 비밀번호 업데이트` 세 행동을 구분했다. CSV·엑셀은 PIN 원문·고객 개인정보를 제외한다는 안내를 유지했다. |
| 시트 갱신 확인 | 통과(데모) | 확인창에 백엔드 지정 대상, `객실번호 · 비밀번호` 두 열, 전체 121객실, 현재 revision을 표시했다. 실행 뒤 121객실 완료 상태를 확인했고 PIN 변경 뒤에는 `재동기화 필요`로 바뀌었다. 실제 Google API 호출은 미구현이다. |
| 모달·키보드 | 통과 | 중첩 확인창에서 Escape를 누르면 내보내기 모달로 돌아가고 초점이 `Google Drive 스프레드시트 비밀번호 업데이트` 버튼으로 복귀했다. 첫 닫기 버튼에서 Shift+Tab은 마지막 확정 버튼으로 순환했다. 대화상자 `aria-labelledby` 연결도 확인했다. |
| 배정 순간 PIN | 통과(대표 상태) | 10:32 기준 시작 가능 13:00인 117호의 통보 카드에서 PIN `보기`가 활성화됐다. 332호 청소 중과 528호 현장 완료·업로드 대기에서도 조회가 활성화됐다. 검수 대기는 정적 상태 계약, 최종 승인·반려 뒤 차단은 정적 권한 조건으로 확인했다. |
| PIN 변경 즉시 반영 | 통과(동일 탭 역할 재로그인) | 관리자가 332호 PIN을 랜덤 변경한 뒤 메이드1로 다시 로그인하자 최신 변경 시각과 `실시간 반영` 안내가 유지됐고 새 값을 4자리로 조회했다. 알림에는 revision과 반영 사실만 있고 PIN 원문은 없었다. |
| 청소 내역 목록 | 통과 | 메이드1 `청소 내역`에 본인 수행 3건만 표시하고, 536호는 사진 3장·8/21 14:41 만료, 350호는 `7일 보관 만료 · 원본 삭제`, 각 제출 내용과 검수 결과를 함께 표시했다. |
| 사진·제출·검수 상세 | 통과 | 536호 상세에서 사진 3장, 제출 확인 내용 4항목, 제출 메모, 관리자 전체 승인 사유를 확인하고 사진 확대 모달을 열었다. 350호는 사진 버튼 0개와 만료 안내를 표시하면서 제출 확인 내용·메모·검수 텍스트를 유지했다. |
| 관리자 조회 | 통과 | 관리자 `메이드 → 상세·이력`의 `과거 청소 제출·사진`에서 김민지1의 3건, 보관 중·만료 상태와 각 전체 상세 진입점을 확인했다. |
| 권한 경계 | 정적 확인 | `cleaningHistoryRecord()`가 메이드에게 본인 `maidId` 제출만 반환하고 관리자는 전체를 조회한다. URL·알림·감사 이력·영속 저장소에 PIN·사진 원문을 넣지 않는 계약을 유지했다. |
| 뒤로·앞으로 | 통과 | 350호 과거 청소 상세에서 브라우저 뒤로가기로 본인 청소 내역 3건에 복귀하고, 앞으로가기로 같은 만료 상세를 복원했다. |
| 360·390·768·1440px | 통과 | Google 시트 확인 모달과 과거 청소 상세를 네 너비에서 확인했다. 모두 페이지 가로 넘침 0px, 보이는 버튼 44px 미만 0개, 접근성 이름 없는 버튼 0개였다. |
| 콘솔·정적 구문 | 통과 | 관리자·메이드 로그인, 시트 갱신, PIN 변경·조회, 알림, 청소 이력·사진 모달, 뒤로·앞으로, 반응형 확인 뒤 console warning/error 0건이었다. 단일 인라인 JavaScript 구문 분석과 `git diff --check`는 저장소 검증 명령으로 재확인했다. |

대표 증거는 `QA/screenshots/admin-room-pin-sheet-sync-1440.png`, `QA/screenshots/maid-assigned-pin-390.png`, `QA/screenshots/maid-cleaning-history-detail-390.png`, `QA/screenshots/maid-cleaning-history-expired-390.png`에 저장했다. 사진 보관기간은 검수 결정 시점부터 7일이며, 운영 백엔드는 만료 시 원본·미리보기·캐시를 삭제해야 한다.

## 추가 검증 · 관리자 완료 청소 최근 7일 검색

> 2026-09-04 최신 `origin/main`에서 새 작업 브랜치를 만들고 `RMS_RUNTIME_MODE=demo python3 scripts/serve.py --port 4174`로 실행했다. Codex 인앱 브라우저에서 관리자 로그인 후 `청소 → 완료`를 실제 조작했다.

| 항목 | 결과 | 실제 확인 내용 |
|---|---|---|
| 최근 7일 범위 | 통과 | 기준일 8월 15일을 포함한 8월 9일–15일을 표시했다. 범위 안 4건만 노출하고 8월 6일 기록은 제외했으며 완료 탭 숫자도 4로 일치했다. |
| 날짜별 구분 | 통과 | 현장 완료일 최신순으로 8월 14일 2건, 8월 13일 1건, 8월 12일 1건의 세 그룹을 표시했다. 각 그룹에 날짜·요일·건수를 함께 표시했다. |
| 객실번호 검색 | 통과 | `536` 입력 시 536호 1건과 날짜 그룹 1개만 남고 결과 요약이 `1건 표시 / 전체 4건`으로 갱신됐다. |
| 실제 수행자 검색 | 통과 | `김민지1` 입력 시 536호·332호 2건과 날짜 그룹 2개만 남았다. 현재 객실 담당이 아니라 과거 제출의 실제 수행자 스냅샷을 기준으로 검색했다. |
| 결과 없음·초점 | 통과 | `999` 입력 시 결과 없음 안내와 `검색어 지우기` 행동을 표시했다. 지우기 뒤 4건이 복원되고 초점은 같은 검색 입력에 유지됐다. |
| 상세·복귀 | 통과 | 수행자 검색 상태에서 536호 `사진·제출·검수 전체 보기`로 진입해 제출 확인 내용을 확인했다. 목록 버튼으로 복귀해도 `김민지1` 검색어와 2건 결과가 유지됐다. |
| 반응형·접근성 | 통과 | 360×800, 390×844, 768×900, 1440×900에서 가로 넘침 0px, 관련 입력·버튼 높이 44px 이상, 접근성 이름 없는 보이는 입력·버튼 0개였다. |
| 콘솔·정적 구문 | 통과 | 검색·상세·복귀·네 너비 확인 뒤 console warning/error 0건이었다. 단일 인라인 JavaScript 구문 분석과 저장소 정적 계약은 자동 검사로 재확인했다. |

대표 증거는 `QA/screenshots/admin-cleaning-completed-history-1440.png`와 `QA/screenshots/admin-cleaning-completed-search-390.png`에 저장했다. 객실·인명·사진은 데모 fixture이며 실제 최근 7일 조회, 사진 보관·권한과 동시 갱신은 운영 백엔드가 제공해야 한다.

## 추가 검증 · 관리자 설명 간소화와 도움말

> 2026-08-18 로컬 HTTP에서 관리자 오늘·객실 목록·352호 상세·간편 예약·오늘·내일 배정·주급 정산·청소 템플릿을 실제 조작했다. 상태·금액·이유·다음 행동은 본문에 유지하고, 조작 순서와 계산 기준만 `ⓘ` 도움말로 옮겼다.

| 항목 | 결과 | 실제 확인 내용 |
|---|---|---|
| 기본 설명 간소화 | 통과 | 관리자 본문에서 `스냅샷`, `fixture`, `PIN lease`, `이력 연결키`, `불변 사용자 ID`, `다중 예약 원장`, `원장 비연결` 노출 0건을 확인했다. 상단의 `데모 화면 · 실제 운영 데이터 아님` 한 줄은 데이터 경계로 유지했다. |
| 도움말 적용 | 통과 | 객실 상태, 객실 기본정보·예약·투숙 상태, 간편 예약, 내일 청소 배정·랜덤 배정·결과 수정, 주간 근무 기록, 주급 정산, 청소 템플릿의 필요한 사용법을 제목 옆 `ⓘ`로 제공했다. |
| 아이콘·접근성 | 통과 | 도움말 표시 문자는 모두 `ⓘ`이며 19px 아이콘과 제목 사이 7px 간격을 확인했다. 누르기 쉬운 44×44px 버튼 크기는 유지했다. 각 버튼에 구체적인 접근성 이름과 `aria-controls`·`aria-expanded`, 열린 패널에 `role="tooltip"`·`aria-describedby`가 연결됐다. |
| 열기·닫기·초점 | 통과 | 마우스 클릭과 키보드 Enter·Space로 열고 Escape 또는 바깥 클릭으로 닫았다. Escape 뒤 초점은 같은 `ⓘ` 버튼으로, 객실 정보 수정 모달을 닫은 뒤에는 `객실 정보 수정` 버튼으로 돌아왔다. |
| 모바일 도움말 | 통과 | 360px에서 패널 너비 336px, 390px에서 366px로 좌우 12px 안에 표시되고 하단 내비게이션 위에 고정됐다. 768·1440px에서는 제목 아래 320px 패널로 표시됐다. |
| 반응형·접근성 이름 | 통과 | 360/390/768/1440px의 위 일곱 관리자 화면에서 문서 가로 넘침 0px, 접근성 이름 없는 보이는 버튼 0개를 확인했다. |
| 콘솔·구문 | 통과 | 위 화면·도움말·객실 수정 모달 흐름에서 console warning/error 0건, 단일 인라인 JavaScript 구문 분석과 `git diff --check` 통과를 확인했다. |

대표 증거는 `QA/screenshots/admin-copy-cleanup-1440.png`와 `QA/screenshots/admin-info-tooltip-390.png`에 저장했다.

## 추가 검증 · 메이드 설명 간소화와 도움말 (이전 체크리스트 화면 · 대체됨)

> 2026-08-18 로컬 HTTP에서 메이드 내 업무·근무 일정·알림·주급·더보기·528호 청소 상세·내 업무 이력을 실제 조작했다. 객실·순서·시각·상태·금액·필수 체크·필수 사진·다음 행동은 유지하고 구현 설명만 제거했다. 아래 `통과`는 당시 체크리스트 포함 화면의 실제 기록이며, 최신 사진 전용 화면의 검증 근거로 사용하지 않는다.

| 항목 | 결과 | 실제 확인 내용 |
|---|---|---|
| 기본 설명 간소화 | 통과 | 모든 메이드 화면에서 시나리오 코치 0개, `스냅샷`, `fixture`, `PIN lease`, `수익 원장`, `현재 탭`, `실제 서버`, `영속`, `제출/회차` 노출 0건을 확인했다. 상단의 `데모 화면 · 실제 운영 데이터 아님`은 데이터 경계로 유지했다. |
| 핵심 정보 유지 | 통과 | 근무 가능일·마감·제출 상태, 통보된 객실과 순서, 시작 가능 시각, 청소 진행, 필수 체크·사진 수, 재촬영, 개인정보 금지, 주급 확정·대기·지급 상태와 `앱은 송금하지 않음` 경고를 본문에서 확인했다. |
| 도움말 적용 | 통과 | 근무 가능일, 배정된 내 업무, 내 업무의 한 객실씩 진행 규칙, 월–일 주급 계산, 알림 설정, 구역별 카메라·갤러리·재촬영 방법을 해당 제목 옆 `ⓘ`로 제공했다. 별도 사용법이 필요 없는 알림 목록에는 도움말을 추가하지 않았다. |
| 청소 상세 | 통과 | 528호에서 버전·템플릿 고정·레이아웃 보류·저장 방식 설명 대신 `필수 사진 9장`, 구역별 체크·사진, 진행 수치, 개인정보 경고와 바로 촬영·갤러리 버튼을 우선 표시했다. 진행 타임라인은 시각과 `대기`만 표시했다. |
| 이력·모달 | 통과 | `내 업무 이력`에서 내부 작업 ID와 저장 방식 문구 없이 업무 결과와 시각만 표시했다. 계정·알림·사진 모달도 메이드에게 필요한 상태와 행동만 남겼다. |
| 아이콘·상호작용 | 통과 | `ⓘ`는 19px 글리프·22×22px 아이콘 박스·44×44px 누르기 영역·제목과 7px 간격으로 표시했다. 클릭으로 열고 Escape로 닫은 뒤 같은 버튼으로 초점이 돌아왔으며 `aria-controls`·`aria-expanded`·`aria-describedby`가 연결됐다. |
| 360·390·768·1440px | 통과 | 여섯 메이드 화면을 네 너비에서 확인해 문서 가로 넘침 0px, 보이는 활성 버튼 44px 미만 0개, 노출된 버튼의 접근성 이름 누락 0개를 확인했다. 390px 도움말 패널은 좌우 12px, 너비 366px로 하단 내비게이션 위에 표시됐다. |
| 콘솔·구문 | 통과 | 위 화면·도움말·업무 이력 흐름에서 console warning/error 0건, 단일 인라인 JavaScript 구문 분석과 `git diff --check` 통과를 확인했다. |

대표 증거는 `QA/screenshots/maid-copy-cleanup-390.png`와 `QA/screenshots/maid-info-tooltip-390.png`에 저장했다.

## 추가 검증 · 관리자 대시보드 오늘·이번 주 청소비

> 2026-08-18 로컬 HTTP에서 관리자 첫 화면과 `메이드 → 주급 정산`을 실제 조작했다. 금액·인명·수익 기록은 기능 확인용 데모이고 앱은 실제 송금을 실행하지 않는다.

| 항목 | 결과 | 실제 확인 내용 |
|---|---|---|
| 오늘 예상 | 통과 | 운영 기준일 8월 15일의 확정 30,000원 + 검수 대기 최대 56,000원 = 검수 통과 시 예상 86,000원, 3건으로 표시 |
| 이번 주 예상 | 통과 | 8월 10일–16일의 확정 188,000원 + 검수 대기 최대 56,000원 = 검수 통과 시 예상 244,000원, 11건으로 표시 |
| 집계 범위 | 통과 | 확정·검수 대기만 합산하고 미시작·청소 중·업로드 대기를 제외. 폭탄방 검수 대기 가능액은 확정액이 아니라 `최대 +56,000원`으로 분리 표시 |
| 주급 정산 이동 | 통과 | 카드 전체를 누르면 관리자 `메이드 → 주급 정산`과 `2026년 8월 10일(월)–16일(일)` 주차가 선택되고, 확정 188,000원·검수 전 예상 244,000원·대기 56,000원이 대시보드와 일치 |
| 날짜 탐색 기준 | 통과 | 객실판 날짜를 8월 17일로 바꿔도 비용 카드는 명시한 운영 기준일 8월 15일·현재 주차 8월 10일–16일을 유지하고 같은 주급 주차로 이동해 미래 빈 주차가 과거 지급 내역으로 잘못 연결되지 않음 |
| 키보드·포커스 | 통과 | 실제 `<button>` 카드가 Enter·Space로 정산 화면을 열고 전환 뒤 `#main-content`로 포커스 이동. 접근성 이름은 `청소비 예상 지출`과 오늘·이번 주 금액 확인, 주급 정산 이동 목적을 간결하게 알림 |
| 뒤로·앞으로 | 통과 | 뒤로가기는 8월 15일 관리자 첫 화면과 카드를, 앞으로가기는 같은 주급 정산 주차를 복원 |
| 관리자 권한 | 통과 | 메이드 역할로 전환하면 청소비 예상 카드 0개, 관리자 복귀 시 1개로 확인 |
| 360·390·768·1440px | 통과 | 네 너비 모두 페이지 가로 넘침 0px, 보이는 활성 버튼 44px 미만 0개, 접근성 이름 없는 버튼 0개. 390×844와 1440×1000 대표 PNG 저장 |
| 콘솔 | 통과 | 날짜 경계·권한 전환·주급 이동·네 반응형 너비 확인 뒤 warning/error 0건 |

## 추가 검증 · 8월 객실 마스터·객실 정보 수정·투숙/공실

| 항목 | 결과 | 실제 확인 내용 |
|---|---|---|
| 객실 정본·초기 투숙 | 정적 확인 | 전체 목록 121개와 `INITIAL_OCCUPIED_ROOMS` 초기 투숙 seed 11개 `139·358·359·449·458·461·553·558·559·628·629호`를 확인. 초기 투숙 seed는 최초 투숙/공실 값일 뿐 별도 객실 타입이나 영구 마스터 상태가 아님 |
| 타입 집계 | 통과 | 스탠다드 22, 프리미어 51, 파셜 오션뷰 13, 패밀리 투룸 35개로 `8월` 시트와 일치 |
| 정본 청소요금 | 통과(대표 화면) | 553호 스탠다드 16,000원 표시와 프리미어 변경 뒤 20,000원 표시를 실제 확인. 파셜 오션뷰·패밀리 투룸과 전체 원장 일치는 정적 계약 범위 |
| 건물 지도 보완 | 통과(정적·브라우저) | 시트 미기재 11실을 `139·449·553호=C`, `358·359·458·461·559·628·629·762호=B`로 보완하고 목록 카드에서 11실을 모두 대조했다. 지도상 15번과 43번 사이의 끊긴 구간은 연결 동선으로 사용하지 않음 |
| 엘리베이터 집계 | 통과(정적·브라우저) | 전체 121실이 A 33, B 29, C 59, 미기재 0개이며 호수 끝자리 지도 구역과 일치. 간편 예약 객실 행에서도 보완된 엘리베이터 위치를 확인했다. 762호는 B 엘리베이터가 확정됐고 `현재 투숙 상태 확인 필요` dataIssue만 유지 |
| 투숙/공실 단순화 | 통과(대표 화면) | 553호는 별도 장기투숙 패널 없이 `투숙 중`과 `지금 체크아웃`, `투숙 중 청소 요청`만 표시했다. 체크아웃 뒤에는 `공실`만 표시함 |
| 객실 정보 수정 | 통과(대표 화면) | 관리자 목록의 553호 초기값 C와 762호 초기값 B를 확인했다. 762호 수정 폼은 B를 미리 선택하고 객실번호 읽기 전용·타입·엘리베이터 편집·새 작업부터 적용 안내를 유지함 |
| 762호 dataIssue 해제 | 통과 | 762호 수정 폼에서 현재 투숙 상태를 비워 둔 채 확정하면 상태 선택으로 초점이 이동하며 보류를 유지했다. 공실을 선택해 확정하면 B 엘리베이터는 유지되고 `정보 확인 필요`만 해제되어 `고객 배정 가능` 흐름으로 전환됨 |
| 수동 체크아웃 | 통과(대표 화면) | 553호 `지금 체크아웃` 확인창에서 예정 `미입력`, 실제 `8월 15일 10:32`, 결과 `공실 · 퇴실 청소 필요`를 확인. 확정 뒤 예정은 계속 미입력, 실제 시각은 별도 보존되고 청소 작업은 배정 준비 1건으로 전환됨. 미시작 청소가 배정된 117호는 담당·회차를 유지한 채 13:00→10:32 일정 변경 이력과 김민지1 대상 통보를 남겼고, 같은 회차 PIN을 먼저 조회한 경우 기존 lease·원문을 폐기한 뒤 체크아웃을 완료함 |
| 배정 화면 위치 | 통과 | 시나리오 2의 청소대상 6행에 `C / B / C / C / A / C 엘리베이터`를 호수·타입·요금과 함께 표시 |
| 내보내기 | 통과(정적·모달) | 전체 내보내기 모달이 121객실·객실 유형·엘리베이터 위치·정본 단가·정보 상태·`투숙 중/공실`·예정/실제 체크아웃 포함과 PIN 원문·고객 개인정보 제외를 안내함. 정적 계약에서 미기재 엘리베이터 0실을 확인 |
| 권한·최신 상태 | 통과(대표 화면) | 관리자에서 저장·체크아웃을 실행한 뒤 메이드 역할로 전환하자 `객실 정보 수정`과 `지금 체크아웃` 액션이 모두 0개로 차단됨. 온라인·최신 fingerprint 재검증은 정적 경로 확인 |
| 뒤로·앞으로 | 부분 통과 | 객실 정보 수정 모달을 Escape로 닫자 원래 `객실 정보 수정` 버튼으로 포커스가 복귀했다. 전체 브라우저 뒤로·앞으로 왕복은 이번 확인 범위에 포함하지 않음 |
| 360·390·768·1440px | 통과 | 객실 정보 수정 폼과 수동 체크아웃 확인창 모두 네 너비에서 가로 넘침 0px, 보이는 버튼 최소 높이 44px, 접근성 이름 없는 버튼 0개. 모바일 바텀시트와 데스크톱 대화상자 적층을 실제 확인함 |
| 콘솔 | 통과 | 553호 정보 수정·수동 체크아웃, 762호 확정, 메이드 권한 차단, 네 너비 확인 뒤 warning/error 0건 |

8월 시트의 11개 점유 표시는 초기 투숙 seed로만 사용한다. 실제 운영 상태는 `투숙 중 / 공실`로 수동 전환할 수 있고, 고객 배정 가능 여부는 정보 확인·청소·예약·운영 중지 상태를 함께 보고 계산한다. 청소 단가는 시트 정본 16,000/20,000/20,000/30,000원이다. 건물 지도로 762호의 B 엘리베이터는 확정됐으며, 근거가 모호한 현재 투숙 상태만 dataIssue로 보류한다.

## 추가 검증 · 타입별 청소 사진 템플릿 (이전 체크리스트 포함 화면 · 대체됨)

참고 사진은 파일 구조·첫 객실 표지 사진·정적 코드로 대조했고, 원본은 앱과 저장소에 반입하지 않았다. 관리자 청소 템플릿과 메이드 528호 청소 상세는 실제 브라우저에서 열고 클릭했다. 아래 `통과`는 체크리스트가 있던 당시 대표 화면의 실제 확인 결과이며, 최신 사진 전용 템플릿·수행·완료·제출 화면의 검증 근거가 아니다. 템플릿 편집·게시 서버나 121실 전체 레이아웃 확정을 뜻하지도 않는다.

| 항목 | 상태 | 정적 범위·실제 확인 내용 |
|---|---|---|
| 참고 사진 매핑 | 정적 확인 | 총 9객실·123장: 프리미어 651·540·455호 42장, 파셜 오션뷰 639·641·536호 42장, 패밀리 투룸 645·542호 28장, 스탠다드 750호 11장 |
| 객실 번호 근거 | 정적 확인 | 폴더명·파일명·EXIF에는 호실이 없어 각 폴더 첫 객실 표지 사진을 육안 확인해 매핑. 파일명만으로 자동 매칭하지 않음 |
| 원본 비반입 | 정적 확인 | `PHOTO_TEMPLATE_EVIDENCE`에는 객실 번호·장수·공간 요약만 있고 원본 파일·썸네일·로컬 경로는 HTML에 넣지 않은 구조 확인 |
| 타입별 규칙 | 정적 확인 | `TYPE_PHOTO_GROUPS`에 스탠다드 필수 8+선택 1, 프리미어 9+1, 파셜 오션뷰 11+1, 패밀리 투룸 9+1 촬영 구역 정의 확인 |
| 타입별 고정 구성 | 정적 확인 | `TYPE_LAYOUT_PROFILES`에 스탠다드 10, 프리미어 11, 파셜 오션뷰 13, 패밀리 투룸 15개 퇴실 청소 슬롯을 만드는 고정 공간 수 정의 확인 |
| 동일 타입 고정 계약 | 통과 | 같은 타입의 모든 객실이 같은 슬롯 서명을 사용하며 객실별 선택·최소 공통값·확인 보류 상태가 없음 |
| 정본 단가 연결 | 통과(대표 화면) | 관리자 템플릿과 메이드 528호 상세에서 프리미어 20,000원과 퇴실 청소 v5 스냅샷을 확인. 다른 타입·배정·검수·주급의 정본 단가 일치는 정적 경로 확인 범위 |
| 작업 스냅샷 | 정적 확인 | `templateCatalog()`의 12개 조합과 `templateSnapshotFor()`의 작업 생성 시 정본 단가·예상시간·체크·사진 규칙 고정 경로 확인 |
| 관리자·메이드 연결 | 통과(대표 화면) | 관리자 4타입 템플릿 목록·상세와 메이드 528호 읽기 전용 퇴실 청소 스냅샷·촬영 슬롯을 확인. 전체 편집·저장·새 작업 버전 분리는 이번 브라우저 범위에 포함하지 않음 |
| 원본 개인정보 | 주의 · 이전 기록 | 첫 객실 표지 사진 일부에 운영 연락처 등 개인정보성 정보가 보여 원본을 앱 자산으로 쓰지 않았다. 당시에는 켜진 TV 화면 제외로 기록했으나, 이 안내는 새 퇴실 청소 `v7`의 중립 화면 TV 작동 증빙으로 대체됨 |
| 뒤로가기 | 통과 | 관리자 패밀리 투룸 템플릿 상세에서 `템플릿`으로 돌아가기 버튼을 눌러 목록 복귀 성공 |
| 반응형·접근성·회귀 | 통과(대표 화면) | 관리자 템플릿과 메이드 528호를 360/390/768/1440px에서 확인한 결과 모두 가로 넘침 0px. 모바일 화면의 현재 보이는 버튼 최소 높이 44px, 접근성 이름 없는 버튼 0개 |
| 콘솔 | 통과 | 위 대표 화면·네 너비·뒤로가기 확인 뒤 warning/error 0건 |

참고 표본 9실·123장은 촬영 항목의 근거일 뿐 객실별 구조 차이의 근거가 아니다. 공간 구성은 객실 타입별 운영 정본으로 고정하며 121실 모두 객실번호에 매칭된 타입 템플릿을 사용한다.

## 추가 검증 · 메이드 구역별 체크·즉시 카메라 (이전 검증 · 대체됨)

2026-08-18 로컬 HTTP와 인앱 브라우저에서 시나리오 3의 메이드 528호를 실제 조작했다. 자동화는 파일 선택기와 입력 속성·상태 전이를 검증했지만, 실기기 후면 카메라는 미검증이다. 아래 `통과`는 체크리스트와 사진을 함께 사용하던 이전 화면의 실제 기록으로만 보존하고 최신 사진 전용 화면에는 승계하지 않는다.

| 항목 | 상태 | 실제 확인 결과 |
|---|---|---|
| 구역별 통합 | 통과 | 기존 체크 4개와 프리미어 사진 슬롯 10개가 현관·침실·거실·수납·주방·욕실·선택 증빙 7개 카드에 배치됨. 제출 스냅샷의 체크·사진 ID와 필수 9슬롯 유지 |
| 체크·사진 독립 | 통과 | 사진 1장 선택 전후 체크 완료는 4/4로 불변이고, 필수 사진 누락은 7→6으로만 감소. 모든 필수 사진 전에는 `남은 청소 확인 0 · 사진 N`, 완료 뒤에만 `현장 완료` 활성화 |
| 바로 촬영 입력 | 통과(브라우저) | 10개 슬롯 모두 `accept="image/*" capture="environment"`, 단일 파일 입력이며 `바로 촬영` 클릭에서 파일 선택기 발생·해당 슬롯만 `현장 촬영 완료`로 변경. 비이미지 파일은 상태 불변으로 차단 |
| 갤러리 대안 | 통과(정적·렌더) | 10개 슬롯 모두 별도 `accept="image/*"` 입력을 가지며 `capture` 없음. 카메라와 같은 슬롯·수행 회차 검증 및 미리보기 경로 사용 |
| 현재 사진 1장 | 통과 | 선택 후 실제 `blob:` `<img>` 미리보기 표시. 삭제 후 `필수 사진 없음`·`바로 촬영`으로 복귀하고 현장 완료 잠금. 재촬영 교체 성공 뒤 같은 슬롯의 이전 객체 URL 해제 |
| 가짜 완료 제거 | 통과(정적) | `add-task-photo`·`add-task-photos`와 파일 선택 없이 완료 처리하던 안내·핸들러 0건 |
| 개인정보·메모리 | 통과(브라우저·정적) | 파일명은 화면에 0건, `blob:` URL·파일명은 URL과 `history.state`에 0건. 촬영 객체에는 파일명 필드가 없고 초기화·시나리오 교체 시 task/submission 객체 URL을 해제하는 정적 경로 확인 |
| 제출·관리자 검수 | 통과 | 필수 9슬롯을 완료해 현장 완료→전체 제출. 관리자 528호 갤러리 9장 중 실제 `blob:` 이미지 7장·기존 데모 2장이 보이고, 확대 화면에 `현장 촬영 · 카메라 · 검증 완료` 표시 |
| 반응형·터치 | 통과 | 360/390/768/1440px 가로 넘침 0px. 360·390은 1열, 768·1440은 2열. 카메라·갤러리·삭제 버튼 최소 높이 54px |
| 접근성·키보드 | 부분 확인 | 구역 카드의 보이는 버튼·체크 28개는 접근성 이름 누락 0건이며 촬영·삭제 뒤 같은 슬롯 촬영 버튼으로 포커스 복원. 자동화 키보드 입력으로 네이티브 파일 선택기를 여는 동작은 브라우저 제한으로 별도 확인 필요 |
| 콘솔·정적 구문 | 통과 | 전체 흐름·네 너비·관리자 확대 뒤 console warning/error 0건. 인라인 JavaScript 1개 구문 분석과 `git diff --check` 통과 |
| 물리 후면 카메라 | 실기기 확인 필요 | `capture="environment"`는 지원 기기에 후면 카메라를 요청하는 힌트다. 데스크톱 자동화의 파일 선택기 성공을 모바일 후면 카메라 실행 성공으로 기록하지 않음 |

두 대표 파일은 최신 사진 전용 화면으로 교체했으며, 이 이전 체크리스트 포함 결과는 위 본문 기록으로만 보존한다.

## 추가 검증 · 메이드 체크리스트 제거·구역별 사진 전용

> 최신 정책은 메이드 템플릿·수행·현장 완료·전체 제출에서 체크리스트를 완전히 제거하고 구역별 사진만 사용한다. 2026-08-18 Codex 인앱 브라우저로 확인한 아래 항목은 `tv-on` 추가 전 `v6` 사진 전용 화면의 회귀 기준이며, 새 `v7` TV 증빙의 구현·검증 근거는 다음 섹션에 별도로 기록한다. 모바일 실물 카메라는 별도 한계로 남긴다.

| 항목 | 상태 | 확인 내용 |
|---|---|---|
| 체크리스트 완전 제거 | 통과 | 메이드 332·528호 청소 상세에서 체크리스트 제목·체크박스·체크 진행 수·`필수 체크`·`청소 확인` 문구 0건 확인 |
| 구역별 사진 전용 | 통과 · `v6` 회귀 | 332호에 현관·침실·거실·수납·주방·욕실·선택 증빙 7개 카드, 사진 슬롯 10개(필수 9·선택 1)만 표시됨. 이 수는 기존 `v6` 스냅샷 보존 기준이며 새 `v7`의 TV 슬롯 수가 아님 |
| 현장 완료 게이트 | 통과 · 브라우저+정적 | 332호 필수 사진 9장 누락과 528호 전송 실패 사진이 완료를 잠그며, 소스에서도 필수 사진 완료·처리 중·실패만 재검증함 |
| 전체 제출 게이트 | 부분 통과 | 528호 필수 사진 1장 전송 실패를 재시도한 뒤 9/10 사진·6/6 필수 구역 완료와 `청소 전체 제출` 활성화를 확인했다. 신규 제출은 빈 체크 객체와 사진 상태만 저장·검증하며 실제 제출 클릭은 실행하지 않음 |
| 바로 촬영·갤러리 | 통과 · 선택기 | 카메라 입력 `accept="image/*" capture="environment"` 10개와 capture 없는 갤러리 입력 10개를 확인하고 두 버튼의 파일 선택기 열림을 확인함. 실제 파일 선택은 실행하지 않음 |
| 사진 교체·삭제 | 정적 확인 | 슬롯당 현재 사진 1장, 성공 뒤 이전 객체 URL 해제, 삭제 뒤 필수 사진 미완료 복귀 로직을 확인함. 이번 자동화에서 실제 파일 교체·삭제는 실행하지 않음 |
| 관리자 검수 연결 | 통과 | 639호 과거 `v6` 제출도 파셜 오션뷰 타입의 당시 고정 12개 슬롯으로 보존되고 관리자 검수 12개 슬롯과 ID·순서·라벨·필수 여부가 일치함. 528호 신규 `v7` 11개 슬롯 제출까지 끝단 검수 연결 확인 |
| 360·390·768·1440px | 통과 | 네 너비의 문서 가로 넘침 0px, 모바일 1열·768/1440px 2열, 보이는 촬영 컨트롤 최소 높이 54px 확인 |
| 접근성·키보드 | 부분 통과 | 촬영·갤러리 버튼의 객실·구역·슬롯 접근성 이름과 마우스 파일 선택기 열림을 확인함. 키보드 파일 선택기와 촬영·삭제 뒤 포커스 복귀는 이번 자동화에서 확인하지 못함 |
| 콘솔·정적 구문 | 통과 | 확인 화면 console warning/error 0건, 인라인 JavaScript 1개 구문 분석 통과 |
| 대표 PNG 교체 | 이전 결과만 보존 | 같은 파일명은 최신 `v7` TV 필수 촬영 화면으로 교체했다. `v6` 결과는 이 표의 수치와 문장만 회귀 기록으로 보존한다. |
| 물리 후면 카메라 | 실기기 확인 필요 | `capture="environment"`는 지원 기기에 후면 카메라를 요청하는 힌트이므로 데스크톱 파일 선택기 성공과 실제 모바일 카메라 실행을 구분해 기록 |

## 추가 검증 · 켜진 TV 화면 필수 촬영

> 최신 결정은 네 객실 타입의 새 퇴실 청소 `v7`에 `tv-on` 필수 슬롯을 별도로 하나씩 두는 것이다. 기존 `v6` 작업·제출·검수는 당시 사진 슬롯·촬영 상태·검수 증빙을 유지하고 TV 슬롯을 소급 추가하지 않는다. 2026-08-18 Codex 인앱 브라우저에서 메이드 촬영·삭제·현장 완료·전체 제출과 관리자 검수·확대 보기를 실제로 연결해 확인했다.

| 항목 | 상태 | 실제 확인 결과 |
|---|---|---|
| 네 타입 규칙 | 통과 · 정적+브라우저 | 스탠다드·프리미어·파셜 오션뷰·패밀리 투룸의 퇴실 청소에 전용 `TV` 구역과 필수 `tv-on`이 정확히 한 개씩 있고, 관리자 템플릿 목록·프리미어 상세에 반영됨 |
| 표시 이름·안내 | 통과 | 528호 메이드 상세에서 `TV 켜짐·화면 출력 확인 · 필수`와 개인정보 없는 입력 화면 안내가 별도 구역으로 노출됨 |
| 타입별 고정 슬롯 수 | 통과 | 관리자 템플릿 목록에서 스탠다드 10, 프리미어 11, 파셜 오션뷰 13, 패밀리 투룸 15개 고정 슬롯 확인 |
| 중립 TV 화면·개인정보 | 통과 · 데모 | 테스트에는 계정·QR·알림·방송 장면이 없는 `INPUT 1 · NO SIGNAL` 합성 이미지만 사용했고 파일명·`blob:` URL은 화면·URL·history에 노출하지 않음. 실제 촬영 내용 자동 판별은 구현하지 않음 |
| 필수 사진 게이트 | 통과 | TV 사진이 없을 때 `남은 필수 사진 8장`, 촬영 뒤 7장, 삭제 뒤 다시 8장으로 잠겼다. 전체 필수 사진을 채운 뒤에만 `현장 완료`, 이어서 `청소 전체 제출`이 활성화됨 |
| 스냅샷 불변·마이그레이션 | 통과 | 새 작업만 `v7`을 사용한다. 사진은 일반 이미지 종류가 아니라 정확한 슬롯 ID가 같을 때만 이어받는다. 기존 `v6` 639호 제출은 TV를 소급 추가하지 않고 당시 파셜 오션뷰 고정 12개 슬롯으로 보존됨 |
| 관리자 검수 연결 | 통과 | 528호 전체 제출 뒤 관리자 검수에 같은 TV 라벨·필수 사진이 나타났고, 확대 대화상자에서 촬영 시각과 `현장 촬영 · 카메라 · 검증 완료`를 확인함 |
| 반응형·접근성·콘솔 | 부분 통과 | 360/390/768/1440px 가로 넘침 0, 보이는 버튼 44px 미만 0, 중복 ID 0, 촬영·갤러리·삭제·확대 버튼의 객실·구역·슬롯 접근성 이름과 console warning/error 0건 확인. 키보드로 파일 선택기를 여는 동작과 물리 후면 카메라는 이번 자동화에서 확인하지 못함 |
| 대표 PNG | 통과 | `QA/screenshots/maid-tv-on-required-390.png`(390×844)와 `QA/screenshots/admin-tv-on-inspection-1440.png`(1440×1000)을 실제 브라우저 PNG로 저장하고 시각 확인 |

## 결과 요약

배정 대상일의 체크아웃 fixture 4건과 연박 청소 신청 fixture 1건이 청소대상 객실에 자동 포함되고, 기존 직접 등록 1건과 출처별로 구분되는지 확인했다. 객실 호수·타입·요금·특수 시각과 `가능` 메이드만 표시하는 기존 배정 규칙을 유지하면서 `전체 + 네 객실 타입` 필터에 대상 수와 객실당 고정 청소 요금을 표시했다. 객실 행에서는 담당만 고르고, 별도 `메이드별 청소 순서` 보드에서 전체 배정을 메이드별 1–N번으로 조정하도록 분리했다. `청소대상 직접 등록`에서 1208호 퇴실 청소를 추가하자 목록이 6건에서 7건으로 늘고 프리미어 타입 필터로 자동 전환됐으며 같은 객실·청소 유형의 재등록은 차단됐다.

최종 통합본에서 9명 중 월요일 근무 가능·활성 메이드 7명을 후보로 두고 미배정 5건을 랜덤 배정했다. 기존 통보 350호·332호·639호의 담당과 순서는 그대로였고, 새 729·756·211·142·352호는 기존 확정액이 없는 다섯 후보에게 나뉘었다. 별도 메이드별 작업량·동선 비교판은 노출하지 않고, 랜덤 결과 아래 메이드별 객실 카드에서 담당·1–N 순서와 카드 제목 오른쪽의 총 청소요금을 함께 확인한다.

전체 여섯 객실 중 401호 한 건만 새로 배정한 상태에서 나머지 402·412호가 미배정이어도 `배정된 객실만 저장·통보`가 활성화되는지 확인했다. 저장 뒤 누적 통보는 4건, 미배정 대기는 2건이었고 저장 버튼은 다시 비활성화되어 기존 통보 3건을 중복 기록하지 않았다. 김민지1의 `내 업무`에는 새로 통보된 401호가 보이지만 미배정 402·412호는 보이지 않았다.

예약 예정 시각을 기준으로 얼리 체크인·레이트 체크아웃을 자동 판정하도록 확장했다. 체크인 15:00은 얼리 1시간, 14:00은 얼리 2시간, 체크아웃 13:00은 레이트 2시간으로 표시됐고 정확히 16:00·11:00에서는 특수 상태가 제거됐다. 예약 저장 결과가 객실 카드·상세·필터와 청소 배정 일정에 동일하게 반영되는지 확인했다.

메이드 203호 청소 중 화면에서 이미지 3장을 한 번에 선택해 미리보기 3개를 확인하고 한 장을 개별 제거한 뒤, 메모와 이미지 2장을 객실 특이사항으로 등록했다. 같은 탭에서 관리자 역할로 전환해 203호 객실 상세의 등록자·시각·유형·메모·이미지 2장과 확대 대화상자를 확인했다. 사진만 등록, 메모만 등록, 개인정보 형식 차단, 타 메이드 302호 직접 URL 진입 차단도 각각 별도 상태에서 확인했다.

폭탄방 신고 선결 결정과 객실 단위 산식 로직은 기존 브라우저 검증 범위다. 정본 단가 기준 203호(프리미어)는 기본 20,000원 + 동일 금액 추가 20,000원 = 40,000원, 302호(파셜 오션뷰) 미인정 승인은 기본 20,000원이어야 한다. 관리자 검수·원장과 메이드 주급·이력의 새 금액 일치는 다시 확인하기 전까지 `재검증 예정`이다.

## 추가 검증 · 메이드 주간 근무표 간결 표시

| 항목 | 결과 | 실제 확인 내용 |
|---|---|---|
| 제목 | 통과 | 관리자 전날 배정 패널 제목이 `메이드 주간 근무표` 1건이고 기존 `메이드 주간 가능 현황`은 0건 |
| 셀 표시 | 통과 | 3명 × 7일 총 21개 셀의 화면 텍스트가 `✓ / ×` 한 글자뿐이며 `가능 / 불가 / 미제출` 한글 반복 0건 |
| 접근성 이름 | 통과 | 21개 상태 모두 `김민지1 월요일 근무 가능` 형식으로 메이드명·요일·상태를 포함한 이미지 역할 이름 제공 |
| 범례 | 통과 | 표 아래 `✓ 가능 · × 불가 · — 미제출` 범례를 유지해 색에 의존하지 않고 도형 의미를 확인 가능 |
| 담당 후보 유지 | 통과 | 월요일 담당 드롭다운은 `김민지1 (근무 가능) / 이서연 (근무 가능)`만 표시하고 김민지2는 계속 제외 |
| 배정 상호작용 | 통과 | 401호를 김민지1에게 선택하자 담당값 `m1`, 순서 보드 2번째, 김민지1 레인 401호가 함께 갱신 |
| 360·390·768·1440px | 통과 | 네 너비 모두 근무표 내부 가로 넘침 0px, 페이지 가로 넘침 0px |
| 콘솔 | 통과 | 최종 인앱 브라우저 warning/error 0건 |

## 추가 검증 · 메이드 근무 가능일 제출 시간

> 이 절은 2026-09-21의 `메이드 근무 가능일 상시 제출` 정책으로 대체됐다. 아래 일요일 12:00–23:59 제한과 마감 뒤 변경 요청 기록은 이전 구현의 감사 근거일 뿐 현재 동작이 아니다.

> 2026-08-18 로컬 HTTP의 인앱 브라우저에서 일요일 제출 시작·마감 경계와 메이드 모바일 화면을 확인했다.

| 항목 | 결과 | 실제 확인 내용 |
|---|---|---|
| 제출 시간 안내 | 통과 | 메이드 근무 일정 배너에 `일요일 12:00부터 23:59까지 제출 가능`을 표시하고, `ⓘ` 도움말에서도 같은 시간을 확인했다. |
| 시작 경계 | 통과 | 일요일 11:59에는 7개 요일과 제출 버튼이 모두 잠기고, 12:00에는 같은 컨트롤이 활성화됐다. |
| 종료 경계 | 통과(브라우저·정적) | 일요일 22:15와 23:59에도 제출 가능했고, 23:59 제출 뒤 `제출 내용 수정`이 활성화됐다. 다음 날 00:00에는 직접 제출이 잠기며, 기존 제출은 보존하고 변경 요청만 허용하는 분기를 정적으로 확인했다. |
| 수정 중 마감 | 통과 | 23:59에 4일 제출 후 수정 화면에서 수요일을 추가하고 재제출하지 않은 채 월요일 00:00으로 전환했다. 메이드 화면은 원 제출 4일·`제출 완료`·`가능일 변경 요청`을 유지했고, 관리자 집계도 9/9였다. 변경 요청 뒤에도 4일을 유지했으며, 대조 경로의 수정 재제출은 5일로 정상 반영됐다. |
| 권한·연결 상태 | 통과(브라우저·정적) | 12:00에도 오프라인·오래된 데이터에서는 제출 버튼이 잠겼다. 비활성 계정 잠금은 권한 분기와 정적 계약으로 확인했다. |
| 모바일·접근성 | 통과 | 360·390·768·1440px 모두 가로 넘침 0px, 보이는 메인 버튼의 최소 높이 44px였다. 배너와 제출 버튼의 접근성 이름도 새 시간을 반영했다. |
| 콘솔·정적 구문 | 통과 | 경계 전환·제출·잠금 확인 뒤 console warning/error 0건, 인라인 JavaScript와 정적 계약 검사를 통과했다. |
| 대표 PNG | 통과 | `QA/screenshots/maid-weekly-availability-390.png`을 제출 전 새 안내가 보이는 실제 390×844 화면으로 교체했다. |

## 추가 검증 · 랜덤 배정과 기존 비교판 제거

| 항목 | 결과 | 실제 확인 내용 |
|---|---|---|
| 비교판 미노출 | 통과 | `.assignment-workload`, `.maid-type-summary` 0건. 메이드별 타입 수·예상시간·엘리베이터까지 나란히 늘어놓는 별도 비교판은 없고, 기존 순서 카드 헤더의 단일 총 청소요금만 표시 |
| 배정 기준 노출 | 통과 | 상시 기준 칩 0건. 제목 옆 `랜덤 배정 기준 설명` 버튼 한 개의 툴팁에 근무 가능·마감, 총 청소요금 균형, 동점 시 같은 엘리베이터·가까운 호수, 관리자 최종 수정, 실제 이동시간 비최적화 경계를 묶고 별도 메이드별 합계 비교표는 노출하지 않음 |
| 관리자 편집 유지 | 통과 | 211호를 메이드별 결과 보드에서 미배정으로 되돌리자 담당 8→7건·미배정 0→1건으로 바뀌고 나머지 네 랜덤 배정만 저장 대상으로 유지 |
| 수동 편집 포커스 | 통과 | 보드 담당 드롭다운 변경 뒤 같은 객실의 새 보드 드롭다운으로 포커스 복원. 랜덤 되돌리기는 수동 편집 즉시 폐기되어 관리자 변경을 덮지 않음 |
| 역할 권한 | 정적 확인 | 랜덤 실행·되돌리기·담당 변경·순서 변경·저장 핸들러가 관리자·최신 상태를 다시 검사하고 메이드 화면 렌더 경로에는 이 컨트롤을 넣지 않음 |
| 360·390·768·1440px | 통과 | 네 너비 모두 페이지 가로 넘침 0px. 데스크톱은 메이드 보드 2열, 720px 이하는 1열로 전환 |
| 접근성·콘솔 | 통과 | 최종 통합본을 네 너비에서 확인해 이름 없는 표시 컨트롤 0건, 표시 활성 컨트롤 44px 미만 0건, 로컬 탭 warning/error 0건 |

## 추가 검증 · 청소대상 타입 필터와 메이드별 순서 보드

| 항목 | 결과 | 실제 확인 내용 |
|---|---|---|
| 타입별 보기 | 통과 | `전체 6건`과 네 객실 타입 버튼에 대상 수·객실당 정본 16,000원/20,000원/20,000원/30,000원을 표시 |
| 필터 범위 | 통과 | 패밀리 타입 선택 시 401·402호 2행만 표시되지만 초기 전체 순서 보드 3건·미배정 3건은 유지되고, 필터 밖의 저장 전 배정도 부분 통보 판단에 포함 |
| 객실 정보 | 통과 | 각 담당 행의 첫 열에 객실 호수·전체 타입명·고정 청소 요금을 묶고 청소 유형·등록 근거·특수 입퇴실 일정 유지 |
| 담당과 순서 분리 | 통과 | 객실 표 내부 순서 이동 버튼 0개, 별도 메이드 보드 순서 이동 버튼 6개 확인 |
| 담당 변경 연동 | 통과 | 패밀리 필터에서 401호를 김민지1에게 지정하자 김민지1 보드 마지막 2번째로 추가되고 미배정 수가 3→2로 감소 |
| 순서 보드 일정 강조 | 통과 | 김민지1 보드 350호에 `얼리 체크인 15:00 · 1시간 빠름`, 이서연 보드 332호에 `레이트 체크아웃 13:00 · 2시간 늦음`을 색과 문구·시각이 함께 있는 우선 배지로 표시했다. 기본 11:00/16:00인 639호는 배지 0건이었다. 332호 순서를 아래로 옮긴 뒤에도 레이트 배지가 같은 객실을 따랐고, 350호 담당을 이서연으로 바꾸자 얼리 배지가 새 레인의 마지막 순서로 함께 이동했다. |
| 메이드별 이동 | 통과 | 401호 위 이동 후 김민지1 보드가 401호 1번째·201호 2번째로 바뀌고 포커스가 401호 아래 이동 버튼으로 복원 |
| 필터 밖 저장 | 통과 | 스탠다드 2행만 보이는 상태에서도 필터 밖 401호를 배정하면 그 저장 전 배정이 부분 통보 대상에 포함되고, 미배정 402·412호는 대기 유지 |
| 직접 등록 | 통과 | 패밀리 필터 상태에서 1208호 퇴실 청소를 추가하자 프리미어 타입 2건으로 자동 전환하고 새 담당 선택에 포커스 복원 |
| 뒤로가기 | 통과 | 패밀리 필터 → 주간 근무 기록 → 브라우저 뒤로가기 후 배정 화면과 `assignmentType=oceanFamily` 선택 복원 |
| 역할 권한 | 통과 | 메이드 역할에서 관리자 담당 드롭다운·순서 보드·이동 버튼 0개, 다른 메이드 이름 0개, 본인 통보 순서만 표시 |
| 360·390·768·1440px | 통과 | 네 너비 모두 페이지 가로 넘침 0px, 이름 없는 활성 컨트롤 0개, 보이는 활성 컨트롤 44px 미만 0개 |
| 콘솔 | 통과 | 최종 인앱 브라우저 warning/error 0건 |

## 추가 검증 · 일부 객실 배정 저장·통보

| 항목 | 결과 | 실제 확인 내용 |
|---|---|---|
| 초기 상태 | 통과 | 통보 완료 3건·미배정 3건에서 새 변경이 없으면 저장 버튼 비활성 |
| 부분 저장 게이트 | 통과 | 401호만 김민지1의 2번째로 배정하자 402·412호가 미배정이어도 `배정된 객실만 저장·통보` 활성 |
| 이번 통보 범위 | 통과 | 저장 뒤 401호 한 건만 `통보 완료`와 새 이력으로 전환되고 기존 통보 201·202·302호에는 중복 이력 없음 |
| 대기 유지 | 통과 | 저장 뒤 누적 통보 4건·미배정 2건, 402·412호는 담당·순서 없이 대기 상태 유지 |
| 중복 통보 방지 | 통과 | 부분 저장 직후 새 변경이 없어 저장 버튼이 다시 비활성화됨 |
| 메이드 반영 | 통과 | 김민지1 `내 업무`에 기존 201호와 새 401호만 표시되고 미배정 402·412호는 표시되지 않음 |
| 저장 전 원자성 | 통과 | 통보 완료된 201호를 김민지1→이서연으로 바꿔도 저장 전에는 누적 통보 3건과 김민지1의 기존 201호 업무가 유지되고, 저장 뒤에만 김민지1에서 사라져 이서연 업무로 이동 |
| 통보 완료 해제 방어 | 통과 | 이미 통보한 201호 담당을 빈 값으로 되돌리는 선택은 차단하고 이전 확정 담당·순서를 유지해 취소 통보 없는 업무 소실을 방지 |
| 무변경 재통보 방지 | 통과 | 통보 완료된 202호 순서를 아래로 이동했다가 원래 자리로 되돌리면 저장 버튼이 다시 비활성화되고 누적 통보 3건을 유지 |
| 가능일·순서 조건 | 통과 | 해당 날짜 `가능` 제출자만 후보로 유지하고, 배정된 각 메이드 레인의 1–N 연속 순서는 계속 필수 |
| 관리자 권한 | 통과 | 배정 변경·순서 이동·부분 통보는 관리자 최신 상태에서만 실행되며 메이드 화면에는 컨트롤 없음 |
| 360·390·768·1440px | 통과 | 네 너비 모두 페이지 가로 넘침 0px, 보이는 활성 컨트롤 44px 미만 0개 |
| 콘솔 | 통과 | 최종 `partial-final` 브라우저 흐름 warning/error 0건 |

## 추가 검증 · 9명 랜덤 배정 초안

| 항목 | 결과 | 실제 확인 내용 |
|---|---|---|
| 규모·후보 | 통과 | 메이드 9명 중 월요일 가능·활성 7명만 후보. 최종 통합본의 다음 날 대상 8건 중 기존 통보 3건은 고정하고 미배정 5건만 랜덤 처리 |
| 기존 결정 보존 | 통과 | 랜덤 전후 350호 김민지1 1번째, 332호 이서연 1번째, 639호 이서연 2번째와 `통보 완료` 상태 유지 |
| 1순위 요금 균형 | 통과(대표·정적) | 새 16,000원 3건·30,000원 2건을 기존 확정액이 없는 다섯 후보에게 한 건씩 나눔. 최대 배정 수 후보만 남긴 뒤 `최대-최소 격차 → 전체 편차`를 엘리베이터·거리보다 먼저 정렬 |
| 2순위 인접 배정 | 정적 확인 | 같은 요금 점수에서는 동일 엘리베이터가 빈 경로·다른 엘리베이터보다 먼저이며, 그 다음 객실번호 거리의 절댓값을 비교. 이번 대표 fixture는 새 후보가 모두 빈 경로로 시작해 군집 장면은 만들지 않음 |
| 랜덤 재실행 | 통과 | 같은 초기 상태에서 재실행하자 142·211·352·729·756호의 담당 조합이 달라졌고 기존 통보 3건은 그대로 유지 |
| 되돌리기 | 통과 | 랜덤 전으로 되돌린 뒤 담당 3건·미배정 5건, 랜덤 이유 0건, 되돌리기 버튼 0건으로 정확히 복원 |
| 관리자 수동 수정 | 통과 | 211호를 결과 보드에서 미배정으로 되돌리자 랜덤 되돌리기·이유가 제거되고 저장 대상은 나머지 네 건만 남아 관리자 변경을 우선함 |
| 비교판 제거 | 통과 | 메이드별 비교판 DOM 0건. 결과는 기존 메이드별 객실 카드의 헤더 총 청소요금·담당 드롭다운·위아래 순서 버튼으로 표시 |
| 부분 통보 | 통과 | 랜덤 5건 중 211호를 미배정으로 두고 나머지 4건만 저장·통보해 누적 통보 7건·미배정 1건을 유지. 저장 직후 새 변경 0건으로 버튼 비활성 |
| 기존 스냅샷 | 정적 확인 | 통보된 target은 당시 타입·단가·예상시간·엘리베이터 snapshot으로 랜덤 기준과 행 표시를 계산하고, 신규 저장 때 같은 snapshot을 고정 |
| 반응형·접근성·콘솔 | 통과 | 360·390·768·1440px 가로 넘침 0px, 이름 없는 표시 컨트롤 0건, 표시 활성 컨트롤 44px 미만 0건, 현재 로컬 탭 warning/error 0건 |

랜덤 배정은 마감 안에 완료 가능한 객실 수를 최대화한 뒤, 그 최대 배정 후보 안에서 시트 정본 청소요금 snapshot을 절대 1순위로 두고 같은 점수에서 엘리베이터와 호수 거리를 비교하는 저장 전 초안이다. 실제 이동시간·청소 난이도·개인 숙련도는 자동 추정하지 않으며, 최종 담당과 1–N 순서는 관리자가 수정·통보한다.

## 추가 검증 · 객실 특이사항 다중 이미지

| 항목 | 결과 | 실제 확인 내용 |
|---|---|---|
| 다중 선택 | 통과 | 메이드 203호 청소 중 `accept=image/*`, `multiple` 입력에 이미지 3장을 한 번에 선택하고 미리보기·선택 수 3장을 확인 |
| 저장 전 개별 제거 | 통과 | 첫 이미지 제거 후 미리보기와 저장 버튼 문구가 2장으로 갱신되고 제거 버튼 실제 크기 44×44px 이상 유지 |
| 등록 조건 | 통과 | 빈 메모·빈 이미지는 저장 비활성, 사진만 1장 등록과 메모만 등록은 각각 성공 |
| 저장 기록 | 통과 | `김민지1 · 2026-08-15 12:20 · 사진 2장`, 유형, 메모와 이미지 갤러리가 같은 객실 기록에 표시 |
| 관리자 조회 | 통과 | 관리자 203호 객실 상세에서 동일 기록과 이미지 2장을 확인하고 각 이미지를 대화상자로 확대, 관리자용 메이드 입력·저장 버튼은 0개 |
| 키보드 포커스 | 통과 | 사진 등록 뒤 첫 갤러리 버튼, 메모만 등록 뒤 이미지 선택 버튼으로 이동하고 확대 대화상자를 Escape로 닫으면 원 사진 버튼으로 복원 |
| 역할·직접 URL | 통과 | 김민지1이 담당하지 않은 302호 청소 상세 직접 URL 진입 시 접근 차단 안내, 특이사항 이미지·등록 컨트롤 0개 |
| 개인정보·영속 저장 | 통과 | 휴대폰·이메일 형식 메모 저장 차단과 입력 포커스 복원, 파일명·메모가 URL·history state·`localStorage`·`sessionStorage`에 남지 않음을 확인 |
| 현재 단계 이탈 | 통과 | 저장하지 않은 특이사항 메모·이미지가 있으면 `현장 완료` 전환을 차단하도록 동작 연결 |
| 360·390·768·1440px | 통과 | 관리자 기록·갤러리 화면 네 너비 모두 페이지 가로 넘침 0px |
| 콘솔 | 통과 | favicon data URL 보완 뒤 최종 Chrome warning/error 0건 |

## 추가 검증 · 폭탄방 신고·검수·객실별 2배 적립

| 항목 | 결과 | 실제 확인 내용 |
|---|---|---|
| 신고 권한·시점 | 통과 | 메이드 김민지1의 본인 담당 203호 상세에서 청소 시작 전부터 폭탄방 신고 영역에 접근하고, 현장 완료 뒤 전체 제출 전까지 신고 가능함을 확인 |
| 이미지 증빙 | 통과 | 이미지가 없으면 신고 저장이 비활성이고 `데모 이미지 2장`으로 여러 장 미리보기·메모·신고 저장을 검증. 실제 다중 파일 입력은 구조를 확인했으나 인앱 브라우저의 운영체제 파일 선택기는 자동화하지 않음 |
| 제출 뒤 잠금 | 통과 | 203호 전체 제출 뒤 폭탄방 신고 증빙·메모가 수정 불가 상태로 전환되고 관리자 검수에 동일 이미지와 접수 상태가 표시 |
| 선결 검수 | 통과 | 폭탄방 상태가 `검수 대기`인 동안 관리자 `전체 승인`이 비활성이고, 해당 객실의 폭탄방 승인 또는 미인정 결정을 끝낸 뒤에만 전체 검수 완료 가능 |
| 객실 단위 산식 | 재검증 예정 | 정본 기대값: 203호 기본 20,000원 + 폭탄방 추가 20,000원 = 해당 객실 총 40,000원. 다른 객실이나 주간 총액에는 2배를 적용하지 않아야 함 |
| 승인 분기 | 재검증 예정 | 관리자 승인 대화상자와 검수 결과에 `해당 객실만 40,000원`, 기본·추가·합계, `폭탄방 승인 · ×2` 상태가 일치해야 함 |
| 미인정 분기 | 재검증 예정 | 302호 미인정은 증빙·결정을 보존하고 추가금 0원·파셜 오션뷰 기본 20,000원만 유지해야 함 |
| 신고 없는 객실 | 재검증 예정 | 201호는 폭탄방 신고 없음·스탠다드 기본 16,000원·추가 0원·총 16,000원이어야 함 |
| 전체 반려·본인 무급 재청소 | 통과 | 302호 폭탄방 인정 뒤 청소 전체를 반려하자 기존 결정·이미지·제출은 보존되고 적립은 0원으로 표시됨. 최초 수행자 ID·이름 스냅샷인 이서연에게 무급 0원 재청소가 자동 귀속되고 타 메이드 후보·이관·보상 입력은 없음. 재청소 중 폭탄방 신고·담당 취소가 없고, 전체 제출·관리자 승인 뒤에도 주급 확정액은 늘지 않으며 `재청소 승인 · 무급 0원 · 수익 원장 없음` 이력만 남음 |
| 재청소 교차 상태 보존 | 통과 | 이서연에게 귀속된 302호 재청소 중 예약 시각을 변경·저장해도 새 퇴실 청소 초안으로 덮지 않고 본인 무급 재청소를 유지하며, 직접 담당 선택은 계속 비활성 |
| 중복 적립 방지 | 재검증 예정 | 203호 전체 승인 뒤 재렌더링해도 같은 객실 원장 1건과 정본 합계 40,000원이 유지되고 추가 적립되지 않아야 함 |
| 관리자 청소비 | 통과 | 관리자 현재 주급의 `폭탄방 청소비`에서 객실·메이드·기본·추가·합계·승인 상태를 한 행에서 확인 |
| 메이드 주급·이력 | 재검증 예정 | 메이드 현재 주급 203호와 과거 이력 301호 모두 20,000 + 20,000 = 40,000원, `폭탄방 승인 · ×2`로 일치해야 함 |
| 사진 모달 키보드 | 통과 | 증빙 사진을 연 뒤 Escape로 닫으면 원 사진 버튼으로 포커스가 복원되고 대화상자가 제거됨 |
| 사진 모달 이력 안전성 | 통과 | 사진 모달을 연 상태에서 브라우저 뒤로가기로 302호 상세에 머문 채 모달만 닫히고, 앞으로가기로 사진 ID 기반 모달이 복원됨. URL에는 사진 원문·메모·파일명 없음 |
| 360·390·768·1440px | 통과 | 네 너비 모두 페이지 가로 넘침 0px, 비어 있는 화면 0건, 보이는 활성 컨트롤 44px 미만 0개 |
| 콘솔 | 통과 | 승인·미인정·주급·이력·사진 모달과 네 반응형 너비 검증 뒤 warning/error 0건 |

## 추가 검증 · 예약 시각 자동 판정

| 항목 | 결과 | 실제 확인 내용 |
|---|---|---|
| 판정 기준 | 통과 | 201호 15:00은 `얼리 체크인 · 1시간`, 203호 14:00은 `얼리 체크인 · 2시간`, 1208·202호 13:00은 `레이트 체크아웃 · 2시간`으로 실제 예약 시각에서 계산 |
| 기본 시각 경계 | 통과 | 402호를 체크인 16:00·체크아웃 11:00으로 저장하자 얼리·레이트 표식이 모두 사라짐 |
| 수동 상태 제거 | 통과 | 예약 대화상자의 수동 얼리·레이트 선택 컨트롤 0개, 체크인·체크아웃 시각 입력만 존재 |
| 체크인 → 체크아웃 입력 순서 | 통과 | 352호 신규 예약 모달의 화면·DOM 순서가 `1. 체크인 일시` 다음 `2. 체크아웃 일시`이며, 두 시각을 한 예약 일정으로 저장한 결과를 360·390·768·1440px에서 확인 |
| 순서·실제 시각 겹침 차단 | 통과 | 체크아웃을 체크인보다 앞선 8/17 15:00으로 입력하면 저장을 막고 체크아웃 입력으로 포커스를 이동했다. 516호 첫 예약의 체크아웃을 다음 예약 체크인 이후인 8/18 17:00으로 바꾸면 실제 구간 겹침 안내와 함께 저장하지 않음 |
| 다른 고객 일정 비병합 | 통과(화면·정적) | 예약 폼에는 한 예약 ID의 체크인·체크아웃만 표시하고, 청소 화면에서만 `이전 예약 체크아웃 → 다음 예약 체크인`으로 서로 다른 예약의 턴오버를 명시 |
| 직전 퇴실 청소 재통보 | 정적 확인 | 다음 예약의 체크인 변경·취소 때 직전 예약의 준비 마감과 통보 스냅샷을 다시 비교한다. 현장 요청과 자동 퇴실 대상이 합쳐졌다가 분리되는 경우에는 기존 수동 담당·순서를 보존하는 분기까지 확인했으며 브라우저 상태 전이 재검증은 후속 |
| 오래된 예약 편집 차단 | 정적 확인 | 예약 fingerprint와 `__new__` 이력 식별자를 분리해, 모달을 연 뒤 변경·취소된 ID를 신규 예약으로 바꾸지 않고 최신 예약 재선택 안내만 렌더하도록 확인 |
| 예약 변경 전파 | 통과 | 402호를 15:00·13:00으로 저장하자 객실 카드와 청소 배정에 얼리 1시간·레이트 2시간·실제 시각과 준비 마감 14:30이 함께 표시됨 |
| 기존 통보 스냅샷·재통보 | 통과 | 통보 완료된 201호 체크인을 15:00→14:00으로 저장하자 관리자 배정 행은 `저장 전`·얼리 2시간으로 바뀌고 메이드 `내 업무`는 기존 15:00·얼리 1시간을 유지함. 관리자가 `배정된 객실만 저장·통보`한 뒤 메이드 일정이 14:00·얼리 2시간으로 갱신됨 |
| 시각 원복 중복 방지 | 통과 | 201호 체크인을 14:00으로 저장한 뒤 변경 통보 전에 원래 15:00으로 되돌리자 행이 다시 `통보 완료`가 되고 저장 버튼이 비활성화되어 불필요한 재통보를 만들지 않음 |
| 직접등록·자동대상 병합 | 통과 | 412호 현장 요청 직접등록을 김민지1에게 부분 통보한 뒤 같은 객실의 8월 17일 체크아웃 예약을 저장하자 중복 행 없이 기존 `manual-412-checkout` 식별자를 유지한 자동 대상 한 행으로 합쳐지고, 새 11:00 일정이 `저장 전` 재통보 대상으로 활성화됨 |
| 필터 | 통과 | 얼리 체크인 필터는 201·203호, 레이트 체크아웃 필터는 1208·202호만 표시 |
| 입력 단위 | 통과 | 체크인 15:30 저장을 차단하고 `예정 체크인·체크아웃은 1시간 단위로 입력하세요.` 안내 후 체크인 입력으로 포커스 이동 |
| 일정 없음 | 통과 | 예약 시각이 없는 401호 상세는 추정 기본값 대신 `체크인 일정 없음 / 체크아웃 일정 없음` 표시 |
| 360·390·768·1440px | 통과 | 네 너비 모두 페이지 가로 넘침 0px, 이름 없는 활성 컨트롤 0개, 보이는 주요 버튼 44px 미만 0개, 자동 상태 텍스트 유지 |
| 모달 키보드 | 통과 | Escape로 예약 대화상자를 닫은 뒤 402호 `예약 상세` 버튼으로 포커스 복원 |
| 브라우저 뒤로가기 | 통과 | 203호 상세의 자동 상태 확인 뒤 뒤로가기로 객실 목록 URL·필터 복원 |
| 콘솔 | 통과 | 최종 인앱 브라우저 warning/error 0건 |

| 항목 | 결과 | 실제 확인 내용 |
|---|---|---|
| 인라인 JavaScript 구문 | 통과 | HTML의 인라인 스크립트를 `new Function`으로 파싱 |
| 360px | 통과 | 타입 필터 2열·메이드 보드 1열, 페이지 가로 넘침 없음, 이름 없는 컨트롤 0개, 보이는 활성 컨트롤 44px 미만 0개 |
| 390px | 통과 | 배정 표는 객실 카드로, 순서는 별도 메이드별 세로 보드로 전환되고 이동 버튼 6개 유지 |
| 768px | 통과 | 타입 필터 5열·메이드 순서 보드 2열, 페이지 가로 넘침 없음 |
| 1440px | 통과 | 근무표 → 랜덤 초안 → 객실별 담당 수정 → 메이드별 순서 수정은 한 열 순서를 유지하고, 메이드별 순서 레인만 가용 폭에서 2열로 확장. 페이지 가로 넘침 없음 |
| 콘솔 | 통과 | 인앱 브라우저 warning/error 0건 |
| 모달 키보드 | 통과 | 청소대상 직접 등록 대화상자에서 Escape 닫기 후 원래 `청소대상 직접 등록` 버튼으로 포커스 복원 |
| 브라우저 뒤로가기 | 통과 | 배정 화면 → 주간 근무 기록 → 뒤로가기 후 `내일 청소 배정`과 URL 복원 |
| 역할 권한 | 통과 | 메이드 역할의 배정 `<select>`·메이드별 순서 보드·순번 이동 버튼 0개, 관리자 근무 기록 탭 0개, 다른 메이드 이름 노출 0개 |

## 추가 검증 · 메이드 비활성 종결 안전성

| 항목 | 결과 | 실제 확인 내용 |
|---|---|---|
| 신규 배정 잠금 | 통과 | 비활성 처리 중 김민지1은 전날 배정과 객실 직접 배정의 후보에서 제외되고, 이벤트 확정 단계에서도 다시 차단하도록 정적 상태 전이를 확인 |
| 종결 게이트 | 통과 | 시나리오 9에서 비활성 처리를 시작하자 `다음 근무일 통보 1건 재배정 필요`와 `미종결 수행 회차 202호·203호·1208호 정리 필요`가 함께 표시되고 `비활성 완료` 버튼이 비활성임을 실제 확인 |
| 기존 업로드 계속 | 통과 | 비활성 처리 중 메이드 역할로 전환해 기존 203호 업로드 상세와 `미전송 재시도`에 접근 가능하고 접근 차단 화면이 나타나지 않음을 실제 확인 |
| 출입 충돌 선결 | 통과 | 시나리오 6의 202호 출입·청소 충돌이 활성인 상태에서는 비활성 대화상자가 열리지 않고 `충돌을 종결한 뒤` 진행하라는 안내가 표시됨 |
| 검수 반려·재청소 | 정적 확인 | 비활성 처리 중 새 제출은 관리자 검수 결정 전 종결할 수 없고, 반려되면 원 수행자의 무급 재청소를 완료할 수 있는 제한 접근만 유지한 뒤 완료 게이트를 통과하도록 분기 확인 |

## 대표 업무 흐름

### 1. 객실 정보와 특수 입퇴실 시각

1. 시나리오 2, 관리자 `청소 → 전날 배정`, 2026-08-16 21:55에서 시작했다.
2. 초기 여섯 객실 모두 호수·타입·고정 청소 요금이 보이는지 확인했다.
3. 201호는 `스탠다드 더블 로프트 · 16,000원 · 얼리 체크인 · 체크인 15:00`이 정본 기대값이며 금액은 재검증 예정이다.
4. 202호는 `프리미어 더블 로프트 · 20,000원 · 레이트 체크아웃 · 체크아웃 13:00`이 정본 기대값이며 금액은 재검증 예정이다.
5. 402호 직접 배정 대화상자에서도 호수·타입·청소 유형·요금·특수 일정 요약이 반복되는지 확인했다.

### 2. 청소대상 자동 구성과 직접 등록

1. 시나리오 2 첫 진입에서 201·202·302·402호가 `자동 · 내일 체크아웃`, 401호가 `자동 · 연박 청소 신청`으로 표시되는지 확인했다.
2. 401호는 `요청 완료 14:30 · 출입 허용 13:00–15:00`, 자동 체크아웃 객실은 `체크아웃 → 준비 마감` 일정이 보이는지 확인했다.
3. 412호 퇴실 청소는 현장 요청 `직접 등록`으로 구분되고 요약이 `자동 5 · 직접 1`인지 확인했다. 재청소는 직접 등록 선택지에 없었다.
4. `청소대상 직접 등록`에서 1208호·퇴실 청소를 추가하자 배정 행과 담당 드롭다운이 즉시 생성되고 요약이 `자동 5 · 직접 2`로 바뀌었다.
5. 같은 1208호·퇴실 청소를 다시 등록하자 대상 수는 7건을 유지하고 `이미 직접 등록된 청소대상` 안내와 대화상자를 유지했다.
6. 7개 담당 드롭다운 모두 `담당 선택 / 김민지1 (근무 가능) / 이서연 (근무 가능)`만 포함하고 김민지2·불가·미제출 선택지는 없었다.
7. 새로 등록한 1208호 한 건만 김민지1에게 배정해도 다른 미배정 객실과 관계없이 저장 버튼이 활성화되고, 그 한 건만 추가 통보 이력에 남는지 확인했다.

### 3. 근무 가능 메이드만 배정

1. 월요일 가능 현황은 김민지1 `가능`, 김민지2 `불가`, 이서연 `가능`이었다.
2. 초기 여섯 개와 직접 등록 후 일곱 개 담당 드롭다운에서 `담당 선택 / 김민지1 (근무 가능) / 이서연 (근무 가능)`만 확인했다.
3. `김민지2`, `불가`, `미제출` 문자열은 담당 선택지에 0건이었다.
4. 직접 등록 후 1208호 한 건만 김민지1에게 배정해도 저장 버튼이 활성화됐다.
5. 저장 뒤 그 한 건만 새 통보 이력에 포함되고 다른 미배정 객실은 대기 상태로 남는지 확인했다.

### 4. 메이드별 청소 순서 지정·통보

1. 초기 메이드별 보드에서 김민지1의 201호는 `1번째`, 이서연의 202·302호는 각각 `1번째`, `2번째`인지 확인했다.
2. 객실 담당 표 안에는 순서 이동 버튼이 없고, 각 행에는 현재 `메이드명 · 순서 보드 N번째`를 읽기 전용으로 표시했다.
3. 401호를 김민지1에게 지정하자 김민지1 보드 마지막 2번째로 추가됐고, 보드의 401호 위 이동 버튼으로 401호 1번째·201호 2번째를 만들었다.
4. 402·412호를 미배정으로 둔 채 401호만 김민지1의 2번째로 지정하자 `배정된 객실만 저장·통보`가 활성화됐다.
5. 저장 뒤 누적 통보 4건·미배정 2건이 되었고, 401호 한 건의 이전·새 담당과 순서만 새 이력에 추가됐다.
6. 새 변경이 사라진 직후 저장 버튼이 다시 비활성화되어 기존 통보 행을 중복 통보하지 않았다.
7. 메이드 역할 `내 업무`에서 김민지1의 201·401호만 순서대로 표시되고, 미배정 402·412호와 관리자 전용 담당·순서 컨트롤은 노출되지 않았다.

### 5. 랜덤 배정 초안과 비교판 제거

1. 월요일 가능·활성 7명과 미배정 5건만 대상으로 랜덤 초안을 만들고 기존 통보 3건을 보존했다.
2. 마감 안에 완료 가능한 객실 수를 최대화한 결과만 남긴 뒤, 시트 단가 기준 총 청소요금 격차·전체 편차를 먼저 비교하고, 같은 점수에서 엘리베이터·호수 거리 순으로 비교하는 정적 경로를 확인했다.
3. 재실행에서 새 담당 조합이 바뀌었고, 되돌리기는 원래 담당 3건·미배정 5건으로 복원했다.
4. 별도 작업량·동선 비교판 0건을 확인하고, 결과 보드에서 211호 담당을 미배정으로 직접 수정했다.
5. 랜덤 5건 중 한 건을 미배정으로 되돌린 뒤 나머지 4건만 저장·통보해 미배정 1건을 대기에 남겼다.

### 6. 주간 근무 기록

1. 배정 상단 `주간 근무 기록`에서 `메이드 → 근무 기록`으로 이동했다.
2. 기본 선택인 2026-08-10–16에서 `가능 제출 메이드 3명 / 메이드별 가능일 합계 15일`, `담당 통보 메이드 3명 / 메이드별 배정일 합계 12일`, `실제 근무 메이드 3명 / 메이드별 실근무일 합계 11일`을 확인했다. 사람 수는 `명`, 메이드별 날짜 합계는 `일`로 분리된다.
3. `조회 주차` 버튼을 열자 일요일–토요일 고정 열의 42칸 월간 달력이 표시됐고, 8월 5일을 누르면 그 날짜가 속한 2026-08-03–09 운영 주차로 전환됐다. 2026-08-24 이후 주차는 선택할 수 없게 잠겼다.
4. 2026-08-03–09에서 메이드를 김민지2로 바꾸자 인물 카드가 1개로 줄고 세 요약이 각각 `1명`, 날짜 합계는 가능 5일·배정 4일·실근무 4일로 바뀌었다.
5. 달력에서 7월로 이동한 뒤 브라우저 뒤로가기로 닫고 앞으로가기로 다시 열었을 때 7월과 월–일 주차 문맥이 복원됐다. 복원된 달력의 7월 29일을 선택하면 2026-07-27–08-02 주차가 표시됐고, `Escape`로 닫은 뒤 포커스가 `조회 주차` 버튼으로 돌아왔다.
6. 360·390·768·1440px에서 가로 넘침 0건, 이름 없는 표시 컨트롤 0건, 표시 버튼 최소 크기 44px를 확인했다. 390px 달력도 너비 390px 안에서 가로 넘침 없이 표시됐다.
7. 각 날짜의 `가능 제출`, `담당 통보`, `실근무 완료`가 독립 표식으로 보이고 가능 제출만 있는 날짜를 실근무로 세지 않는지 확인했다. 현재 계획 주차와 과거 마감 기록을 같은 달력에서 전환할 수 있으며, 콘솔 warning/error는 0건이었다.

## 추가 검증 · 관리자 주급 청소 내역

> 아래 항목은 관리자 주급 상세의 객실별 청소 내역을 2026-08-16 로컬 HTTP 실행에서 검증한 기록이다. 인명·예약·과거 지급 이력은 데모이고 객실 타입·기본 청소요금은 8월 시트 정본이다.

| 항목 | 결과 | 구현·검증 기대값 |
|---|---|---|
| 관리자 상세 진입 | 통과 | 관리자 `주급 정산 → 김민지1 청소 내역 6건 · 상세 보기`로 진입해 완료일·객실·타입·엘리베이터·청소 유형·기본 단가·폭탄방 추가요금·합계·상태를 확인했다. |
| 8월 3일–9일 김민지1 | 통과 | 브라우저에서 청소 6건과 카드·청소 내역 합계 138,000원 일치를 확인했다. 536호만 기본 20,000원 + 폭탄방 추가 20,000원 = 40,000원이고, 나머지 5건 합계는 98,000원이다. 같은 350호도 8월 3일·6일의 별도 행으로 구분됐다. |
| 8월 3일–9일 다른 메이드 | 통과 | 같은 주 카드에서 김민지2 5건·98,000원, 이서연 3건·66,000원을 확인했고, 객실별 청소 내역 합과 카드·주차 총액이 일치했다. |
| 정본 단가 | 통과(브라우저·정적) | 상세 렌더와 전체 fixture 대조에서 스탠다드 16,000원, 프리미어 20,000원, 파셜 오션뷰 20,000원, 패밀리 투룸 30,000원을 사용하며 타입별 불일치 0건을 확인했다. |
| 폭탄방 객실 단위 계산 | 통과 | 536호 한 건만 20,000원 + 20,000원 = 40,000원으로 표시되고 다른 객실 행은 추가 0원으로 유지됐다. |
| 현재 주 검수 대기 | 통과 | 이서연 현재 주 상세에서 확정 70,000원, 검수 대기 16,000원 + 폭탄방 승인 시 40,000원 = 56,000원, 예상 126,000원을 확인했다. 대기 금액은 확정 합계에서 제외됐다. |
| 전체 반려 | 통과 | 639호 폭탄방 미인정 뒤 전체 반려를 실제 수행하고, 관리자 원장에서 `결정 참고 20,000원 · 실제 적립 0원 · 주급 합계 제외`와 확정 70,000원 유지 상태를 확인했다. |
| 본인 재청소 | 통과(브라우저·정적) | 전체 반려 직후 이서연 본인 무급 재청소 자동 귀속 알림을 확인했다. 재청소는 기본·추가 0원이며 청소비를 추가하지 않는 분기와 합계 제외 산식을 정적으로 재검증했다. |
| 관리자 권한 | 통과 | `role=maid&detail=pay:2026-08-03_m1` 직접 URL에서 관리자 상세이 제거되고 본인 주급 화면만 렌더되는 것을 확인했다. |
| 뒤로가기·상태 복원 | 통과 | 브라우저 뒤로가기에서 `주급 정산` 탭·8월 3일–9일 주차·`2026-08-03_m1` 버튼 포커스를 복원했고, 앞으로가기에서 같은 6행 상세를 복원했다. |
| 360·390·768·1440px | 통과 | 네 너비 모두 가로 넘침 0px, 보이는 버튼 최소 높이 44px, 접근성 이름 없는 버튼 0개였다. 360/390px에서는 요약 2열·객실 행 1열로 적층됐다. |
| 콘솔·스크린샷 | 통과 | 관리자 상세·반려 흐름·메이드 권한 차단 탭 모두 warning/error 0건이었다. 1440×1407과 390×2790 실제 PNG를 저장했다. |

## 추가 검증 · 메이드별 독립 지급 상태 컨트롤

> 2026-08-16 로컬 HTTP의 10번 시나리오에서 관리자 `메이드 → 주급 정산 → 8월 3일–9일`을 실제 조작했다. 지급 기록과 인명은 기능 확인용 데모이며 앱은 송금하지 않는다.

| 항목 | 결과 | 실제 확인 내용 |
|---|---|---|
| 모든 메이드 카드 | 통과 | 메이드 카드 9개와 `role="switch"` 9개를 확인했다. 김민지1·김민지2·이서연은 확정액이 있어 활성, 박소영부터 윤가영까지 6명은 스위치 자리를 유지하면서 `지급 대상 없음` 이유로 잠겼다. |
| 지급 진행 확인창 | 통과 | 김민지2 스위치에서 `김민지2 · 8월 3일–9일 · 이번 지급액 98,000원 · 확정 청소 5건`을 확인했다. 확정 뒤 김민지2만 `지급 진행`이 되고 담당 관리자, 주차, 금액, 청소 내역 수, 시작 시각이 표시됐으며 김민지1·이서연은 `지급 대기`를 유지했다. |
| 미송금 대기 복귀 | 통과 | 김민지2 지급 진행 확인창에서 사유 없이 대기 복귀를 누르자 모달이 유지되고 `송금하지 않음 사유` 입력란으로 포커스가 이동했다. 사유를 입력한 뒤에만 김민지2가 `지급 대기`로 돌아왔고 김민지1·이서연과 다른 주차는 바뀌지 않았다. 내부 지급 상태 분기와 변경 이력 보존은 정적으로 확인했다. |
| 정산 확인 필요 | 통과 | 김민지2 지급 진행을 다시 시작해 `송금 여부 확인 필요`를 선택하자 이번 지급액 98,000원·청소 내역 5건을 유지한 `정산 확인 필요`가 됐다. 주차 요약은 `정산 확인 필요 1명 · 완료 0/3명`으로 바뀌고, 같은 스위치에서 결과를 다시 기록할 수 있었다. |
| 외부 송금 완료 기록 | 통과 | 김민지2 확인창에서 `이번 지급액 98,000원 · 청소 내역 5건`을 다시 확인하고 `지급 완료`로 기록했다. 8월 3일–9일 요약은 `일부 지급 완료 1/3명`이었고 완료 스위치는 잠긴 뒤 포커스가 같은 김민지2 카드의 상세 보기로 이동했다. |
| 완료 불변·주차 독립성 | 통과 | 지급 완료 기록은 직접 취소·재토글할 수 없고 이후 차이는 정정·상계한다. 7월 27일–8월 2일의 기존 세 지급 완료 상태는 그대로였으며, 선택 주차를 다시 열어도 김민지2만 완료였다. |
| 키보드·모달 | 통과 | 이서연 스위치를 `Enter`와 `Space`로 각각 열어 66,000원 지급 진행 확인창을 표시했고 `Escape`로 닫은 뒤 같은 스위치 포커스를 복원했다. |
| 메이드 권한 | 통과 | 김민지2 메이드 계정의 본인 주급에는 8월 3일–9일 98,000원 `지급 완료`가 보였고 관리자 지급 스위치는 0개였다. |
| 최신 상태 잠금 | 통과 | 네트워크를 오프라인으로 바꾸자 9개 스위치가 모두 잠겼고 정상으로 복귀하기 전에는 변경할 수 없었다. |
| 반응형·접근성 | 통과 | 360·390·768·1440px 모두 가로 넘침 0px, 스위치 52×44px, 표시 스위치 9개, 접근성 이름 없는 버튼 0개였다. |
| 콘솔·스크린샷 | 통과 | warning/error 0건을 확인하고 1440×1000, 390×844 PNG를 저장했다. |

## 추가 검증 · 간편 예약 원장과 터치 오입력 방지

> 2026-08-16~18 로컬 HTTP에서 인앱 브라우저와 설치된 Chrome의 터치 에뮬레이션으로 확인했다. 객실·예약·담당자·청소 상태는 기능 확인용 데모이며 실제 OTA/PMS 또는 서버 데이터가 아니다. 물리 휴대전화 실기기 검증은 이번 범위에 포함하지 않았다.

| 항목 | 결과 | 실제 확인 내용 |
|---|---|---|
| 엑셀형 전체 객실표 | 통과 | 관리자 상단 `간편 예약`에서 전체 121개 객실을 세로, 2026년 8월 31일을 가로로 렌더했다. 객실 고정 열에는 호수·타입·엘리베이터, 날짜 고정 행에는 일자·요일을 표시했다. |
| 별도 1박·한 건의 연박 | 통과 | 516호에서 `1박 / 1박 / 연박 3박 / 1박`이 네 예약 ID로 분리되고, 노란 1박 두 건과 이어진 파란 3박 한 건이 자동 병합되지 않음을 확인했다. |
| 마우스 빠른 입력 | 통과 | 빈 352호의 8월 17일·18일을 각각 클릭하고 19일–21일을 한 번 드래그했다. 예약은 27→30건, 숙박 칸은 47→52박이 되었고 행에는 `1박 / 1박 / 연박 3박`, 객실 카드 하단의 주차별 예약 버튼에는 3건이 표시됐다. |
| 카드 → 예약표 | 통과 | 454호 카드의 `예약 등록`에서 8월 15일 16:00–16일 11:00 한 건을 접수하자 하단 주차별 예약 버튼이 1건으로 바뀌고 간편 예약표 15일 칸이 즉시 `1박 예약`으로 전환됐다. |
| 기존 예약·잠금 | 통과 | 예약 셀을 눌렀을 때 새 예약이 생기지 않고 해당 예약 ID의 상세·변경 모달이 열렸다. 762호는 모든 날짜가 `aria-disabled="true"`이고 `확인 필요 · 예약 불가` 이유와 자물쇠를 표시했다. |
| 청소 담당 표시 제거 | 통과 | 간편 예약의 객실 열·예약 셀·월 요약에서 담당자·통보·청소 미배정 문구가 0건임을 확인했다. 잠긴 객실의 예약 불가 사유는 유지하고 담당 상태는 객실 기록과 청소 화면에서 확인했다. |
| 엘리베이터 필터 제거 | 통과 | 간편 예약 필터는 객실번호 검색과 객실 유형만 표시했다. 예전 `bookingElevator=A` 주소도 숨은 필터 없이 121개 객실로 정상화되고 매개변수가 URL에서 제거됐다. 행의 `스탠다드 · C` 같은 엘리베이터 기준정보는 유지했다. |
| 다중 체크아웃·청소 재통보 | 통과 | 135호에 연속된 별도 1박 두 건을 만들자 각 퇴실일의 전날 배정 대상이 유지됐다. 기존 직접등록 대상과 합쳐진 352호 예약도 청소 화면에서 박소영 통보 상태를 유지했고, 체크아웃 11:00→12:00 변경 뒤 `저장 전`·`변경 1건 저장·통보`로 전환됐다. |
| 미래 예약과 현재 객실 상태 분리 | 통과 | 현재 `고객 배정 가능 · 청소 작업 없음`인 136호에 8월 30일 예약을 접수해도 현재 카드 상태는 그대로 유지하고 미래 퇴실 청소 초안만 연결했다. |
| 짧은 터치 탭 | 통과 | 390px 터치 환경에서 빈 352호 날짜를 짧게 탭한 뒤 전체 예약 건수가 27건으로 유지됐다. 단순 탭은 새 예약을 접수하지 않았다. |
| 모바일 초기 날짜 노출 | 통과 | 초기 `scrollLeft=700px`, 객실 열 112px, 날짜 셀 50px로 360px에서는 8월 15–18일 4개, 390px에서는 15–19일 5개가 온전히 보였다. 첫 날짜가 고정 열 아래에 숨지 않았다. |
| 세로 터치 스크롤 | 통과 | 호실 버튼 위에서 세로 스크롤해도 객실 상세·모달·예약 생성이 발생하지 않았고 날짜표 `scrollLeft=700px`도 유지됐다. 360/390px 모두 표 하단과 고정 하단 내비게이션 사이 23px 여유를 확인했다. |
| 즉시 가로 스와이프 | 통과 | 390px에서 길게 누르지 않고 352호 빈 날짜 위를 160px 가로로 움직이자 날짜표 `scrollLeft`만 700→860px로 이동했다. 예약·선택 미리보기·대화상자·토스트는 모두 0건이었다. |
| 길게 누른 뒤 가로 선택 | 통과 | 352호 19일을 0.43초 누른 뒤 21일까지 같은 행으로 이동하고 손을 떼자 예약이 27→28건으로 한 번만 늘고 `연박 3박`, `8/19 16:00 → 8/22 11:00`, 실행 취소 토스트가 표시됐다. |
| 다른 객실 행 침범 | 통과 | 352호 빈 칸을 0.43초 길게 누른 뒤 350호 행으로 이동해 손을 떼자 예약은 27건으로 유지되고 선택 미리보기만 해제됐다. |
| 키보드·보조기술·실행 취소 | 통과 | 호실 열은 한 버튼만 Tab 순서에 두고 위·아래·Home·End로 121개 객실을 이동했다. 선택일 8월 15일을 첫 `tabindex=0` 날짜 셀로 두어 8월 1일로 가로 위치가 튀지 않았다. 빈 셀에서 `Shift + ArrowRight`, `Enter`로 2박 한 건을 만들고 `실행 취소`로 제거했다. `Shift + 위·아래`는 기존 범위를 해제했고, 합성 click 활성화는 한 건만 만들었으며, 실행 취소 뒤 포커스는 취소 예약의 첫 숙박 칸으로 돌아왔다. |
| 모달·포커스 | 통과 | 예약 셀의 상세 모달을 `Escape`로 닫자 같은 `quick-reservation-edit` 셀로 포커스가 돌아왔다. |
| 객실 상세 연결·뒤로가기 | 통과 | `350호 객실 상세 열기`를 누르면 기존 350호 객실 상세로 이동했다. 브라우저 뒤로가기 후 날짜표 `scrollLeft=700px`·내부 세로 위치와 350호 버튼 포커스를 복원했고, 검색 `bookingQ=350`도 유지했다. |
| 역할 권한 | 통과 | 메이드 역할에서 `간편 예약` 내비게이션 0개, 예약 그리드 0개였고 `내 업무`만 표시됐다. |
| 360·390·768·1440px | 통과 | 네 너비 모두 문서 가로 넘침 0px이고 날짜만 그리드 내부에서 스크롤됐다. 360/390px 객실 열은 112px, 호실 버튼은 111×58px, 날짜 셀은 50×58px였다. 768px은 객실/날짜 170/56px, 1440px은 200/58px였으며 접근성 이름 없는 버튼은 0개였다. |
| 콘솔·정적 구문 | 통과 | 인앱 브라우저와 Chrome 데스크톱·모바일 warning/error 0건, 단일 인라인 스크립트 `new Function` 구문 분석 통과를 확인했다. |
| 대표 PNG | 통과 | `admin-quick-booking-1440.png` 1440×1000과 `admin-quick-booking-390.png` 390×844를 실제 PNG로 저장하고 시각 확인했다. |

## 추가 검증 · 예약정보 수정·예약 취소

> 2026-08-18 로컬 HTTP의 인앱 브라우저에서 기존 예약 수정과 영향 확인 취소를 실제 조작했다. 예약·담당자·청소 통보는 기능 확인용 데모이고, 외부 OTA/PMS 원본·실제 알림·서버 데이터는 변경하지 않는다. 물리 휴대전화 실기기 검증은 이번 범위에 포함하지 않았다.

| 항목 | 결과 | 실제 확인 내용 |
|---|---|---|
| 수정·취소 행동 구분 | 통과 | 기존 예약 상세 하단에 `예약 취소 / 닫기 / 예약정보 수정 저장`을 분리해 표시했다. 체크아웃 11:00→12:00 수정은 해당 예약 일정에 반영됐다. 다음 예약 16:00과 겹치는 17:00 저장은 차단하고 체크아웃 입력으로 포커스를 이동했다. |
| 카드·예약표 공통 설정 | 통과 | 카드형 객실 목록 하단의 350호 예약 버튼과 간편 예약표의 350호 예약 셀이 동일한 일정의 상세·변경·취소 창을 열었다. 카드에서 취소한 뒤 하단 버튼이 `예약 등록`으로 바뀌고 그 버튼으로 포커스가 돌아갔다. |
| 취소 영향 확인 | 통과 | 350호 확인창에서 객실·1박 기간·퇴실 청소 준비 1건·`김민지1 · 통보 완료 → 담당 취소 통보`·인접 예약 영향을 확인했다. `외부 예약은 취소되지 않습니다` 경고를 표시하고 사유 선택 전 최종 버튼을 비활성화했다. 창은 모바일에서도 맨 위 대상 카드부터 보이도록 `scrollTop=0`, 닫기 버튼 초기 포커스로 열렸다. |
| 취소 사유 선택 | 통과 | 예약 취소 사유는 자유입력 없이 `잘못 입력 / 외부 예약 취소 확인 / 중복 입력 정리 / 객실 변경으로 기존 예약 정리 / 기타 운영 사유`만 제공했다. 사유 미선택과 알 수 없는 코드는 최종 명령에서도 거부하고, 고객명·연락처·이메일·객실 PIN을 입력할 필드는 없었다. |
| 통보 예약 취소·감사 이력 | 통과 | 350호를 `잘못 입력` 사유로 취소하자 예약 원장 27→26건, 객실 카드 하단 예약 버튼 `예약 등록`, 예약 셀 0건, 전날 배정 대상 0건으로 함께 갱신됐다. 전체 이력에는 예약 취소 사유·외부 원본 미변경과 김민지1 담당 취소 통보·당시 순서·일정 스냅샷 보존을 각각 남겼다. |
| 같은 날짜 재예약 격리 | 통과 | 통보 완료였던 350호 8월 16일 예약을 취소한 뒤 같은 체크아웃 날짜로 다시 1박을 접수했다. 새 예약은 취소된 레코드의 김민지1 담당을 되살리지 않고 `청소 미배정`으로 표시했다. |
| 다중 예약 중 한 건 | 통과 | 예약 4건이 있는 516호에서 `516-b` 한 건만 취소했다. 앞 1박·뒤 연박 3박·후속 1박은 그대로 유지하고 취소된 8월 18일 한 칸만 비웠다. |
| 독립 현장 청소 요청 | 통과 | 352호 예약과 합쳐진 `manual-352-checkout`에 박소영을 저장·통보한 뒤 예약을 취소했다. 직접 등록 대상과 박소영 담당은 유지하고 변경된 자동 일정은 `저장 전` 재통보 상태로 전환했다. |
| 비공개 초안·현재 카드 정리 | 통과 | 211호 예약을 취소하자 연결 초안과 `배정 준비 청소 작업`이 함께 사라지고, 카드 하단에는 `예약 등록`, 상태 영역에는 `현재 청소 작업 없음`이 표시됐다. 같은 객실의 다른 청소 초안·독립 현장 요청·미종결 회차가 있으면 room-wide 작업을 지우지 않는 정적 조건도 확인했다. |
| 예정 시각 경과·실제 투숙 경계 | 통과 | 시나리오 2의 8월 16일 21:55에도 실제 공실인 350호는 노쇼·입실 지연 예약을 수정하거나 취소할 수 있었다. 반대로 623호에서 예정 전 `투숙 시작`을 실제 기록한 뒤에는 `예약 취소`를 숨기고 객실 상세의 `지금 체크아웃`을 사용하도록 안내했다. 연결 퇴실 청소 수행이나 PIN 조회가 시작된 예약도 먼저 충돌을 해결하도록 차단했다. |
| 공개·수행·랜덤 초안 경계 | 통과·정적 확인 | 랜덤 배정 11건 초안을 적용한 뒤 350호 예약은 취소 버튼을 숨겼고 체크아웃 11:00→12:00 저장도 즉시 차단해 먼저 랜덤 초안을 되돌리도록 안내했다. 연결 작업이 공개됐거나 정확히 연결된 청소 수행 회차가 만들어진 예약도 취소와 실제 일정 변경을 막는 정적 분기를 확인했다. |
| 최신 상태 재검사 | 정적 확인 | 최종 확정 시 예약 ID·예약 fingerprint와 담당·통보·작업 회차·PIN·현재 점유·비공개/공개 초안·인접 일정·랜덤 배정 스냅샷이 포함된 영향 fingerprint를 다시 비교한다. 확인창을 연 뒤 상태가 달라지면 취소하지 않고 최신 영향 확인을 요구한다. |
| 실행 취소 경계 | 통과·정적 확인 | 방금 만든 비공개·미배정 예약은 기존 10초 실행 취소를 유지하고, 담당·통보·현장 요청·게시 상태가 생기면 실행 취소하지 않는다. 영향 확인을 거친 일반 예약 취소에는 통보 업무를 자동 복원하는 실행 취소를 제공하지 않는다. |
| Escape·완료 포커스 | 통과 | 취소 확인창에서 `Escape`를 누르면 같은 예약 상세의 `예약 취소` 버튼으로 돌아왔다. 최종 취소 뒤에는 사라진 예약 버튼 대신 같은 객실의 정확히 비워진 날짜 셀로 포커스가 이동했다. |
| 360·390·768·1440px | 통과 | 네 너비 모두 문서 가로 넘침 0px, 확인창 너비 360/390/560/560px, 보이는 하단 버튼 높이 44px를 확인했다. 모바일 예약 상세의 위험 버튼은 한 줄 전체, 닫기·수정 저장은 다음 줄에 배치했다. |
| 콘솔·정적 구문 | 통과 | 예약 수정·취소·체크인 후 차단·네 반응형 너비 확인 뒤 warning/error 0건, 단일 인라인 스크립트 `new Function` 구문 분석을 통과했다. |
| 대표 PNG | 통과 | 데스크톱은 선택형 운영 사유와 최종 확정 행동, 모바일은 대상·청소 담당·인접 일정·외부 예약 경고를 보여 주는 `admin-reservation-cancel-1440.png` 1440×1000과 `admin-reservation-cancel-390.png` 390×844를 실제 브라우저에서 다시 저장하고 시각 확인했다. |

## 추가 검증 · 관리자 예약 문구 간결화

> 2026-08-18 로컬 HTTP의 인앱 브라우저에서 객실 카드, 간편 예약표, 예약 상세·수정, 예약 취소 확인창을 다시 확인했다. 저장 구조나 화면 간 반영 방식을 설명하는 문구만 정리했고 예약·청소 동작은 유지했다.

| 항목 | 결과 | 실제 확인 내용 |
|---|---|---|
| 시스템 설명 제거 | 통과 | `저장 즉시 양방향 반영`, `카드와 간편 예약표에 동시에 반영됩니다.`, `카드·예약표 공통 원장`, `같은 예약 ID`, `예약 식별`, `내부 수동 예약 원장`이 관련 화면 DOM에 없음을 확인했다. |
| 카드·예약표 문구 | 통과 | 빈 454호 카드는 큰 예약 요약 행 없이 하단 `예약 등록` 버튼만 표시했다. 간편 예약표는 예약 구간·예약 불가 사유와 `각 드래그 1건`만 보여 주고 퇴실 청소 담당과 엘리베이터 분류 필터는 표시하지 않았다. 0.35초 터치·세로 스크롤 취소·10초 실행 취소 안내는 유지했다. |
| 예약 상세·수정 | 통과 | 신규·기존 예약 모달에서 객실, 체크인, 체크아웃, 박수, 얼리·레이트 상태, 퇴실 청소 담당과 수정·취소 행동을 유지했다. 내부 식별값과 자동 반영 설명은 표시하지 않았다. |
| 취소 영향·운영 사유 | 통과 | 350호 취소 확인창에서 대상·예약 일정·퇴실 청소 준비·담당 영향·인접 예약 마감·외부 OTA/PMS 별도 확인을 유지했다. 고객 개인정보를 적는 자유입력 없이 통제된 운영 사유 한 개를 선택해야 확정됐다. |
| 카드→예약표 상태 | 통과 | 빈 454호에서 1박 예약을 저장하자 결과 토스트는 `454호 1박 예약을 저장했습니다.`만 표시했고, 카드의 예약 버튼과 간편 예약표 454호 행의 1박 블록에서 같은 일정을 확인했다. |
| 키보드·뒤로가기 | 통과 | 취소 확인창의 `Escape`는 예약 상세로, 다시 `Escape`는 원래 350호 예약 셀로 포커스를 돌려보냈다. 객실 화면으로 이동한 뒤 브라우저 뒤로가기로 간편 예약표와 필터 상태를 복원했다. |
| 360·390·768·1440px | 통과 | 네 너비 모두 문서 가로 넘침 0px이고 간편 예약표만 내부 가로 스크롤했다. 390px 예약·취소 모달은 화면 너비에 맞고 모든 하단 버튼 높이가 44px 이상이었다. |
| 콘솔·정적 문구 계약 | 통과 | 위 흐름과 네 반응형 너비를 확인한 뒤 브라우저 warning/error 0건이었다. 정적 검사에는 제거 대상 관리자 문구가 다시 들어오면 실패하는 회귀 조건을 추가했다. |

## 추가 검증 · 근무표 다음 동선 고려 랜덤 배정 흐름

> 2026-08-18 로컬 HTTP의 인앱 브라우저에서 관리자 전날 배정을 실제 조작했다. 랜덤 결과는 저장 전 데모 초안이며 실제 메이드 통보나 외부 배차를 실행하지 않는다.

| 항목 | 결과 | 실제 확인 내용 |
|---|---|---|
| 화면 순서 | 통과 | DOM과 시각 순서가 `메이드 주간 근무표 → 동선 고려 랜덤 배정 → 객실별 담당 수정 → 메이드별 청소 순서 수정 → 저장·통보`로 고정됐다. 최신 `main` 통합본의 제목 문서 Y좌표는 360px `633 < 1311 < 1632 < 5101`, 390px `633 < 1293 < 1614 < 5083`, 768px `497 < 1144 < 1480 < 2826`, 1440px `526 < 1173 < 1345 < 2614` 순이었다. |
| 랜덤 초안 경계 | 통과 | 초기 통보 3건·미배정 5건에서 실행 후 담당 8건·미배정 0건, 랜덤 표시 5건이 됐다. 저장 전 이력은 3건 그대로였고 기존 350호 김민지1, 332·639호 이서연 담당은 보존됐다. |
| 세부 수정 | 통과 | 랜덤 결과 뒤 211호 30,000원을 김민지1로 바꾸자 김민지1 카드가 16,000→46,000원으로 즉시 바뀌고 출발 메이드 카드는 `총 청소요금 · 0건 / 0원`으로 남았다. 다시 미배정으로 돌리자 김민지1은 16,000원, 미배정은 1건이 됐다. 수동 편집 즉시 랜덤 되돌리기 초안은 폐기되고 같은 객실 담당 선택으로 포커스가 복원됐다. |
| 메이드 카드 총 청소요금 | 통과 | 초기 카드 제목 오른쪽은 김민지1 `총 청소요금 · 1건 / 16,000원`, 이서연 `2건 / 40,000원`이었다. 랜덤 완전 배정 뒤 표시된 7개 카드 금액은 각 카드 객실 행의 기본 청소요금 합과 모두 같고, 8객실 합계도 164,000원으로 일치했다. 통보 완료 3건은 당시 단가 스냅샷, 저장 전 5건은 현재 배정 대상 단가를 사용했다. 수정 전에는 배정 있는 카드만, 수정 중에는 0원이 된 근무 가능 카드도 유지했다. |
| 합계 경계 | 통과(브라우저·정적) | 타입 필터를 전체→스탠다드로 바꿔도 모든 카드 합계가 그대로였고, 이서연의 332호를 1→2번째로 옮겨도 `2건 / 40,000원`을 유지했다. 미배정·폭탄방 추가금·검수 확정액·주급·지급액은 합계에서 제외하는 계산 경로를 정적으로 확인했다. |
| 저장·통보 | 통과 | 초안 실행만으로 이력·메이드 알림을 만들지 않았다. 세부 수정 뒤 변경 6건을 저장·통보하자 이력이 3→9건으로 늘고 저장 버튼이 비활성화됐으며, 기존 통보 3건은 덮어쓰지 않았다. |
| 기준 툴팁 | 통과 | `사전 조건 / 1순위 / 2순위 / 관리자 수정` 상시 칩은 0건이다. 44×44px `랜덤 배정 기준 설명` 버튼의 hover·focus·클릭에서 연결된 `role="tooltip"`이 열리고 설명문 위로 포인터를 옮겨도 유지되며 `Escape`로 닫혔다. 390px에서 좌우 `43–363px` 안에 근무 가능·마감, 요금 균형, 동점 시 엘리베이터·호수, 관리자 수정, 실제 이동시간 비최적화 설명이 모두 들어갔다. |
| 순서 조정 일정 배지 | 통과 | 메이드별 순서 카드에도 350호 `얼리 체크인 15:00 · 1시간 빠름`, 332호 `레이트 체크아웃 13:00 · 2시간 늦음`을 먼저 표시했다. 639호 기본 시각은 무배지였고, 순서 이동·담당 변경 뒤에도 배지가 해당 객실과 함께 이동했다. |
| 360·390·768·1440px | 통과 | 네 너비 모두 문서 가로 넘침 0px, 카드 제목·오른쪽 금액 겹침 0건, 일정 배지 잘림 0건, 상시 기준 칩 0건, 이름 없는 배정 컨트롤 0건, 보이는 활성 배정 컨트롤 최소 높이 44px였다. 총액 레이블 12px·금액 16px를 유지했고 메이드 순서 레인은 720px 이하 한 열, 넓은 화면에서 가용 폭에 맞춰 확장됐다. |
| 접근성·모달·뒤로가기·콘솔 | 통과 | 정보 버튼·담당 선택·순서 이동의 접근성 이름과 포커스 복원을 확인했다. `청소대상 직접 등록` 창을 Escape로 닫으면 원 버튼으로 돌아왔고, 주간 근무 기록에서 뒤로가면 같은 배정 화면과 16,000/40,000원 합계가 복원됐다. 브라우저 warning/error 0건, 단일 인라인 스크립트 `new Function` 구문 분석을 통과했다. |
| 대표 PNG | 통과 | `admin-maid-order-total-1440.png`를 랜덤 완전 배정 뒤 여러 메이드 카드 합계를 비교하는 1440×1000 화면으로 추가하고, `admin-maid-order-board-390.png`를 일정 배지와 오른쪽 합계가 함께 보이는 390×844 화면으로 교체했다. 기존 랜덤 배정 PNG는 흐름 증거로 유지했다. |

## 추가 검증 · 객실 카드 4개 주 상태·일정 우선 배지

> 2026-08-18 로컬 HTTP의 인앱 브라우저에서 관리자 객실 카드와 전날 청소 배정 화면을 실제 조작했다. 객실·예약·청소·담당 데이터는 기능 확인용 데모이며 실제 OTA/PMS·청소 통보·서버 데이터는 변경하지 않는다.

| 항목 | 결과 | 실제 확인 내용 |
|---|---|---|
| 네 가지 주 상태 | 통과 | 전체 121객실이 `투숙 중 13 / 청소 필요 3 / 배정 가능 102 / 배정 불가 3`으로 정확히 한 번씩만 분류됐다. 상태 문구는 이 네 가지 외 0건이었다. |
| 문구·색 매핑 | 통과 | 상태 패널이 `투숙 중=neutral 회색 / 청소 필요=amber 주황 / 배정 가능=green 초록 / 배정 불가=red 빨강`으로 일치하고 색과 함께 상태명·아이콘·이유를 표시했다. |
| 필터 상호배타성 | 통과 | 주 상태 필터별로 13/3/102/3개만 표시됐고 각 결과 안에 다른 주 상태 카드가 섞이지 않았다. 촛불·특이사항·얼리·레이트 등 기존 상세 조건은 별도 필터로 유지됐다. |
| 차단 우선순위 | 통과 | 639호 입실 차단 특이사항, 211호 촛불, 762호 정보 확인 보류는 모두 `배정 불가` 빨강으로 표시했다. 출입 충돌 시나리오의 332호도 `배정 불가`와 `청소 단계 · 청소 중`을 함께 표시했다. |
| 청소 단계 서브 배지 | 통과 | 주황 주 상태는 `청소 필요`로 고정하고 350호 `검수 대기`, 332호 `청소 중`, 528호 `현장 완료 · 업로드 대기`를 작은 `청소 단계` 서브 배지로 내렸다. 예약이 없는 528호에는 얼리 체크인 배지가 나타나지 않았다. |
| 얼리·레이트 강조 | 통과 | 350호 `얼리 체크인 15:00 · 1시간 빠름`, 332호 `레이트 체크아웃 13:00 · 2시간 늦음`, 552호 `얼리 체크인 14:00 · 2시간 빠름`을 청소 단계보다 강한 색의 일정 배지로 표시했다. 기본 16:00·11:00에는 특수 일정 배지가 없었다. |
| 연박 진행 배지 | 통과 | 142호의 유효한 4박 예약에서 8월 15일 `연박 2/4일차`, 16일 `3/4일차`, 17일 `4/4일차`를 표시했다. 8월 14일 10:32 체크인 전에는 숨기고 16:05 이후 `1/4일차`, 8월 18일 10:32에는 `4/4일차`, 11:05 체크아웃 뒤에는 숨겼다. 주 상태·필터·집계는 별도로 만들지 않았고, 전날 배정의 `연박 청소` 집계와 혼용하지 않았다. |
| 청소 행 일정 자동 표시 | 통과 | 전날 배정의 실제 청소 대상 8건은 그대로 유지하면서 142호 연박 청소, 332호 레이트, 350호 얼리 일정을 각각 해당 청소 행 안에 강조 배지로 표시했다. 청소 작업이 없는 552호 일정은 배정 표나 랜덤 배정·저장·통보 대상에 추가하지 않았다. |
| 배정 화면 밀도 | 통과 | 객실이 많아질 때 중복 목록이 생기지 않도록 별도 주의 패널 없이 기존 청소대상 표만 유지했다. 스탠다드 필터에서는 4/8건만 표시해도 전체 대상·담당·미배정 상태는 보존됐다. |
| 모달·키보드·뒤로가기 | 통과 | 내보내기 모달은 닫기 버튼에 초기 포커스를 두고 `Escape`로 닫은 뒤 `내보내기` 버튼에 포커스를 복원했다. 639호 상세에서 브라우저 뒤로가기를 실행하자 `배정 불가` 필터와 3개 카드가 복원됐다. |
| 360·390·768·1440px | 통과 | 객실 카드와 배정 주의 영역 모두 네 너비에서 문서 가로 넘침 0px, 보이는 주 컨트롤 최소 높이 44px였다. 360/390px는 한 열, 768px 이상은 가용 폭에 맞춰 확장됐다. |
| 접근성·콘솔·구문 | 통과 | 접근성 이름 없는 활성 버튼·select 0개, 브라우저 warning/error 0건, 단일 인라인 스크립트 `new Function` 구문 분석과 `git diff --check`를 통과했다. |
| 대표 PNG | 통과 | `admin-room-four-states-1440.png`, `admin-room-card-priority-390.png`, `admin-room-stay-progress-390.png`, `admin-assignment-early-late-1440.png`, `admin-assignment-early-late-390.png`를 실제 브라우저에서 저장하고 시각 확인했다. |

## 추가 검증 · 객실 카드 예약 요약 행 제거

> 2026-08-18 로컬 HTTP에서 인앱 브라우저로 실제 등록·수정·뒤로가기 흐름을 확인하고, 고정된 인앱 브라우저 패널에서 직접 바꿀 수 없는 반응형 너비는 번들 Chromium으로 보완했다. 예약·객실 데이터는 기능 확인용 데모이며 외부 OTA/PMS나 서버 데이터는 변경하지 않는다.

| 항목 | 결과 | 실제 확인 내용 |
|---|---|---|
| 중복 행 제거 | 통과 | 121개 카드 모두에서 `.concept-cleaning-row`, `.room-work-line`, `가장 가까운 일정`, `예약 없음 · 바로 등록`이 0건이었다. 예약 있음과 예약 없음 양쪽 분기를 함께 제거했다. |
| 별도 예약 버튼 유지 | 통과 | 350호에는 하단 `예약 수정 · 1건` 버튼, 352호에는 하단 `예약 등록` 버튼이 각각 정확히 1개였다. 두 카드 모두 `예약 / 운영 상태 / 청소 / 전체 상세` 네 빠른 행동을 유지했다. |
| 일정 우선 정보 유지 | 통과 | 350호의 `체크인 8/16 15:00 → 체크아웃 8/17 11:00` 행과 `얼리 체크인 15:00 · 1시간 빠름`, 142호의 `연박 2/4일차` 배지를 그대로 표시했다. |
| 모달·키보드·포커스 | 통과 | 350호 예약 버튼은 `Enter`와 `Space`로 같은 수정 창을 열고, 352호 예약 버튼은 `Enter`로 등록 창을 열었다. 각 창을 `Escape`로 닫자 실행한 하단 버튼으로 포커스가 돌아왔다. |
| 상세·뒤로가기 | 통과 | 350호 `전체 상세`에서 브라우저 뒤로가기를 실행하자 객실 목록과 검색·필터 URL을 복원하고 같은 `전체 상세` 버튼으로 포커스가 돌아왔다. |
| 360·390·768·1440px | 통과 | 네 너비 모두 문서 가로 넘침 0px, 중복 예약 요약 행 0건, 예약 있는 카드와 빈 카드의 하단 예약 버튼 각 1개였다. 보이는 카드 버튼 최소 높이는 44/44/46/46px, 하단 빠른 행동은 48/48/63/63px였다. |
| 접근성·콘솔·구문 | 통과 | 네 너비에서 이름 없는 카드 버튼 0개였고, 인앱 브라우저와 Chromium의 warning/error 0건, 단일 인라인 스크립트 구문 분석을 통과했다. |
| 대표 PNG | 통과 | `admin-room-card-priority-390.png`, `admin-room-stay-progress-390.png`, `admin-room-four-states-1440.png`를 중복 행이 사라지고 하단 예약 버튼이 남은 최신 카드로 다시 저장해 시각 확인했다. |

## 추가 검증 · 객실별 주간 예약 탐색과 과거 기록

> 2026-08-18 로컬 HTTP의 인앱 브라우저에서 516호 카드와 예약 상세를 실제 조작했다. 한 주 표시는 목록 범위만 제한하며 월간 간편 예약표의 전체 예약·충돌 차단 데이터는 그대로 유지한다.

| 항목 | 결과 | 실제 확인 내용 |
|---|---|---|
| 카드형 목록 주간 집계 | 통과 | 516호 카드 하단에는 전체 과거 누계 대신 가장 가까운 예약 주차의 `예약 수정 · 4건` 버튼을 표시했다. 같은 달의 간편 예약표에는 4개 예약 ID와 숙박 날짜 셀 6개가 계속 남아 있음을 확인했다. |
| 이전·다음 주 이동 | 통과 | 예약 상세의 `〈 8월 17일(월)–23일(일) 〉`에서 양쪽 44×44px 버튼으로 8월 3–9일 → 10–16일 → 17–23일을 한 주씩 이동했다. 이동 뒤 같은 방향 버튼으로 포커스가 복원됐다. |
| 주차 선택 달력 | 통과 | 가운데 날짜 버튼을 누르면 `일·월·화·수·목·금·토` 순서의 2026년 8월 달력이 열렸다. 8월 17–22일은 한 행, 23일 일요일은 다음 행 첫 칸에 표시됐지만 7일 전체가 같은 8월 17–23일 선택 주차로 유지됐다. 8월 8일을 선택하자 8월 3–9일 기록으로 돌아왔으며, `Escape`는 예약 상세의 같은 주차 버튼으로 포커스를 복원했다. 미래 주차도 선택 가능했다. |
| 한 주 예약 범위 | 통과 | 516호 8월 17–23일에는 별도 1박 두 건·3박 한 건·후속 1박 한 건만 14px 행으로 표시했다. 예약 구간은 `[체크인, 체크아웃)` 겹침으로 판정하므로 여러 주에 걸친 예약도 해당 주마다 확인하는 정적 분기를 함께 확인했다. |
| 과거 예약 기록 읽기 전용 | 통과 | 8월 3–9일 과거 주차는 `지난 예약 기록 · 조회만 가능`으로 표시하고 예약 입력 폼·수정 저장·예약 취소 버튼을 모두 0개로 유지했다. 운영 날짜를 8월 31일로 옮긴 뒤 516호 카드 하단 버튼은 `예약 기록 4건`을 표시했고, 오프라인에서도 열어 8월 17–23일 네 기록만 조회할 수 있었다. 미래 예약을 8월 12–13일의 이미 끝난 일정으로 옮기는 저장은 거부했고 기존 4건을 유지했다. |
| 카드·간편 예약표 공통 접근 | 통과 | 카드의 주간 예약 버튼과 간편 예약표의 개별 예약 칸 모두 같은 주간 상세를 열었다. 간편 예약표 자체는 8월 전체 예약을 계속 표시해 미래 예약 누락이나 중복 접수를 만들지 않았다. |
| 360·390·768·1440px | 통과 | 네 너비 모두 문서와 예약 모달 가로 넘침 0px이었다. 주차 양쪽 버튼은 모두 44×44px, 가운데 날짜 버튼은 최소 44px, 예약 행 글자는 14px로 확인했다. 360px 모달 360px, 390px 모달 390px, 768px 모달 732px, 1440px 모달 760px였다. |
| 키보드·새로고침·뒤로가기·콘솔 | 통과 | 주차 버튼은 `Enter`로 열리고 달력 `Escape`는 예약 상세로 돌아왔다. 516호 8월 17–23일의 예약 상세를 새로고침해도 선택 예약·주차·4건을 복원했다. 전체 흐름과 네 반응형 너비에서 warning/error 0건, 단일 인라인 스크립트 `new Function` 구문 분석 통과를 확인했다. |
| 대표 PNG | 통과 | `admin-reservation-week-1440.png`, `admin-reservation-week-390.png`, `admin-reservation-week-calendar-1440.png`, `admin-reservation-week-calendar-390.png`을 실제 브라우저에서 저장하고 시각 확인했다. |

## 추가 검증 · 예약 숙박 인원과 메이드 표시

> 2026-08-18 로컬 HTTP의 인앱 브라우저에서 예약 상세의 인원 증감, 유형별 경계, 간편 예약 기본 인원, 과거 기록, 청소 재통보 전·후 메이드 표시를 확인했다. 인명·예약·청소 통보는 기능 확인용 데모이며 고객명·연락처·PIN은 메이드 화면에 전달하지 않는다.

| 항목 | 결과 | 실제 확인 내용 |
|---|---|---|
| 객실 유형별 기본·최대 인원 | 통과 | 스탠다드 `기본 2명 · 최대 2명`, 프리미어 `2 · 3명`, 파셜 오션뷰 `2 · 4명`, 패밀리 투룸 `4 · 6명`을 예약 상세에서 확인했다. 화면의 기존 객실 타입 명칭은 바꾸지 않았다. |
| 객실 옆 인원 스테퍼 | 통과 | 객실 첫 칸 바로 옆에 `− / N명 / +`를 배치했다. 각 버튼은 44×44px이며 클릭·Enter·Space가 한 번에 1명만 증감하고, 1명과 객실별 최대값에서 해당 버튼이 비활성화됐다. `인원수`, 현재값, `기본 N명 · 최대 M명`을 접근성 이름·설명으로 제공하고 포커스 테두리가 잘리지 않음을 확인했다. |
| 간편 예약 기본 인원 | 통과(브라우저·정적) | 314호 패밀리 투룸의 빈 날짜를 간편 예약표에서 접수하자 별도 입력 없이 4명으로 저장되고, 예약 셀 접근성 이름과 상세에 4명이 표시됐다. 공통 저장 명령이 모달을 거치지 않은 드래그 예약에도 유형 기본값을 넣는다. |
| 최대 인원 초과 차단 | 통과(브라우저·정적) | 네 유형에서 최대값에 도달하면 `+`가 비활성화됐다. 숨은 입력값을 0·소수·최대+1로 바꾸더라도 최종 저장 명령의 정수·1명 이상·유형 최대 이하 검증이 예약 변경을 거부하고 인원 스테퍼로 포커스를 보내는 분기를 확인했다. |
| 인원수만 수정·최신본 보호 | 통과(브라우저·정적) | 332호 일정은 그대로 두고 2명→3명만 저장하자 같은 예약의 인원만 바뀌고 객실 카드의 청소 상태가 `저장 전`으로 전환됐다. 예약 최신본 확인값에도 인원이 포함돼 오래 열어 둔 수정·취소 창이 새 값을 덮지 못한다. |
| 객실 타입 변경 최대 인원 보호 | 통과(정적) | 현재·미래 예약 인원이 새 타입 최대를 넘으면 객실 타입 하향 변경을 차단한다. 이미 체크아웃한 과거 예약은 타입 변경을 막지 않고 당시 저장 인원을 그대로 보존·표시한다. |
| 재통보 전 기존 인원 유지 | 통과 | 통보 완료 상태의 332호를 2명→3명으로 저장한 직후 이서연 메이드 화면은 기존 통보 기준 2명을 유지했다. 관리자 배정 화면은 `숙박 인원 변경 · 저장 전`으로 표시하고 `변경 1건 저장·통보`를 활성화했다. |
| 재통보 후 메이드 반영 | 통과 | 관리자가 저장·통보한 뒤 이서연의 다음 근무일 청소 순서와 알림에서 332호는 3명, 변경하지 않은 639호는 2명으로 표시됐다. 인원만 원래 값으로 되돌리면 순변경 0건이 되어 중복 재통보하지 않는 분기도 확인했다. |
| 메이드 내 업무·청소 상세 | 통과(브라우저·정적) | 예약에 연결된 청소는 통보 대상의 예약 ID와 인원을 작업 시작 시점에 함께 보존하고, 메이드 내 업무 카드와 청소 상세가 그 스냅샷의 `숙박 인원 N명`을 사용한다. 예약과 연결되지 않은 현장 청소는 숫자를 추측하지 않으며, 과거 데모 회차에 스냅샷이 없으면 `인원 미기록`으로 명시한다. |
| 과거 예약 읽기 전용 | 통과 | 516호의 8월 17–23일 지난 예약 네 건은 각각 `2명`을 표시하면서 인원 스테퍼·저장·취소 행동을 0개로 유지했다. |
| 요금·시간·랜덤 배정 독립 | 통과(정적) | 숙박 인원은 청소요금·예상시간·랜덤 배정 가중치에 사용하지 않는다. 랜덤 초안의 조건 변경 감지에만 포함해, 인원이 바뀐 오래된 초안을 그대로 통보하지 못하게 했다. |
| 360·390·768·1440px | 통과 | 네 너비 모두 문서·모달 가로 넘침 0px이었다. 360/390px도 객실과 132px 스테퍼를 첫 행에 유지하고 체크인·체크아웃은 아래에 배치했으며, 768/1440px에서는 객실·인원과 체크인·체크아웃이 각각 같은 행을 유지했다. |
| 콘솔·구문·대표 PNG | 통과 | 인원 저장·메이드 재통보 전후·네 반응형 너비에서 warning/error 0건, 인라인 스크립트 구문 분석과 `git diff --check` 통과를 확인했다. `admin-reservation-guests-1440.png`, `admin-reservation-guests-390.png`, `maid-reservation-guests-390.png`을 실제 PNG로 저장하고 시각 확인했다. |

## 추가 검증 · 투숙 중 현재 예약 수정과 다음 예약 등록

> 2026-08-18 로컬 HTTP의 인앱 브라우저와 Chrome + Playwright에서 117·142·553·762호를 실제 조작했다. 투숙 중이라는 이유만으로 예약을 잠그지 않되, 실제 예약 겹침과 청소 출입·업무일 충돌은 계속 막는 범위를 확인했다.

| 항목 | 결과 | 실제 확인 내용 |
|---|---|---|
| 현재 예약 수정·취소 분리 | 통과 | 투숙 중인 117호와 142호는 `현재 예약 수정`을 열어 일정과 숙박 인원을 바꿀 수 있었다. 체크인이 시작된 현재 예약에는 `예약 취소`가 없고 객실 상세의 `지금 체크아웃` 흐름을 유지했다. |
| 인원·체크아웃 시각과 메이드 반영 | 통과 | 117호를 2명→3명, 체크아웃 13:00→14:00으로 저장하자 같은 예약을 유지했다. 아직 시작하지 않은 김민지1의 내 업무와 청소 상세는 `숙박 인원 3명`, `시작 가능 14:00`, `체크아웃 14:00`으로 함께 바뀌었다. |
| 다음 예약 별도 등록 | 통과 | 117호 현재 예약 화면의 `다음 예약 등록`은 객실을 117호 한 개로 고정하고 8월 15일 16:00→16일 11:00을 제안했다. 저장 뒤 현재 예약을 덮어쓰지 않고 카드가 `예약 관리 · 2건`으로 바뀌었다. |
| 실제 반개구간 겹침 | 통과 | 다음 예약 체크인을 현재 체크아웃 전인 12:00으로 입력하면 기존 예약과 겹친다는 이유로 차단하고 체크인 입력으로 포커스를 보냈다. 현재 체크아웃과 같은 13:00은 `[체크인, 체크아웃)` 경계라 별도 1박 예약으로 저장했다. |
| 예정 체크아웃 경과·실제 점유 | 통과 | 기준일을 8월 16일로 옮겨 117호 예정 체크아웃 8월 15일 13:00이 지난 상태에서도 현재 예약을 과거 기록으로 넘기지 않고 2명→1명 수정 저장을 허용했다. 반면 실제 점유와 겹칠 수 있는 `다음 예약 등록`은 숨기고 현재 체크아웃을 미래로 갱신하거나 `지금 체크아웃`을 먼저 처리하라는 이유를 표시했다. |
| 체크아웃 미입력 투숙 | 통과 | 553호는 카드에 `투숙 정보 입력`을 표시하고 체크인·체크아웃을 추정하지 않은 빈 입력을 열었다. 첫 저장 오류는 체크인으로 포커스를 보냈으며, 객실 상세와 간편 예약표는 체크아웃 입력 전 다음 예약을 잠갔다. 실제 투숙 정보를 저장한 뒤에는 553호 고정 `다음 예약 등록`이 8월 20일 16:00부터 열렸다. |
| 청소 출입·업무일 보호 | 통과 | 117호의 같은 날 체크아웃 시각 변경은 미시작 청소의 출입 시각·인원·준비 마감을 함께 갱신했다. 담당 청소 업무일을 바꾸는 체크아웃 날짜 이동은 청소 화면에서 먼저 조율하도록 차단했고, 직전 퇴실 청소 PIN 조회 뒤 다음 예약 취소가 준비 마감을 바꾸는 경우도 취소 행동을 숨겼다. |
| 운영 차단 유지 | 통과 | 762호 `확인 필요 · 예약 불가`, 운영 중지, 오프라인·오래된 관리자 상태는 계속 예약 등록·수정을 막는다. 투숙 중 자체와 청소·검수·촛불 미준비는 미래 예약을 막는 이유로 사용하지 않는다. |
| 키보드·포커스·이력 | 통과 | 현재 예약에서 `다음 예약 등록`을 열고 `Escape`를 누르면 같은 현재 예약의 다음 예약 버튼으로, 다시 `Escape`를 누르면 원래 117호 카드 예약 버튼으로 포커스가 돌아갔다. 주차 이동과 예약 행 전환도 최초 외부 진입 버튼을 보존했다. 모바일 간편 예약표에서 8월 14일 예약 수정 저장 뒤 포커스 셀을 고정 객실 열 오른쪽에 50px 전체 노출로 보정했다. |
| 360·390·768·1440px | 통과 | 네 너비 모두 문서·예약 모달 가로 넘침 0px, 객실과 인원 스테퍼 첫 행 유지, `− / +`와 `다음 예약 등록` 높이 44px 이상을 확인했다. 360px 모달은 360px, 390px 모달은 390px, 768px 모달은 732px, 1440px 모달은 760px였다. |
| 콘솔·구문·대표 PNG | 통과 | 겹침 오류 안내의 변수명 회귀를 실제 클릭에서 찾아 수정한 뒤 위 흐름과 네 너비의 warning/error 0건을 다시 확인했다. 단일 인라인 스크립트 구문 분석과 `git diff --check`를 통과했고 `admin-occupied-reservation-1440.png`, `admin-occupied-reservation-390.png`을 실제 PNG로 저장했다. |

## 추가 검증 · 전체 캘린더 일요일–토요일 고정 열

> 2026-08-18 로컬 HTTP의 인앱 브라우저에서 객실 날짜, 관리자 주급, 메이드 주급, 근무 기록, 예약 주차 달력과 간편 예약 날짜표를 확인했다. 대한민국 공휴일은 2026년 정적 데모 fixture이며 실시간 공휴일 서비스가 아니다.

| 항목 | 결과 | 실제 확인 내용 |
|---|---|---|
| 공통 요일 열·월 배치 | 통과 | 다섯 월간 달력 문맥 모두 헤더가 정확히 `일월화수목금토`였다. 2026년 8월 42칸은 첫 칸 `7/26`, 첫 행 마지막 `8/1`, 마지막 행 첫 칸 `8/30`, 마지막 칸 `9/5`로 고정됐다. |
| 일요일·토요일·공휴일 | 통과 | 8/16·8/23 일요일 빨간색, 8/15 광복절·8/17 대체공휴일 빨간색, 8/22 일반 토요일 파란색을 계산 스타일로 확인했다. 토요일인 8/15도 공휴일 빨간색이 우선했고, 공휴일이 아닌 8/14 말복·8/19 칠석은 평일색을 유지했다. 인접 월의 일요일·토요일도 흰 배경 대비 각각 5.49:1·4.93:1을 확보한 최종 색으로 대표 PNG를 다시 저장했다. |
| 비색상 표식 | 통과 | 광복절·대체공휴일 날짜 안에 `휴`가 보이고, 공휴일 접근성 이름은 각각 `광복절`, `광복절 대체공휴일`을 포함했다. 7월로 이동해 제헌절도 빨간색·`휴`·공휴일명으로 표시되는지 확인했다. |
| 선택 주차 두 행 강조 | 통과 | 8/17–23 운영 주차는 17–22일 뒤 23일 일요일이 다음 행 첫 칸으로 내려가도 7개 셀 모두 `aria-pressed=true`였다. 8/23을 눌러도 예약 주차 값은 `2026년 8월 17일(월)–23일(일)`로 유지돼 기존 월요일–일요일 업무 주 계산이 바뀌지 않았다. |
| 간편 예약 날짜표 | 통과 | 날짜 헤더에서 8/15·16·17은 빨간색, 8/22는 파란색이고 8/15·17에는 `휴`가 표시됐다. 360·390·768·1440px 모두 헤더 높이 58px 안에서 내용 넘침 0, 문서 가로 넘침 0이었으며 날짜 영역의 내부 가로 스크롤만 유지됐다. |
| 360·390·768·1440px | 통과 | 네 너비 모두 월간 달력 7열, 42칸, 셀 최소 높이 44px, 문서·대화상자 가로 넘침 0이었다. 360/390px 달력 너비는 각각 360/390px, 768/1440px에서는 최대 420px였다. |
| 키보드·포커스·이력 | 통과 | 주차 버튼을 키보드로 열고 선택일에 초기 포커스를 두며, 마지막 `닫기`에서 `Tab`은 첫 `이전 달`로, 첫 버튼에서 `Shift+Tab`은 `닫기`로 순환했다. `Escape`는 원래 주차 버튼으로 포커스를 복원했고, 뒤로가기는 달력만 닫고 앞으로가기는 같은 7월·일요일 우선 열을 복원했다. |
| 정적·콘솔 | 통과 | 공통 `CALENDAR_WEEKDAYS`, `calendarDayMeta()`, 2026 대한민국 공휴일 fixture와 향후 캘린더 계약을 정적으로 검사했다. 단일 인라인 스크립트 구문 분석, `git diff --check`, 브라우저 warning/error 0건을 확인했다. |
| 대표 PNG | 통과 | `admin-calendar-standard-1440.png`, `admin-calendar-standard-390.png`, `admin-reservation-week-calendar-1440.png`, `admin-reservation-week-calendar-390.png`, `admin-weekly-work-history-calendar-1440.png`, `admin-weekly-work-history-calendar-390.png`, `admin-mobile-pay-calendar.png`, `admin-mobile-calendar.png`, `admin-quick-booking-1440.png`, `admin-quick-booking-390.png`을 실제 브라우저 캡처 후 실제 PNG로 저장했다. |

## 추가 검증 · 전일 미배정·미완료 청소 이월

> 2026-08-18 로컬 HTTP 브라우저에서 시나리오 14를 실제 확인했다. 전날 미배정·배정 후 미시작·진행 중인 같은 수행 회차를 분리하고, 완료 시각·주급 귀속은 정적 계약까지 함께 확인했다.

| 항목 | 결과 | 실제 확인 내용 |
|---|---|---|
| 전일 미배정 이월 | 통과 | 750호는 같은 청소 대상으로 다음 날 배정표에 `전일 이월 · 미배정`, `원 계획 8월 16일`, `이월 1일째`가 표시됐다. 신규 당일 대상과 같은 표에서 담당을 선택할 수 있고 별도 복제 행은 없었다. |
| 전일 배정 후 미시작 | 통과 | 117호는 김민지2의 전날 1번째 배정을 `김민지2 · 1번째 → 미배정` 이력으로 남긴 뒤 다음 날 미배정으로 열렸다. 월요일 근무 불가인 김민지2는 후보에서 빠지고 가능한 7명만 표시됐다. |
| 시작 후 미완료 | 통과 | 540호는 김민지1의 진행 중인 같은 수행 회차를 유지하며 랜덤·담당 변경 표에서는 빠졌다. 메이드 상세에서 `전일 이월 · 미완료`, 계획 서비스일 8월 16일, 현재 수행일 8월 17일과 기존 사진 진행 2/14가 함께 표시됐다. |
| 현장 완료·업로드·검수 제외 | 통과 | 528호 현장 완료·업로드 대기는 새 배정 대상이 아니라 기존 사진 전송·전체 제출 흐름에 남았고, 639호 검수 대기도 배정표에 중복되지 않았다. 진행 탭은 재배정 전 540호와 528호 2건만 표시했다. |
| 동일 대상 ID·중복 방지 | 정적·브라우저 확인 | 같은 날짜 재진입은 이월 이벤트 키로 한 번만 처리하고, 8월 18일로 다시 넘겼을 때 기존 이월 대상은 ID를 바꾸지 않고 `이월 2일째`가 됐다. 네 너비 모두 DOM 중복 ID 0건이었다. |
| 원 계획일·실제 완료일 | 정적·브라우저 확인 | 관리자·메이드 상세에서 원 계획일과 현재 수행일을 분리 표시했다. 시작·현장 완료·전체 제출 handler는 실제 선택 날짜와 한국시간을 기록하고, 원 계획일을 덮어쓰지 않는 정적 계약을 확인했다. |
| 실제 완료일 기준 주급 | 정적 확인 | 제출 주차는 원 계획일이나 늦은 제출일이 아니라 `completedAt`의 실제 완료일에서 계산하고, 제출 검증도 같은 완료 시각과 주차를 재확인한다. 사진이 남은 540호는 이번 브라우저 검증에서 임의 완료시키지 않았다. |
| 권한·직접 URL | 통과 | 메이드 전환 뒤 관리자 `객실별 담당 수정` 컨트롤은 0건이었고, 김민지1에게는 계속 수행 중인 540호·업로드 대기 528호·새로 통보한 750호만 표시됐다. 김민지2의 과거 담당 이력은 관리자 화면에만 남았다. |
| 출입 가능 시간·일정 충돌 | 정적·브라우저 확인 | 진행 중 이월은 현재 수행일 00:00부터 이어갈 수 있고, 미시작 재배정은 다음 날 시작 가능 시각을 다시 사용했다. 연박 청소의 지난 출입 종료 시각은 재확인 플래그가 있으면 PIN·시작을 차단하는 정적 계약을 확인했다. |
| 랜덤 배정·수동 수정 | 통과 | 117호를 이서연, 750호를 김민지1에게 수동 지정해 2건만 저장·통보했다. 진행 탭은 2건에서 4건으로 늘고 미배정 5건은 대기 유지됐으며, 김민지1 화면에 750호가 2번째 청소로 추가됐다. |
| 360·390·768·1440px | 통과 | 관리자 배정표와 메이드 상세의 문서 가로 넘침은 네 너비 모두 0px였다. 담당 select와 `계속 청소` 버튼 높이는 모두 44px 이상이며 긴 이월 배지·원 계획일·객실 정보는 잘리지 않았다. |
| 키보드·포커스·뒤로가기 | 통과 | 담당 select는 접근성 이름으로 조작됐고, 메이드가 540호 상세을 연 뒤 브라우저 뒤로가기를 하면 `계속 청소` 버튼으로 포커스가 복원됐다. 선택 날짜 8월 17일과 역할·화면 URL도 유지됐다. |
| 접근성·콘솔·정적 검사 | 통과 | 이월 상태는 색뿐 아니라 `전일 이월 · 미배정/미완료`와 원 계획일 텍스트로 전달했다. 네 너비 모두 DOM 중복 ID 0건, 브라우저 warning/error 0건을 확인했다. |
| 대표 PNG | 통과 | 실제 1440×1000 `QA/screenshots/admin-cleaning-rollover-1440.png`, 390×844 `QA/screenshots/admin-cleaning-rollover-390.png`, 390×844 `QA/screenshots/maid-cleaning-rollover-390.png`을 PNG로 저장했다. |

## 추가 검증 · 오늘·내일 배정과 당일 추가·취소·변경 알림

> 2026-08-18 격리 작업 브랜치의 로컬 HTTP에서 관리자와 김민지1·김민지2·이서연 화면을 실제 조작했다. 아래 앱 알림과 업무 갱신은 브라우저 메모리 데모이며 실제 푸시·SMS·전화 발송이 아니다.

| 항목 | 결과 | 실제 확인 내용 |
|---|---|---|
| 오늘·내일 탭과 건수 | 통과 | 초기 관리자 청소 탭은 `오늘 배정 1 / 내일 배정 3 / 진행 중 / 검수 대기 / 완료` 순서였다. 숫자는 미배정 수가 아니라 날짜별 전체 청소대상 수이고, 선택한 화면 제목과 대상일이 각각 8월 15일·16일로 맞았다. |
| URL·뒤로가기 | 통과 | 내일 탭은 URL에 `cleaningDay=tomorrow`, 오늘 탭은 `cleaningDay=today`를 기록했다. 오늘→내일 전환 뒤 브라우저 뒤로가기로 오늘 탭·날짜·선택 상태를 복원했다. |
| 같은 날짜 키 원장 | 통과 | 오늘·내일 왕복과 날짜 전진 뒤에도 청소대상 ID·담당·순서를 복제하지 않았다. 8월 16일 623호는 내일 통보 때와 대상일 오늘 화면에서 같은 대상 한 건으로 유지됐다. |
| 내일 통보의 대상일 활성화 | 통과 | 8월 16일 623호를 이서연에게 저장·통보하자 8월 15일에는 `내일 통보 일정`만 보이고 실행 버튼은 없었다. 운영일을 8월 16일로 전진하자 같은 담당·순서·요금·일정의 미시작 수행 회차가 정확히 한 번 생겼다. |
| 기존 수행 회차와 당일 활성화 충돌 | 통과 | 시나리오 2를 8월 17일 오늘 배정 URL로 직접 열자 332·350·639호의 기존 진행·검수 회차를 덮어쓰지 않고 배정 행과 대상 메이드 일정에 `활성화 보류 / 관리자 확인 대기 · 시작 불가`를 표시했다. 350호의 기존 검수를 승인하자 검수 대기 2→1을 보존한 채 새 350호 수행 회차만 한 번 활성화하고 김민지1에게 시작 가능 알림을 남겼다. |
| 당일 직접 추가·저장 | 통과 | 오늘 352호를 직접 추가하자 청소대상 1→2건이 됐고, 김민지2에게 배정해 저장하기 전에는 메이드 업무가 생기지 않았다. 저장·통보 뒤 김민지2 `내 업무`에 `352호 · 퇴실 청소 · 시작 예정`과 통보 일정이 함께 나타났다. 이미 다른 미완료 청소가 있는 117·350호는 직접 등록 후보에서 제외됐다. |
| 미시작 담당 변경 | 통과 | 오늘 117호를 김민지1→이서연으로 바꿔 저장하자 김민지1 일정에서 제거되고 `기존 담당 종료 · 기존 1번째` 알림이 남았다. 이전 담당 알림에는 새 메이드 이름이 없었고, 이서연 알림에는 새 1번째·체크아웃 13:00·준비 마감·레이트 체크아웃 시각이 표시됐다. |
| 미통보 소프트 취소·재추가 | 통과 | 오늘 직접 추가한 미배정 352호를 필수 사유로 취소하자 현재 목록에서만 종료되고 메이드 알림은 만들지 않았다. 같은 날짜·객실·유형을 명시적으로 다시 추가하자 같은 대상을 재개했으며 이전 취소 이력은 남았다. |
| 통보 완료 취소·지속 알림 | 통과 | 김민지2에게 통보한 352호를 정해진 `운영 일정 변경` 사유로 취소하자 수행 업무가 제거되고 같은 통제 사유와 `남은 청소 없음` 알림은 알림 탭에 계속 남았다. 취소 전 저장·통보 시각·revision 스냅샷과 관리자·시각은 소프트 취소 레코드로 보존했다. 자유입력 사유 없이 선택형 라벨만 이력·알림에 남겼다. |
| 예약 취소 청소 원장 종결 | 통과 | 352호 8월 15일–16일 예약을 만들고 내일 퇴실 청소 한 건이 자동 집계된 것을 확인한 뒤 예약을 취소했다. 운영일을 8월 17일로 전진해도 취소한 예약의 퇴실 청소는 전일 이월로 다시 나타나지 않았다. 같은 객실·체크아웃 날짜를 새 예약이 다시 사용할 때는 이전 취소 revision을 이력으로 넘기고 새 미배정 의무만 여는 정적 계약도 함께 확인했다. |
| 실제 체크아웃의 미래 연박 취소 | 통과 | 142호의 8월 17일 연박 청소를 김민지1의 2번째로 저장·통보한 뒤 8월 16일 `지금 체크아웃`을 실행했다. 내일 배정과 김민지1 현재 일정에서 142호가 사라지고, 본인 알림에는 기존 2번째와 `남은 순서 1.350호`가 남았다. 운영일을 8월 18일까지 전진해도 취소한 연박 청소는 이월되지 않았고, 실제 체크아웃으로 새로 생긴 별도 퇴실 청소 의무만 유지됐다. |
| 같은 날 재투숙·재체크아웃 | 통과 | 142호에서 `지금 체크아웃 → 새 퇴실 청소 취소 → 투숙 시작 → 같은 날 지금 체크아웃`을 반복해도 동일 수동 대상 ID가 취소 이력을 보존한 미배정 청소로 다시 열렸다. 후속 예약이 없을 때 준비 마감은 기본 `15:30`, 당일 후속 체크인이 15:00일 때는 `얼리 체크인 15:00 · 준비 마감 14:30`으로 계산됐다. |
| 자동 대상 취소·남은 경로 | 통과 | 김민지1의 117호 다음에 352호를 2번째로 통보한 뒤 117호를 취소했다. 자동 대상 117호는 다시 나타나지 않았고, 352호는 통보 완료 1번째로 즉시 다시 확정됐다. 김민지1 알림에는 `남은 순서 1.352호`와 핵심 시각이 한 건으로 표시됐다. |
| 수행 상태 잠금 | 정적·화면 확인 | 같은 객실의 다른 미완료 회차, 청소 시작, 업로드, 전체 제출·검수 단계는 담당 select와 취소 버튼을 잠그고 진행 중·청소 상세·검수 대기에서 조정하도록 이유를 표시한다. 잠긴 행과 맞닿은 방향의 위·아래 버튼도 비활성이라 다른 객실을 통해 잠긴 순서를 간접 변경할 수 없었고, 이벤트 단계에서도 인접 대상을 다시 검사한다. 확인창 확정 직전에는 대상·예약·담당·순서·회차 fingerprint를 다시 검사한다. |
| 현재 일정·변경 알림 분리 | 통과 | 메이드 현재 일정에는 오늘·내일의 유효 통보만 나타나고 취소·과거·완료·검수 회차는 제외됐다. 담당 취소로 실행 업무와 현재 일정이 사라진 뒤에도 본인 대상 변경 사건은 알림 탭에 유지됐다. |
| 반응형·터치 | 통과 | 360/390/768/1440px에서 문서 가로 넘침은 모두 0px였다. 오늘·내일 탭, 직접 추가, 취소, 담당 select, 저장·통보 컨트롤은 네 너비 모두 최소 44px였다. |
| 모달·초점·접근성 | 통과 | 117호 취소 확인창은 대상·현재 담당·적용 결과·필수 운영 사유 선택지를 읽을 수 있는 대화상자로 열렸다. 사유 select에서 Escape로 닫자 원래 `117호 청소 취소·통보` 버튼으로 초점이 복원됐고, 상태는 색뿐 아니라 문구와 이유로 전달됐다. |
| 콘솔·대표 PNG | 통과 | 위 관리자·메이드 흐름에서 console warning/error 0건을 확인했다. `QA/screenshots/admin-cleaning-day-tabs-1440.png`, `QA/screenshots/admin-same-day-adjustment-390.png`, `QA/screenshots/maid-same-day-change-notice-390.png`을 실제 브라우저 PNG로 저장했다. |

## 시각 비교 기록

관리자 기준 이미지는 `reference/redesign-concepts/admin-next-day-assignment.png` 1536×1024, 구현 캡처는 1440×1000에서 비교했다. 새 근무 기록 화면은 같은 네이비·화이트·골드 토큰과 표·상태 배지 계열을 확장했다.

간편 예약은 `reference/redesign-concepts/admin-quick-booking-1440.png`와 `admin-quick-booking-390.png`에서 객실 고정 열·날짜 고정 행·노란 1박·파란 연박·회색 잠금·`ⓘ` 도움말의 시각 우선순위를 잡은 뒤, 실제 단일 HTML의 기존 관리자 셸과 360/390/768/1440px 규칙에 맞춰 구현했다.

| 비교 지점 | 기준과 구현 비교 |
|---|---|
| 정보 구조 | 관리자 `청소` 활성·상단 요약 뒤에 `근무표 → 동선 고려 랜덤 초안 → 객실별 담당 수정 → 메이드별 순서 수정`의 한 열 운영 흐름을 두었다. |
| 배정 정보 밀도 | 5열 표의 첫 열에 객실 호수·전체 타입명·요금을 묶고 청소 유형·자동/직접 등록 근거·일정·담당·상태를 분리했다. |
| 자동 구성 안내 | 요약 바로 아래 얇은 파란 안내 띠에 체크아웃·연박·직접 등록 수를 배치해 기존 카드/표 구조를 바꾸지 않았다. |
| 후보 제한 | 기준의 가능/불가 상태를 유지하되 최신 결정에 따라 드롭다운은 가능 제출자만 노출한다. |
| 타입별 보기 | 기존 얇은 선·카드 토큰으로 `전체 + 네 타입` 필터를 만들고 대상 수와 객실당 고정 요금을 한눈에 비교하게 했다. |
| 청소 순서 | 객실 행의 이동 버튼을 제거하고 별도 메이드별 보드에서 순번·객실·타입·요금·얼리/레이트 조정 예정 시각과 위/아래 버튼을 한 묶음으로 보여준다. |
| 업무 분장 | 메이드별 작업량·동선 비교판은 제거하고, 랜덤 초안 카드와 메이드별 객실·1–N 순서 보드를 관리자의 최종 조정 지점으로 사용한다. 각 순서 카드 제목 오른쪽에는 현재 배정 기본 청소요금 합계만 둔다. |
| 근무 기록 | 같은 카드 경계·얇은 선·상태색을 사용해 주차/사람 필터와 7일 기록을 별도 관리자 탭으로 확장했다. |
| 반응형 | 데스크톱 타입 필터·메이드 보드를 모바일 2열 필터·1열 순서 보드로 전환하고, 7일 가로 기록은 날짜별 세로 행으로 바꿨다. |
| 접근성 | 밀집된 주간 근무표는 `✓ / × / —`와 보이는 범례를 사용하고 각 셀에 메이드명·요일·상태 접근성 이름을 제공한다. 다른 운영 상태는 상태명·아이콘·이유 텍스트를 유지한다. |

## 대표 스크린샷

> 아래 금액이 보이는 기존 PNG는 정본 단가 확정 전 캡처다. 화면 구조·상호작용 참고로만 보존하며 현재 단가 증거로 사용하지 않는다. 새 `admin-type-photo-template-1440.png`과 `maid-type-photo-template-390.png`은 정본 단가 반영 후 캡처다.

- `QA/screenshots/admin-dashboard-cleaning-costs-1440.png`: 오늘·이번 주 확정액과 검수 대기 최대액, 주급 정산 이동을 보여 주는 관리자 첫 화면 1440×1000 · 실제 브라우저 캡처
- `QA/screenshots/admin-dashboard-cleaning-costs-390.png`: 같은 청소비 예상 지출 카드와 객실 요약의 모바일 적층 390×844 · 실제 브라우저 캡처
- `QA/screenshots/admin-copy-cleanup-1440.png`: 시스템 설명을 제거하고 상태·담당·순서 조작에 집중한 관리자 전날 배정 1440×1000 · 실제 브라우저 캡처
- `QA/screenshots/admin-info-tooltip-390.png`: 간편 예약의 `ⓘ` 도움말을 하단 내비게이션 위에 펼친 모바일 390×844 · 실제 브라우저 캡처
- `QA/screenshots/maid-copy-cleanup-390.png`: 시나리오 설명 없이 통보된 순서·현재 작업·객실별 다음 행동에 집중한 메이드 내 업무 390×844 · 실제 브라우저 캡처
- `QA/screenshots/maid-info-tooltip-390.png`: 528호 구역별 촬영 방법 `ⓘ`를 하단 내비게이션 위에 펼친 메이드 청소 상세 390×844 · 실제 브라우저 캡처
- `QA/screenshots/admin-quick-booking-1440.png`: 516호의 별도 1박 두 건·연박 3박 한 건·후속 1박 한 건과 내부 가로 날짜 스크롤 1440×1000 · 실제 브라우저 캡처
- `QA/screenshots/admin-quick-booking-390.png`: 터치 안전 안내·같은 예약 패턴·모바일 고정 객실 열을 보여 주는 390×844 · 실제 브라우저 캡처
- `QA/screenshots/admin-reservation-cancel-1440.png`: 352호 데모 예약 대상·퇴실 청소 준비·담당 영향·인접 일정·외부 OTA/PMS 경계·선택형 운영 사유를 한 화면에서 확인하는 취소 대화상자 1440×1000 · 실제 브라우저 캡처
- `QA/screenshots/admin-reservation-cancel-390.png`: 같은 취소 영향과 최종 확인 행동을 44px 버튼으로 적층한 모바일 바텀시트 390×844 · 실제 브라우저 캡처
- `QA/screenshots/admin-reservation-week-1440.png`: 516호의 8월 17–23일 예약 네 건과 이전·다음 주 탐색을 함께 보여 주는 데스크톱 대화상자 1440×1000 · 실제 브라우저 캡처
- `QA/screenshots/admin-reservation-week-390.png`: 같은 주간 예약 네 건과 44px 주차 이동 버튼을 보여 주는 모바일 바텀시트 390×844 · 실제 브라우저 캡처
- `QA/screenshots/admin-calendar-standard-1440.png`: 일요일–토요일 고정 열, 공휴일 `휴`, 토요일 파란색과 8월 17–23일 두 행 주차 강조를 함께 보여 주는 데스크톱 달력 1440×1000 · 실제 브라우저 캡처
- `QA/screenshots/admin-calendar-standard-390.png`: 같은 공통 달력 규칙을 보여 주는 모바일 바텀시트 390×844 · 실제 브라우저 캡처
- `QA/screenshots/admin-reservation-week-calendar-1440.png`: 날짜 한 번 선택으로 월요일–일요일 운영 주차를 고르되 일요일–토요일 열을 유지하는 데스크톱 달력 1440×1000 · 실제 브라우저 캡처
- `QA/screenshots/admin-reservation-week-calendar-390.png`: 8월 17–22일과 다음 행 23일이 같은 선택 주차로 표시된 모바일 달력 390×844 · 실제 브라우저 캡처
- `QA/screenshots/admin-reservation-guests-1440.png`: 332호 프리미어 예약의 객실 옆 3명·최대값 스테퍼와 일정 입력을 보여 주는 데스크톱 대화상자 1440×1000 · 실제 브라우저 캡처
- `QA/screenshots/admin-reservation-guests-390.png`: 같은 객실·인원 첫 행과 44px 증감 버튼을 보여 주는 모바일 바텀시트 390×844 · 실제 브라우저 캡처
- `QA/screenshots/admin-occupied-reservation-1440.png`: 117호 현재 예약의 일정·인원 수정과 별도 `다음 예약 등록`을 한 대화상자에서 확인하는 데스크톱 1440×1000 · 실제 브라우저 캡처
- `QA/screenshots/admin-occupied-reservation-390.png`: 투숙 중 현재 예약의 객실 고정·인원 스테퍼·수정 저장을 보여 주는 모바일 바텀시트 390×844 · 실제 브라우저 캡처
- `QA/screenshots/maid-reservation-guests-390.png`: 재통보 뒤 이서연의 332호 3명·639호 2명 청소 순서를 함께 보여 주는 메이드 모바일 화면 390×844 · 실제 브라우저 캡처
- `QA/screenshots/admin-room-catalog-1440.png`: 8월 객실 마스터 121개·타입별 22/51/13/35개 요약과 762호 B 엘리베이터·투숙 상태 확인 필요 표시 1440×1000 · 실제 브라우저 캡처
- `QA/screenshots/admin-room-catalog-390.png`: 같은 객실 마스터 요약과 모바일 객실 카드 390×844
- `QA/screenshots/admin-room-four-states-1440.png`: 큰 예약 요약 행 없이 350호 예약 수정 버튼과 352호 예약 등록 버튼을 하단 행동으로 유지한 객실 카드 1440×1000 · 실제 브라우저 캡처
- `QA/screenshots/admin-room-card-priority-390.png`: 350호 체크인→체크아웃·얼리 배지·주 상태는 유지하고 중복 예약 행만 제거한 모바일 카드 390×844 · 실제 브라우저 캡처
- `QA/screenshots/admin-room-stay-progress-390.png`: 142호 `연박 2/4일차` 일정 배지와 하단 예약 버튼을 함께 보여 주는 모바일 카드 390×844 · 실제 브라우저 캡처
- `QA/screenshots/admin-available-room-edit-390.png`: 516호 고객 배정 가능 객실의 기존 카드·상세 편집 구성 모바일 390×844 · 실제 브라우저 캡처
- `QA/screenshots/admin-assignment-elevator-1440.png`: 청소대상 호수·타입·요금·엘리베이터 위치를 함께 표시한 관리자 배정표 1440×1000
- `QA/screenshots/maid-bomb-room-report-390.png`: 정본 단가 확정 전 메이드 203호 폭탄방 신고 구조 캡처 · 현재 금액 증거 아님
- `QA/screenshots/admin-bomb-room-inspection-390.png`: 정본 단가 확정 전 관리자 302호 폭탄방 검수 구조 캡처 · 현재 금액 증거 아님
- `QA/screenshots/admin-bomb-room-payroll-1440.png`: 관리자 폭탄방 청소비의 객실별 기본·추가·합계·결정 상태 데스크톱 1440×1000
- `QA/screenshots/admin-payroll-cleaning-ledger-1440.png`: 관리자 주급 상세의 객실별 청소 내역 데스크톱 1440px · 실제 브라우저 캡처
- `QA/screenshots/admin-payroll-cleaning-ledger-390.png`: 같은 청소 내역의 모바일 적층 행과 객실별 금액 내역 390px · 실제 브라우저 캡처
- `QA/screenshots/admin-payroll-per-maid-toggle-1440.png`: 김민지2만 지급 완료, 김민지1·이서연은 지급 대기인 메이드별 독립 스위치 데스크톱 1440×1000 · 실제 브라우저 캡처
- `QA/screenshots/admin-payroll-per-maid-toggle-390.png`: 같은 주차에서 김민지2 지급 완료와 이서연 지급 대기를 비교하는 모바일 390×844 · 실제 브라우저 캡처
- `QA/screenshots/maid-bomb-room-pay-history-390.png`: 정본 단가 확정 전 메이드 주급·폭탄방 승인 구조 캡처 · 현재 금액 증거 아님
- `QA/screenshots/maid-room-issue-multi-photo-390.png`: 메이드가 등록한 객실 특이사항 메모·이미지 2장과 관리자 확인 대기 상태 390×844
- `QA/screenshots/admin-room-issue-gallery-1440.png`: 관리자 203호 객실 상세의 동일 특이사항 기록·이미지 갤러리 1440×1000
- `QA/screenshots/admin-assignment-type-filter-1440.png`: 정본 단가 확정 전 패밀리 타입 필터·담당 선택 구조 캡처 · 현재 금액 증거 아님
- `QA/screenshots/admin-maid-order-total-1440.png`: 랜덤 완전 배정 뒤 여러 메이드 순서 카드 제목 오른쪽의 `총 청소요금 · N건`과 금액을 나란히 비교하는 1440×1000 · 실제 브라우저 캡처
- `QA/screenshots/admin-maid-order-board-390.png`: 관리자 모바일 순서 수정에서 350호 얼리 체크인 15:00 배지, 연속 순번·위/아래 이동과 카드 제목 오른쪽 `총 청소요금 · 1건 / 16,000원`을 함께 보여 주는 390×844 · 실제 브라우저 캡처
- `QA/screenshots/admin-cleaning-day-tabs-1440.png`: 같은 날짜 키 원장을 오늘·내일 배정으로 나눈 관리자 청소 탭과 날짜별 전체 대상 건수 1440×1000 · 실제 브라우저 캡처
- `QA/screenshots/admin-same-day-adjustment-390.png`: 당일 청소 취소 영향과 개인정보 입력을 막는 통제 운영 사유 선택지를 보여 주는 모바일 바텀시트 390×844 · 실제 브라우저 캡처
- `QA/screenshots/maid-same-day-change-notice-390.png`: 재배정 뒤 메이드 본인에게만 새 순서·체크아웃·마감·레이트 체크아웃을 보여 주는 앱 내부 변경 알림 390×844 · 실제 브라우저 캡처
- `QA/screenshots/admin-random-assignment-1440.png`: 근무표 바로 다음 동선 고려 랜덤 초안, 열린 단일 기준 툴팁, 그 아래 객실별 담당 수정을 보여 주는 데스크톱 1440×1000 · 실제 브라우저 캡처
- `QA/screenshots/admin-random-assignment-390.png`: 같은 `근무표 → 랜덤 초안 → 세부 수정` 순서와 열린 기준 툴팁·되돌리기 행동을 보여 주는 모바일 390×844 · 실제 브라우저 캡처
- `QA/screenshots/admin-partial-assignment-390.png`: 401호만 저장 전 배정된 상태에서 402·412호 미배정 대기와 활성 `배정된 객실만 저장·통보`가 공존하는 모바일 390×844
- `QA/screenshots/admin-weekly-worktable-symbols-390.png`: 관리자 모바일 `메이드 주간 근무표`의 `✓ / ×` 도형 전용 셀과 전체 7일 표시 390×844
- `QA/screenshots/admin-auto-early-late-1440.png`: 한 예약 ID의 `1. 체크인 일시 → 2. 체크아웃 일시` 순서와 자동 판정 안내를 보여 주는 예약 대화상자 1440×1000
- `QA/screenshots/admin-auto-early-late-390.png`: 한 예약 ID의 체크인→체크아웃 순서와 기본 16:00·11:00 자동 판정이 보이는 모바일 예약 바텀시트 390×1000
- `QA/screenshots/admin-weekly-work-history-1440.png`: `메이드 3명`과 메이드별 날짜 합계 `15일·12일·11일`을 분리한 근무 기록 데스크톱 1440×1000
- `QA/screenshots/admin-weekly-work-history-390.png`: 월–일 조회 주차 버튼과 `명 / 일` 분리 요약을 쌓아 표시한 근무 기록 모바일 390×844
- `QA/screenshots/admin-weekly-work-history-calendar-1440.png`: 일요일–토요일 고정 열의 2026년 8월 달력에서 8월 10–16일 운영 주차를 두 행으로 선택한 데스크톱 1440×1000
- `QA/screenshots/admin-weekly-work-history-calendar-390.png`: 같은 두 행 주차 선택과 이후 주차 잠금이 보이는 모바일 바텀시트 390×844
- `QA/screenshots/maid-weekly-availability-390.png`: 일요일 12:00–23:59 제출 안내와 제출 전 잠금 상태를 보여 주는 메이드 다음 주 가능일 모바일 390×844
- `QA/screenshots/admin-type-photo-template-1440.png`: 프리미어 퇴실 청소 `v7`의 필수 10장·선택 1장과 별도 `TV 켜짐·화면 출력 확인` 규칙을 보여 주는 관리자 템플릿 1440×1000 · 실제 브라우저 캡처
- `QA/screenshots/maid-type-photo-template-390.png`: 메이드 528호 프리미어 퇴실 청소 v5의 이전 촬영 화면 참고 · 현재 사진 전용 검증 근거 아님
- `QA/screenshots/maid-zone-camera-390.png`: 체크리스트 없이 구역별 사진과 별도 TV 필수 슬롯을 보여 주는 현재 `v7` 모바일 390×844 · 실제 브라우저 캡처
- `QA/screenshots/maid-zone-camera-1440.png`: 체크리스트 없이 구역별 사진과 별도 TV 필수 슬롯을 보여 주는 현재 `v7` 데스크톱 1440×1000 · 실제 브라우저 캡처
- `QA/screenshots/maid-tv-on-required-390.png`: 528호 메이드 상세에서 비어 있는 `TV 켜짐·화면 출력 확인 · 필수`와 촬영·갤러리 버튼을 보여 주는 390×844 · 실제 브라우저 캡처
- `QA/screenshots/admin-tv-on-inspection-1440.png`: 528호 전체 제출 뒤 같은 TV 필수 사진을 관리자 검수 갤러리에서 확인하는 1440×1000 · 실제 브라우저 캡처
- `reference/redesign-concepts/admin-next-day-assignment.png`: 관리자 배정 화면 기준 1536×1024

- `QA/screenshots/admin-room-info-edit-1440.png`: 객실번호 읽기 전용·타입·엘리베이터 편집과 적용 범위 안내 데스크톱 1440×720
- `QA/screenshots/admin-room-info-edit-390.png`: 762호 B 엘리베이터가 미리 선택되고 현재 투숙 상태만 확인하도록 단순화한 객실 정보 수정 폼 390×844 · 실제 브라우저 캡처
- `QA/screenshots/admin-manual-checkout-390.png`: 투숙 중 객실의 예정 체크아웃 보존·실제 체크아웃·청소 초안 확인창 모바일 390×844

## 확인된 프로토타입 한계

- 체크아웃·연박 신청 자동 구성, 직접 등록, 가능일 제출·담당·순번·통보·실근무 완료 기록은 현재 탭 메모리와 데모 fixture다. 실제 예약 서버 영속 저장·동시성·불변 이벤트 원장이 아니다.
- 객실 특이사항 이미지 선택·미리보기·관리자 조회는 현재 탭 메모리의 `blob:` URL 시뮬레이션이다. 실제 이미지 서버 전송·재개·영속 보존·악성 파일 검사는 구현하지 않았고 초기화·시나리오 교체·탭 종료 뒤 복원되지 않는다.
- 폭탄방 신고 이미지·검수 결정·객실별 추가금 원장도 현재 탭 메모리와 데모 fixture다. 실제 파일 선택기는 자동화하지 않고 `데모 이미지 2장`으로 신고 흐름을 확인했으며, 실제 이미지 서버 업로드·장기 보존·검수 동시성·급여 송금은 구현하지 않았다.
- 전체 반려 뒤 최초 수행자에게 자동 귀속되는 무급 재청소와 0원 완료 이력도 탭 메모리 데모다. 실제 근로·급여 시스템에 0원 정산을 전송하거나 다른 외부 서비스에서 재배정을 강제하지 않는다.
- `배정 통보 완료`는 앱 내부 화면 갱신 시뮬레이션이며 실제 푸시·SMS·전화 발송이 아니다.
- 랜덤 배정 초안은 현재 탭 메모리에서 여러 후보를 탐색하는 데모이며 전역 최적해·실제 이동시간을 보장하지 않는다. 완료 가능한 객실 수를 먼저 최대화하고 그 후보 안에서 1순위 총 청소요금 격차·편차, 2순위 엘리베이터·호수 거리를 적용하며 기존 통보·관리자 수동 배정을 보존하지만, 실제 운영에서는 서버 트랜잭션·동시 편집 잠금·대규모 성능 계측이 필요하다.
- 타입별 사진 템플릿은 객실번호를 타입에 매칭한 뒤 같은 타입 전체에 동일한 고정 슬롯을 사용한다. 참고 9실·123장은 촬영 항목 문구의 근거이고 공간 수 차이의 근거가 아니다. 새 퇴실 청소 `v7`은 중립 화면의 `TV 켜짐·화면 출력 확인` 슬롯을 별도 필수 사진으로 사용하고 기존 `v6`에는 소급하지 않는다. 일반 슬롯은 현재 사진 한 장, 선택 `기타` 슬롯은 최대 10장의 개별 사진을 탭 메모리에 유지하며 실제 서버 전송·영속 보존은 아직 없다.
- `capture="environment"` 입력은 지원 모바일에 후면 카메라를 요청하지만 브라우저·기기 정책에 따라 파일 선택기로 열릴 수 있다. 인앱 브라우저 파일 선택기 검증과 물리 모바일 카메라 실기기 검증을 구분해 기록한다.
- 참고 객실 표지 사진 일부에는 운영 연락처 등 개인정보성 정보가 있어 원본 자산 재사용이 금지된다. 관리자 템플릿과 메이드 528호 대표 화면의 반응형·접근성·뒤로가기·콘솔은 위 범위에서 통과했지만 전체 편집·게시·서버 흐름을 검증한 것은 아니다.
- 객실 번호·타입과 타입별 기본 청소요금 16,000/20,000/20,000/30,000원은 8월 시트 정본이다. 엘리베이터는 같은 시트와 2026-08-18 건물 지도를 함께 사용해 A 33/B 29/C 59/미기재 0으로 보완했다. 초기 투숙 seed 11개는 최초 점유 fixture이고 현재 운영에서는 투숙/공실로 단순 관리한다. 762호 dataIssue는 현재 투숙 상태를 확인한 뒤 해제하며, 고객 개인정보는 반입하지 않는다. 예상시간·특수 시각·과거 운영 기록은 데모 fixture다.
- 최종 서비스 전에는 가능일 제출 버전, 마감 스냅샷, 배정 이벤트, 실제 수행 회차를 불변 사용자 ID와 한국시간 기준으로 서버에 분리 저장해야 한다.
## 2026-08-23 · 객실 카드 총 숙박 인원 배지

### 변경

- 객실 카드 상단 일정 강조 영역에 카드가 표시하는 예약의 총 숙박 인원을 `N명`으로 노출했다.
- 인원 배지는 예약이 있을 때만 표시하며, 예약 상세의 인원 수정 저장 뒤 같은 카드에서 즉시 갱신된다.
- `+N명`처럼 기본 인원과의 차이를 계산하지 않고 운영자가 준비해야 할 실제 총인원을 보여 준다.

### 검증

- `node scripts/check-workspace.mjs` 정적 계약 및 인라인 JavaScript 구문 검사를 통과했다.
- Chrome headless에서 관리자 객실 목록을 360·390·768·1440px로 확인하고 가로 넘침이 없음을 검사했다.
- 142호 예약 인원을 4명에서 5명으로 수정 저장한 뒤 카드 배지가 `5명`으로 갱신되는 상호작용을 확인했다.
- 대표 화면: `WIREFRAME/QA/screenshots/admin-room-card-guest-count-390.png`, `WIREFRAME/QA/screenshots/admin-room-card-guest-count-1440.png`.

### 한계

- 데모 와이어프레임의 브라우저 메모리 상태를 검증한 결과이며 실제 OTA/PMS·백엔드 동기화를 구현한 것은 아니다.
## 2026-08-23 · 기준인원 초과 배지와 인원 추가 필터

### 변경

- 객실 카드의 숙박 인원 배지는 카드가 표시하는 예약의 총인원이 객실 타입별 기준인원보다 많을 때만 노출한다.
- 초과 인원 수가 아니라 현장 준비 기준이 되는 실제 총인원을 `N명`으로 표시한다.
- 객실 상태 필터에 `인원 추가`를 넣고 카드 배지와 동일한 판정 함수를 사용한다.
- 여러 유효 예약이 있는 객실은 카드와 마찬가지로 현재 또는 가장 가까운 예약 한 건만 판정한다.

### 검증

- `node scripts/check-workspace.mjs` 정적 계약 및 인라인 JavaScript 구문 검사를 통과했다.
- Chrome headless에서 기준 4명인 142호가 총 4명일 때 배지가 없고, 5명으로 수정하면 `5명` 배지가 생기는 것을 확인했다.
- `인원 추가` 필터에서 142호만 남고 기준인원 예약 객실은 제외되는 것을 확인했다.
- 142호를 다시 4명으로 수정하면 배지가 사라지고 `인원 추가` 필터 결과도 즉시 빈 상태로 바뀌는 것을 확인했다.
- 관리자 객실 목록을 360·390·768·1440px에서 확인해 가로 넘침과 브라우저 콘솔·런타임 오류가 없었다.
- 대표 화면: `WIREFRAME/QA/screenshots/admin-room-extra-guests-filter-390.png`, `WIREFRAME/QA/screenshots/admin-room-extra-guests-filter-1440.png`.

### 한계

- 데모 와이어프레임의 브라우저 메모리 상태를 검증한 결과이며 실제 OTA/PMS·백엔드 동기화를 구현한 것은 아니다.

## 2026-08-23 · 모달 위치 복원·모바일 간편 예약·객실 유형 바로 필터

### 변경

- 객실 목록과 간편 예약에서 모달을 열기 전 페이지 위치를 고정해 닫은 뒤 같은 지점으로 돌아오도록 수정했다.
- 모달을 닫을 때 원래 버튼 포커스를 `preventScroll`로 복원해 포커스 이동이 페이지를 다시 끌어올리지 않게 했다.
- 720px 이하에서는 간편 예약표의 내부 세로 스크롤을 제거하고 문서 스크롤로 마지막 객실까지 내려가도록 했다. 표 자체는 날짜 영역 가로 스크롤만 유지한다.
- 객실 상단의 스탠다드·프리미어·파셜 오션뷰·패밀리 수량 카드를 누르면 해당 객실 유형 전체로 즉시 필터링되도록 했다.

### 검증

- 객실 목록 중간에서 예약 모달을 열고 닫은 뒤 문서 세로 위치 오차가 4px 이내인지 확인했다.
- 간편 예약표에서 기존 예약 모달을 열고 닫은 뒤 문서 위치와 표의 가로·세로 위치가 유지되는지 확인했다.
- 390px에서 예약표 위로 세로 스크롤했을 때 문서는 이동하고 예약표 내부 `scrollTop`은 0으로 유지되는지 확인했다.
- 390px에서 문서 끝까지 내려 마지막 객실 행이 하단 내비게이션 위에 완전히 보이는지 확인했다.
- 타입 카드 4개를 각각 눌러 22·51·13·35개 객실과 하단 유형 셀렉트 값, `aria-pressed` 선택 상태가 일치하는지 확인했다.
- 360·390·768·1440px에서 문서 가로 넘침과 브라우저 콘솔·런타임 오류가 없는지 확인했다.
- 대표 화면: `WIREFRAME/QA/screenshots/admin-room-type-filter-1440.png`, `WIREFRAME/QA/screenshots/admin-quick-booking-mobile-scroll-390.png`.

### 한계

- 정적 데모 와이어프레임의 Chromium 브라우저 동작을 검증한 결과이며 iOS Safari·Android 인앱 브라우저 실기기 제스처는 별도 확인이 필요하다.

## 2026-08-24 · 모바일 고정 날짜 머리글·전체 객실 필터

### 변경

- 모바일 간편 예약에서 첫 날짜 행을 상단 앱 바 아래에 고정했다. 표 본문은 문서 전체 세로 스크롤을 그대로 사용한다.
- 고정 날짜 머리글과 예약표 본문의 가로 스크롤을 양방향 동기화했다.
- 객실 유형 카드의 제일 왼쪽에 `전체 객실 121` 버튼을 추가했다. 누르면 검색·상태·유형 필터가 초기화되고 전체 객실이 표시된다.
- 모바일 객실 유형 카드는 전체 객실 버튼 1줄과 객실 유형 2열 구조로 정리했다.

### 검증

- 390px에서 예약표 중간까지 문서를 내린 뒤 날짜 머리글 상단이 앱 바 하단과 2px 이내로 맞고, 날짜·요일이 화면에 계속 보이는지 확인했다.
- 고정 머리글을 가로로 이동한 경우와 예약표 본문을 가로로 이동한 경우 양쪽 `scrollLeft`가 일치하는지 확인했다.
- 예약표 위 세로 제스처가 계속 문서를 이동시키며 본문 내부 `scrollTop`은 0인지 확인했다.
- 객실 검색과 상태 필터를 적용한 뒤 `전체 객실`을 눌러 121개 객실, 검색어 공란, 상태 전체, 유형 전체가 동시에 복원되는지 확인했다.
- 유형 카드 순서가 전체 객실·스탠다드·프리미어·파셜 오션뷰·패밀리이고 각 수량이 121·22·51·13·35인지 확인했다.
- 360·390·768·1440px에서 문서 가로 넘침과 브라우저 콘솔·런타임 오류가 없는지 확인했다.
- 대표 화면: `WIREFRAME/QA/screenshots/admin-quick-booking-sticky-header-390.png`, `WIREFRAME/QA/screenshots/admin-room-total-filter-1440.png`.

### 한계

- Chromium 반응형 환경에서 검증했다. iOS Safari와 Android 인앱 브라우저의 실제 손가락 관성 스크롤은 물리 기기에서 한 차례 확인하는 편이 안전하다.

## 2026-08-24 · 간편 예약 29일 연속 보기

- 기본 운영일 2026-08-15에서 범위가 2026-08-08~2026-09-05, 총 29일인지 확인했다.
- 첫 진입에서 2026-08-15 열이 객실 정보 열 바로 옆으로 자동 정렬되는지 확인했다.
- 이전·다음은 7일씩 이동하고 `오늘`은 기본 범위와 자동 정렬을 복원하는지 확인했다.
- 8/31~9/1 1박과 8/31~9/3 연박이 월 경계를 넘어 같은 화면에서 올바른 시작·중간·종료 칸으로 표시되는지 확인했다.
- 범위 첫날과 9월 1일은 `월/일` 및 월 경계선으로 표시되고, 지난 빈 날짜는 신규 예약 불가·기존 예약 조회 가능인지 확인했다.
- 모바일 고정 머리글과 본문의 가로 위치 동기화, 문서 전체 세로 스크롤, 마지막 객실 노출을 확인했다.
- 360·390·768·1440px 가로 넘침, 브라우저 콘솔·런타임 오류가 없음을 확인했다.

## 2026-08-24 · 관리자 검수·메이드 청소 템플릿 통일

- 관리자 검수에서 제출 당시 템플릿의 구역 순서와 사진 항목 순서가 그대로 표시되는지 확인했다.
- 각 구역의 `필수 완료/전체 필수`, 사진 완료 수, 항목명·설명·필수 여부가 메이드 촬영 템플릿과 동일한 데이터에서 계산되는지 확인했다.
- 업로드 완료 사진은 같은 항목에서 확대할 수 있고, 전송 실패·필수 누락·선택 미촬영은 숨기지 않고 각각의 상태로 표시되는지 확인했다.
- 퇴실 청소 v7의 `TV 켜짐·화면 출력 확인` 항목이 TV 구역의 필수 사진으로 표시되는지 확인했다.
- 제출 이후 최신 템플릿을 바꾸더라도 관리자 검수의 `data-template-id`, `data-template-version`, 항목 수가 제출 스냅샷에서 유지되는지 정적 계약으로 확인했다.
- 승인·반려 버튼, 폭탄방 결정, 재청소 및 급여 연결 기존 흐름에 회귀가 없는지 확인했다.
- 390·768·1440px에서 구역 카드 배치, 사진 확대, 콘솔·런타임 오류와 문서 가로 넘침을 확인했다.

## 2026-08-24 · 예약·청소·급여 멱등성·중복 방지 회귀 검사

- 같은 상태에서 `render()`를 12회 반복해 예약, 청소 초안, 청소 제출, 급여 적립, 지급 기록, 이벤트 지문이 바뀌지 않는지 확인했다.
- 동일 객실·체크인·체크아웃·숙박 인원의 신규 예약을 두 번 저장해 예약·청소 초안·이벤트가 한 번만 늘어나는지 확인했다.
- 방금 저장한 예약을 같은 값으로 수정해 예약 순번과 이벤트가 늘지 않고, 다른 일정의 정상 예약은 별도 건으로 저장되는지 확인했다.
- 같은 청소 `attemptId`를 두 번 제출해 제출 ID, 검수 건, 이벤트가 한 건으로 유지되는지 확인했다.
- 같은 제출의 급여 적립을 두 번 확정해 `earningRecords[submissionId]` 한 건과 같은 합계가 유지되는지 확인했다.
- 같은 `(주차, 메이드)` 지급 상태를 반복 적용해 지급 레코드 키 수, 금액 스냅샷, 수익 ID가 변하지 않는지 확인했다.
- 예약 ID, 활성 예약 일정, 청소 회차 제출, 제출별 급여 적립, 지급 기록 수익 ID, 멱등 이벤트 키의 중복을 전역 검사했다.
- 390·768·1440px에서 기존 예약·청소·급여 화면, 콘솔·런타임 오류와 문서 가로 넘침을 확인했다.

## 2026-08-24 · 객실 상세 청소 필요 ON/OFF

- 공실과 투숙 중 후보에서 각각 추가 청소·연박 청소 요청 생성
- 반복 ON 시 활성 요청·초안·배정 대상 한 건 유지
- ON 후 객실 카드 청소 필요 표시, 상태 필터 포함, 관리자 배정 대상 확인
- 미배정 상태 OFF 후 카드·필터·배정 대상 동시 해제
- 담당 또는 수행 회차 생성 뒤 단순 OFF 차단
- 현장 완료 시 수동 요청 완료와 청소 필요 상태 자동 해제
- 반복 렌더링 내구 원장 불변, 390·768·1440px 가로 넘침과 콘솔 오류 확인

## 2026-08-24 · 예약 시각 기반 자동 입실·퇴실

- 체크인 1분 전과 정시, 체크아웃 1분 전과 정시의 점유 전환 확인
- 얼리 체크인 예약의 저장 시각 기준 전환 확인
- 예약 시각 수정 직후 객실 상태 재계산 확인
- 수동 투숙 시작·지금 체크아웃 버튼과 액션 제거 확인
- 체크아웃 정시 공실·퇴실 청소 필요 전환 확인
- 반복 렌더 원장 불변, 390·768·1440px 가로 넘침과 콘솔 오류 확인

## 2026-08-24 · 체크아웃 후 퇴실점검 상태

- 체크아웃 1분 전에는 미대상, 정시에 퇴실점검 대상 자동 진입
- 객실 카드 배지, 상세 패널, 상태 필터와 오늘 요약 목록 일치
- 관리자 퇴실점검 완료 후 필터 해제와 청소 필요 상태 유지
- 점검 미완료 상태에서 퇴실 청소 현장 완료 시 자동 해제 및 `cleaning` 완료 방식 기록
- 수동·청소 완료 반복 실행에도 예약별 기록·이벤트 한 건 유지
- 연박·추가 청소는 체크아웃 예약 원천이 아니므로 퇴실점검을 만들지 않음
- 반복 렌더 원장 불변, 390·768·1440px 가로 넘침과 콘솔 오류 확인

## 2026-08-24 · 맨 위로 가기 버튼

- 문서 상단에서 버튼이 숨겨지고 600px 이상 스크롤한 뒤 노출되는지 확인했다.
- 버튼 클릭 뒤 문서가 상단으로 이동하고 본문 시작점으로 포커스가 이동하는지 확인했다.
- 390px 화면에서 하단 내비게이션과 겹치지 않고 안전영역 위에 배치되는지 확인했다.
- 모달이 열린 동안 버튼이 숨겨지고 닫은 뒤 현재 스크롤 위치에 맞게 다시 표시되는지 확인했다.
- 동작 감소 설정에서는 즉시 상단으로 이동하는지 확인했다.
- 360·390·768·1440px 가로 넘침, 콘솔·런타임 오류를 확인했다.

## 2026-08-24 · 메이드 작업·관리자 템플릿·관리자 검수 사진 슬롯 정합성

- 관리자 템플릿 목록에 타입별 고정 구성·적용 객실 수·정확한 고정 슬롯 수 표시 확인
- 패밀리 투룸 645호와 542호가 모두 고정 15개 슬롯이며 슬롯 서명이 완전히 같은지 확인
- 네 타입의 121실을 순회해 타입별 슬롯 서명이 각각 하나뿐인지 확인
- 슬롯 ID·순서·구역·항목명·필수 여부·설명·반복 인스턴스 계약 비교
- 메이드 작업 `task.uploads`와 작업 생성 당시 `templateSnapshot.photos` 계약 일치 확인
- 관리자 검수 슬롯과 제출 당시 메이드 스냅샷 계약 일치 확인
- 현재 v7에는 TV 슬롯이 있고 과거 v6에는 TV 슬롯이 소급되지 않는지 확인
- 버전 문자열이 아니라 TV 슬롯 존재 여부로 촬영·검수 안내가 결정되는지 확인
- `필수 촬영 구역`을 슬롯 개수로 잘못 부르거나 `여러 장 허용`으로 오해시키는 문구 제거 확인
- 관리자 고정 템플릿 상세와 검수 화면의 390·768·1440px 가로 넘침 및 콘솔·런타임 오류 확인

## 2026-08-25 · 관리자 홈 청소 핵심 업무 두 항목

### 변경

- 관리자 홈의 업무 아코디언을 `오늘 청소 배정`과 `청소 검수` 두 항목으로 단순화했다.
- 기존 `검수 대기` 항목의 건수·상세·검수 화면 이동 기능은 유지하고 제목만 `청소 검수`로 변경했다.
- 다음 주 가능일 제출 배너, 오늘 체크인·체크아웃, 담당 취소 요청/처리 결과, 배정 준비 청소 작업, 지난주 지급은 관리자 홈에서 제거했다.
- 전용 화면과 원본 데이터, 메이드 홈, 알림 센터는 변경하지 않았다.

### 검증

- 관리자 홈 `.accordion-list`의 직접 자식이 정확히 2개인지 확인했다.
- 두 제목과 건수가 표시되고, 각각 펼침·접힘 및 기존 버튼 동작이 유지되는지 확인했다.
- 제거 대상 문구가 관리자 홈 업무 목록에 렌더링되지 않는지 확인했다.
- 390px·1440px에서 문서 가로 넘침, 프레임워크 오류 화면, 콘솔·런타임 오류가 없는지 확인했다.

### 후속

- 알림 센터는 정적인 현황표가 아니라 상태 변경 이벤트 원장으로 별도 재설계한다. 관리자·메이드별 발송 조건을 사용자 확인 후 구현한다.

## 2026-08-25 · 메이드 입력 영역 상시 펼침·제출 자료 수신 정합성

- 메이드 528호 청소 상세의 `구역별 사진 촬영`, `폭탄방 신고`, `객실 특이사항`, `촛불`을 정적 섹션으로 바꾸고, 최초 진입부터 네 본문이 모두 보이며 접기 컨트롤이 0개인지 확인했다.
- 촛불 + 버튼을 누른 뒤 정적 섹션 헤더의 수량과 본문 수량이 함께 `1개`로 갱신되고 포커스가 유지되는지 확인했다.
- 이전 일반 이미지 fixture를 비슷한 새 슬롯에 자동 배정하지 않고, 같은 버전의 정확한 슬롯 ID가 일치할 때만 사진 상태를 이어받는지 정적 계약으로 확인했다.
- 639호 과거 제출은 파셜 오션뷰 `v6` 고정 12개 슬롯과 관리자 검수 12개 슬롯의 ID·순서·구역·항목명·필수 여부가 일치했다. 현재 `v7`의 TV 슬롯은 소급 추가하지 않았다.
- 관리자 639호 제출 요약에서 유형 사진 `12/12장`, 폭탄방 증빙 `2장`, 객실 특이사항 `1건 · 2장`, 촛불 `0개`가 같은 제출 회차 묶음으로 표시되는지 확인했다.
- 신규 528호 `v7` 제출은 프리미어 고정 11개 슬롯과 빈 폭탄방·특이사항, 촛불 0개까지 하나의 제출 묶음으로 저장되고 검증을 통과했다.
- 제출 연결 검증에 실패한 자료도 관리자 화면에서 숨기지 않고 읽기 전용으로 표시하며, 전체 승인·반려와 폭탄방 결정만 잠그는 정적 경로를 확인했다.
- 손상 경로에서 실시간 폭탄방 사진 배열 또는 이미지 본문을 비워도 제출 스냅샷의 증빙 2장과 확대 보기가 유지되고, 관리자 결정은 잠기는지 확인했다.
- 특이사항 ID와 제출 스냅샷을 일부러 다르게 만들면 정상 제출로 승인되지 않으며, 실시간 특이사항 원본이 없어도 제출 스냅샷 사진 확대는 가능한지 확인했다.
- 스탠다드 10개, 프리미어 11개, 파셜 오션뷰 13개, 패밀리 15개의 현재 고정 슬롯과 각 타입 내 모든 객실의 동일 서명을 확인했다. 과거 `v6`은 각각 9·10·12·14개로 유지했다.
- 360·390·768·1440px에서 문서 가로 넘침 0px, 빈 본문·예상 밖 모달 0개, 콘솔 warning/error 0건을 확인했다.
- 이번 변경의 인앱 브라우저 검증은 로컬 주소의 관리자 보안 확인을 완료하지 못해 접근이 차단됐다. 보안 장벽을 우회하지 않고, 설치된 Google Chrome과 Playwright로 동일 반응형·상호작용·콘솔 검증을 수행했다.
- 대표 PNG: `QA/screenshots/maid-cleaning-sections-open-390.png`, `QA/screenshots/maid-evidence-sections-open-390.png`, `QA/screenshots/admin-inspection-template-parity-1440.png`, `QA/screenshots/admin-bomb-room-evidence-1440.png`.

## 2026-08-25 · 이벤트 기반 알림 센터

### 변경

- 관리자·메이드의 정적인 `알림 현황`을 역할별 시간순 이벤트 센터로 교체했다.
- 전체 / 안 읽음 / 처리 필요 필터, 개별·전체 읽음 처리, 상단 미확인 배지, 처리 완료 보존, 관련 화면 바로가기를 추가했다.
- 같은 객실·범주의 10분 이내 업데이트는 한 묶음으로 표시한다.
- 청소 시작·사진 업로드·정상 가능일 제출·관리자 직접 저장·정상 동기화는 푸시하지 않고 활동 기록에만 남긴다.
- 검수 요청·보완, 배정·취소, 지연, 가능일 마감, 컴플레인·이의, 충돌·오류, 주급 예외는 승인된 역할별 정책으로 분류한다.

### 검증

- 관리자와 메이드가 서로의 알림을 보지 않는지 확인한다.
- 117호 배정·순서 변경 두 건이 한 묶음으로 표시되는지 확인한다.
- 알림 클릭 후 읽지 않은 배지가 감소하고 검수·내 업무 등 관련 화면으로 이동하는지 확인한다.
- 푸시를 꺼도 앱 내 알림 목록과 읽음 상태가 유지되는지 확인한다.
- 메이드의 청소 시작은 자기 알림을 만들지 않고, 전체 제출은 관리자 알림을 만드는지 확인한다.
- 390px·1440px에서 가로 넘침, 콘솔·런타임 오류가 없는지 확인한다.

### 운영 구현 주의

정적 데모는 브라우저가 열린 동안의 알림 동작까지만 표현한다. 실제 백그라운드·모바일 푸시는 서비스 워커·푸시 토큰·서버 발송 계층이 필요하다.

### 알림 화면 교체 회귀 보강

- 메이드 알림 화면을 교체하면서 인접한 `renderMaidPayFromLedger`가 함께 제거되지 않는지 영구 계약 검사에 추가했다.
- 메이드 역할의 주급 화면을 직접 렌더링하여 주급 원장·주차별 작업 상세가 정상 표시되는지 확인한다.
- 동적 정책 검증에만 사용한 쿼리 기반 QA 브리지는 최종 배포 파일에서 제거했다.

## 2026-08-25 · 관리자 검수 대상 목록 용어

- 관리자 홈의 `검수 대상 목록 열기`가 청소 관리의 `검수 대상 목록` 탭으로 이동하는지 확인한다.
- 검수 대상 카드의 개별 제출 상태가 `검수 요청됨`으로 표시되는지 확인한다.
- 관리자 청소 검수 탭과 진입 버튼에 `검수 대기`가 목록 이름으로 남아 있지 않은지 확인한다.
- 메이드 행동인 `검수 요청`과 주급의 `검수 대기 금액`은 의미가 달라 유지되는지 확인한다.
- 390px·1440px에서 가로 넘침과 콘솔·런타임 오류가 없는지 확인한다.

## 2026-08-29 · 간편 예약 목업 기준일 8월 15일

### 변경

- 간편 예약 기본 오늘을 브라우저 실제 날짜가 아니라 목업 기준일 `2026-08-15`로 고정했다.
- 기본 범위는 `2026-08-08 ~ 2026-09-05`, 총 29일이다.
- 좌우 7일 이동은 사용자 지정 범위로 전환하고, `기준일`을 누르면 8월 15일 기준 범위로 복귀한다.
- 기본 URL과 기록 복원에서도 별도 앵커가 없으면 8월 15일을 사용한다.
- 오늘 강조와 과거 날짜 잠금 역시 목업의 8월 15일을 기준으로 계산한다.

### 검증

- 1440px·390px에서 첫 열 8월 8일, 오늘 열 8월 15일, 마지막 열 9월 5일과 총 29개 날짜 열을 확인한다.
- 7일 이동 뒤 `기준일`을 누르면 동일 범위와 8월 15일 오늘 강조가 복원되는지 확인한다.
- 기존 `bookingAnchor`와 `bookingMonth` 링크의 사용자 지정 범위 호환을 확인한다.
- 문서 가로 넘침과 브라우저 콘솔·런타임 오류가 없는지 확인한다.
## 2026-08-26 · 모든 메이드 비활성 처리와 하단 계정 관리

- 주간 근무표의 9개 메이드 상세에 `계정 관리` 영역과 비활성 버튼이 각각 하나씩 있는지 확인한다.
- 계정 관리 영역이 `담당·실제 수행 이력`보다 뒤에 렌더링되고 상단 계정 상태 카드에는 비활성 버튼이 없는지 확인한다.
- 업무가 없는 메이드의 비활성 시작·세 게이트 확인·완료를 수행하고 다른 8개 계정이 활성 상태를 유지하는지 확인한다.
- 김민지1의 기존 업무 영향·종결 게이트와 신규 배정 차단이 유지되는지 확인한다.
- 390px·1440px에서 가로 넘침, 콘솔·런타임 오류가 없는지 확인한다.

## 2026-08-26 · 객실 요약·컴플레인 상세 중복 문구 제거

- 오늘 객실 요약 카드 4개가 상태명과 개수만 표시하는지 확인한다.
- `현재 점유 · 회색`, `퇴실·연박 청소 · 주황`, `공실·준비 완료 · 초록`, `촛불·차단 특이사항 등 · 빨강`, `네 가지 주 상태로만 계산 · 데모`가 렌더링되지 않는지 확인한다.
- 컴플레인 상세 제목이 `메이드명 유형`으로 표시되고 `주급 자동 차감 없음 · 삭제 이력 보존` 부제가 사라지는지 확인한다.
- 실제 판단 정보인 `주급 영향 / 자동 차감 없음`과 감사 이력은 상세 본문에 유지되는지 확인한다.
- 390px·1440px에서 빈 헤더 간격, 문서 가로 넘침, 콘솔·런타임 오류가 없는지 확인한다.

## 2026-08-28 · 관리자 홈 객실 요약 우선·청소비 보조 바로가기

- 날짜 선택 다음 첫 정보 블록이 `오늘 객실 요약`인지 확인한다.
- `오늘 청소 배정`, `청소 검수`, `청소비 예상 지출` 순서인지 확인한다.
- 청소비 바로가기에는 오늘 예상 건수·오늘 예상 금액·`주급 정산`만 시각적으로 표시되는지 확인한다.
- 이번 주 예상액·확정액·검수 요청 최대액·송금 관련 설명이 홈에 노출되지 않는지 확인한다.
- 청소비 행 전체를 눌렀을 때 주급 정산 탭으로 이동하는지 확인한다.
- 390px·768px·1440px에서 가로 넘침과 콘솔·런타임 오류가 없는지 확인한다.

## 2026-08-29 · 객실 목록 중복 상태 설명 제거

- 요약 제목이 `총 121개 객실`로만 표시되는지 확인한다.
- 카드형 목록의 모든 상태 패널이 주 상태 한 줄만 표시하는지 확인한다.
- `현재 투숙 중 · 체크아웃 11:00` 같은 이유 문장과 청소 보조 상태 칩이 카드에서 보이지 않는지 확인한다.
- 우측 상단 예약·특이사항 배지와 하단 빠른 작업이 유지되는지 확인한다.
- 390px·768px·1440px에서 가로 넘침, 콘솔 오류, 런타임 오류가 없는지 확인한다.

## 2026-08-29 · 전체 메이드 근무표와 랜덤 배정

- 메이드 주간 근무표에 9명 전원이 나타나고 제출 현황이 `9/9 제출`인지 확인한다.
- 8월 17일 월요일 셀이 9명 모두 `✓ 가능`인지 확인한다.
- 최근 세 주의 주간 근무 기록에 각 주차마다 9명 전원이 포함되는지 확인한다.
- 시나리오 2의 내일 배정에서 `근무 가능 9명`이 표시되는지 확인한다.
- 동선 고려 랜덤 배정 실행 뒤 메이드별 순서 보드가 9명 전원에 대해 생성되는지 확인한다.
- 390px·1440px에서 담당 선택·랜덤 실행·되돌리기와 가로 넘침, 콘솔·런타임 오류를 확인한다.

## 2026-08-29 · 간편 예약 29일 경계 회귀

- 기본 날짜 열이 `2026-08-08~2026-09-05`로 이어지는지 확인한다.
- 월 경계를 넘는 `8/31~9/3 연박` 예약을 한 건으로 선택·표시할 수 있는지 확인한다.

## 2026-08-29 · 배정 주차 일치와 내일 36실 랜덤 배정 목업

- 오늘 8월 15일과 내일 8월 16일 배정에서 근무표가 `월 10`부터 `일 16`까지 표시되는지 확인한다.
- 8월 17일 배정에서는 `월 17`부터 `일 23`까지 표시되는지 확인한다.
- 내일 배정의 청소대상이 36실이고, 8월 16일에 9명 모두 근무 가능 후보인지 확인한다.
- 얼리·레이트·연박·직접 추가·통보 완료·이미 시작·정보 확인·운영 중지·촛불 회수 필요 사례가 표에 함께 표시되는지 확인한다.
- 랜덤 배정 전후로 통보 완료·진행 중·차단 객실의 담당과 잠금이 바뀌지 않는지 확인한다.
- 되돌리기 뒤 모든 담당 선택값과 예약·청소·검수·급여 원장이 실행 전과 같은지 확인한다.
- 390px·768px·1440px에서 가로 넘침과 콘솔·런타임 오류가 없는지 확인한다.

## 2026-08-30 · 메이드 기타 사진 10장·간편 예약 320px 오늘 버튼

### 변경

- 메이드 청소 사진 템플릿의 `선택 증빙` 구역명을 `기타`로 통일했다.
- 필수·일반 사진 슬롯은 기존처럼 1장만 유지하고, `기타` 슬롯만 한 항목 안에 최대 10장을 추가·개별 삭제할 수 있게 했다.
- 메이드 작업 생성 스냅샷, 제출 스냅샷, 관리자 검수 슬롯이 `maxPhotos: 10`과 사진 배열의 ID·순서·상태·이미지를 함께 보존한다.
- 간편 예약의 `기준일` 버튼을 `오늘`로 바꾸고, 420px 이하에서는 이전·기간·다음 행 아래의 독립 44px 행으로 배치했다.

### 검증

- 528호 `기타` 갤러리에 PNG 11장을 한 번에 선택했을 때 10장만 등록되고 초과 1장은 제외되는지 확인했다.
- 10장 상태에서 촬영·갤러리 버튼이 잠기고, 한 장 삭제하면 9/10으로 바뀌며 다시 한 장을 추가할 수 있는지 확인했다.
- 제출 뒤 `submissionEvidenceParity`에서 슬롯 구조 일치, `otherPhotoCount: 10`, `otherMaxPhotos: 10`을 확인했다.
- 관리자 528호 검수에서 같은 `기타` 슬롯, 같은 10장 순서, 개별 사진 확대와 `10/10장 제출` 표시를 확인했다.
- 320·360·390·420px에서는 `오늘`이 독립 아래 행, 421·768·1440px에서는 기존 한 줄 도구막대에 놓이는지 확인했다.
- 320·360·390·420·421·768·1440px에서 문서·본문 가로 넘침 0px와 콘솔·런타임 오류 0건을 확인했다.
- 키보드 Enter로 다음 7일 이동 후 `오늘` 복귀가 동작하고, 재렌더 뒤 `오늘` 버튼으로 포커스가 돌아오는지 확인했다.
- 정적 계약 검사와 인라인 스크립트 문법 검사를 통과했다.

### 대표 PNG

- `QA/screenshots/maid-other-up-to-10-320.png`
- `QA/screenshots/admin-inspection-other-up-to-10-390.png`
- `QA/screenshots/quick-reservation-today-row-320.png`

### 한계

- 현재 사진은 브라우저 탭 메모리의 미리보기 데모다. 실제 운영에서는 서버가 파일 개수·크기·형식·권한·보존 기간을 다시 검증하고 제출 스냅샷과 원본 저장소를 연결해야 한다.


## 2026-08-30 · 청소 인증 슬롯 단순화

### 변경

- 네 객실 타입의 현재 퇴실 청소 템플릿에서 첫 `객실번호·현관` 슬롯을 제거했다.
- `기타`를 제외한 모든 인증 항목을 사진 한 장 이상 필수로 정규화했다. `기타`는 기존 최대 10장을 유지한다.
- 메이드 촬영 카드, 관리자 제출 검수 카드, 관리자 템플릿 상세에서 회색 설명과 `· 필수`·`· 선택` 표기를 제거했다.

### 확인

- 스탠다드 9개(인증 8·기타 1), 프리미어 10개(9·1), 파셜 오션뷰 12개(11·1), 패밀리 투룸 14개(13·1)로 현재 고정 슬롯 수를 확인했다.
- 528호 메이드 작업 스냅샷은 10개 슬롯 중 9개가 인증, 마지막 `기타` 한 개만 선택이며 `maxPhotos: 10`으로 유지되는지 확인했다.
- 인증 사진이 비어 있을 때 `남은 인증 사진 9장` 버튼이 잠기고, 인증 9장을 완료한 뒤 `기타`를 0장으로 둔 상태에서도 제출이 생성되는지 확인했다.
- 제출 뒤 슬롯 ID·순서가 모두 일치하고 `otherPhotoCount: 0`, `otherMaxPhotos: 10`으로 기록되는지 확인했다.
- 639호 관리자 검수의 기존 v6 제출도 현관·객실번호 슬롯 없이 제출 스냅샷과 검수 슬롯 구조가 일치하는지 확인했다.
- 320·360·390·768px 메이드 화면, 390px 관리자 검수, 1440px 관리자 템플릿 상세에서 문서 가로 넘침 0px, 콘솔 warning/error 0건을 확인했다.
- 메이드·관리자 사진 카드에는 항목명과 현재 상태만 보이며, 촬영 설명 문장과 `· 필수`·`· 선택` 접미사가 나타나지 않는지 확인했다.

### 대표 PNG

- `QA/screenshots/maid-cleaning-slots-simplified-320.png`
- `QA/screenshots/admin-inspection-slots-simplified-390.png`
- `QA/screenshots/admin-template-slots-simplified-1440.png`


## 2026-08-30 · 예약 목록 리스트 뷰와 객실현황 도구 정리

- 예약 상세의 주간 예약 목록을 카드 묶음 대신 `예약 일정 / 숙박·인원 / 청소 상태` 열을 가진 리스트로 렌더링한다. 모바일에서는 열 머리글을 숨기고 일정·메타·상태를 두 줄로 재배치한다.
- 기존 예약을 편집할 때 `다음 예약 등록`은 주간 목록 내부에서 제거하고 모달 하단의 `예약 취소` 바로 오른쪽에 `닫기`와 같은 outline 버튼으로 배치한다.
- 객실현황에서는 상단 타입 탭과 중복되던 `객실 유형 전체` 셀렉트를 제거하고 그 자리에 객실번호 검색을 배치한다. 상태 그룹명은 `상태 조건`으로 단순화한다.
- 320·390·768·1440px에서 모달 하단 버튼, 예약 리스트, 객실 검색·상태·내보내기 행의 가로 넘침과 포커스 이동을 확인한다.

## 2026-08-30 · 객실 목록 리스트형 단일화와 청소 배지 넘침 방지

### 변경

- 객실현황의 카드/리스트 전환을 제거하고, 여러 객실을 비교하기 쉬운 리스트형만 사용한다.
- 데스크톱 첫 행은 `객실 / 객실 유형 · 위치 / 체크인 · 체크아웃 / 상태 / PIN 관리`로 유지한다.
- 객실 행 아래의 `예약 / 운영 상태 / 청소 / 전체 상세` 행동은 데스크톱 상단 5열 경계에 맞춘 4개 작업 셀, 모바일 2×2로 유지한다.
- 청소 배정 표의 등록 근거와 얼리·레이트·연박 일정 배지는 셀의 최대 너비를 넘지 않으며, 길면 셀 안에서 여러 줄로 감싼다.
- 일정 본문과 배지 컨테이너에도 `min-width:0`, `max-width:100%`, 줄바꿈·클리핑 규칙을 적용해 인접 열을 침범하지 않게 한다.

### 검증

- 320·390·768·1440px에서 객실현황에 리스트 행만 렌더링되고 카드 보기·리스트 보기 전환 버튼이 존재하지 않는지 확인한다.
- 객실 121실, 검색·상태 필터, PIN 보기·숨기기, 예약·운영·청소·전체 상세 행동이 유지되는지 확인한다.
- 1440px에서 객실 하단 작업 셀의 좌우 경계가 상단 `객실+유형·위치 / 일정 / 상태 / PIN` 경계와 일치하는지 확인한다.
- 320·390px에서는 압축 리스트와 2×2 행동이 표시되고 문서·본문 가로 넘침이 0px인지 확인한다.
- 청소 배정의 `자동 · 예약 체크아웃 · 조기 입실` 등록 근거와 `얼리 체크인 15:00 · 1시간 빠름` 일정 배지의 우측 경계가 각 셀의 우측 경계를 넘지 않는지 확인한다.
- 320·390·768·1440px에서 콘솔 warning/error와 프레임워크 오류 화면이 없는지 확인한다.


## Issue #119 · 역할 로그인·청소 배정·장기 투숙

- [ ] 로그아웃 상태에서는 로그인 화면만 표시된다.
- [ ] `admin / admin1234`는 관리자 화면, `maid1~maid9 / maid1234`는 해당 메이드 화면으로 진입한다.
- [ ] 로그인 후 역할·메이드 계정 직접 전환 UI가 없고, 로그아웃 후 다른 아이디로만 진입한다.
- [ ] 메이드 내비게이션에 알림 탭이 없고 상단 종 모양 알림함은 정상 동작한다.
- [ ] 오늘/내일 청소 배정의 메이드 근무표는 처음에 접혀 있다.
- [ ] 미배정 객실을 누르면 객실별 담당 수정의 같은 객실 행으로 이동·강조된다.
- [ ] 청소 배정 표의 객실 타입을 누르면 해당 객실 상세가 열린다.
- [ ] 정보 확인 필요·운영 중지·종료일 미정 장기 투숙의 일반 퇴실 청소는 배정 목록에 나타나지 않는다.
- [ ] 촛불 미회수 객실은 청소 의무가 있으면 목록에 남되 배정은 차단된다.
- [ ] 근무 가능일은 제출 기간에만 처음부터 펼쳐지고 그 밖의 기간에는 접혀 있다.
- [ ] 장기 투숙 종료일을 입력하면 해당 날짜가 객실 목록·상세·예약 목록에 보인다.
- [ ] 장기 투숙 종료일을 비우면 `종료일 미정`으로 보인다.
- [ ] 종료일이 있는 장기 투숙은 종료일 퇴실 청소가 생성되고, 종료일 미정 장기 투숙은 미리 생성되지 않는다.

## Issue #123 · 로그인 간소화와 투숙 중 예약 연장

- [ ] 로그인 화면에서 상단 역할 안내 블록과 하단 역할 전환 안내 카드가 보이지 않는다.
- [ ] 브랜드, 로그인 아이디·비밀번호, 데모 계정 안내, 로그인 버튼과 오류 메시지는 그대로 동작한다.
- [ ] 이전 날짜에 체크인한 현재 투숙 고객의 활성 예약은 지난 주차에서도 열리고 수정된다.
- [ ] 예정 체크아웃이 지났지만 객실이 계속 `투숙 중`이면 체크아웃을 미래로 연장할 수 있다.
- [ ] 예약 정보가 없던 투숙 중 객실은 과거 실제 체크인과 미래 체크아웃 또는 종료일 미정 장기 투숙으로 저장할 수 있다.
- [ ] 종료·취소된 과거 예약과 임의의 과거 신규 예약은 계속 읽기 전용 또는 저장 차단된다.
- [ ] 연장 일정이 다음 예약 또는 공개된 퇴실 청소와 충돌하면 기존 충돌 보호가 유지된다.

## 2026-08-31 · 운영 API 로그인·PWA 연결

### 확인한 범위

- 운영 project ref `aodikrxcczbogjpsjwjt`의 `/health`, OpenAPI 0.2.0 필수 path, localhost CORS preflight를 실제 요청으로 확인했다.
- 첫 번째 Supabase project와 API·Auth URL·공개키가 같은 project ref인지 확인했다. 두 번째 project는 문서의 Edge Function API가 없어 연결 대상에서 제외했다.
- 운영 공개키로 Supabase `/auth/v1/settings`를 실제 호출해 200과 `sb-project-ref=aodikrxcczbogjpsjwjt`를 확인했다. publishable 형식의 임의 키는 같은 검사에서 거부됨을 확인했다.
- 런타임 설정은 HTTPS, 정확한 Supabase host/path, 같은 project ref, opaque publishable key 또는 `role=anon` legacy JWT만 허용한다. `service_role` JWT와 잘못된 HTTP URL은 `mode=error`로 닫힌다.
- 운영 로그인 화면은 360·390·768·1440px에서 문서 가로 넘침 0px, 입력·로그인 버튼 높이 44px, 로그인 유지 라벨 터치 영역 68px 이상을 확인했다.
- 로컬 전용 origin의 운영 로그인 화면에서 제목, 아이디·비밀번호 접근성 이름, 기본 체크된 개인 기기 로그인 유지 안내, console error 0건을 확인했다. 실제 운영 계정이 제공되지 않아 로그인 성공과 역할별 API 변경은 실행하지 않았다.
- 공유-origin 대응 세션 모드를 390px에서 확인했다. 장기 로그인 체크는 비활성·해제되고 `현재 앱을 닫을 때까지 로그인`으로 표시됐으며, 문서 가로 넘침 0px, 입력·버튼 44px, console error 0건이었다. 첫 서비스 워커 설치가 앱을 다시 부팅하지 않는 것도 요청 기록으로 확인했다.
- 데모 관리자 로그인 뒤 `더보기 > 로그인 상태`를 눌러 `계정·로그인 상태` 모달과 `로그인됨`을 확인했다. 로그아웃 화면으로 바뀌지 않았고 새 console error가 없었다.
- 데모 로그인 첫 렌더에서 알림 fixture 정규화가 원장 불변식 오류를 만들던 경로를 초기화 단계로 옮긴 뒤 재현되지 않음을 확인했다.
- manifest·192/512/maskable 아이콘의 실제 PNG 규격, 서비스 워커 install/activate/fetch/push/click/subscriptionchange, 네트워크 우선 navigation과 성공 응답의 shell cache 갱신, 민감 URL·API·Auth·사진 cache bypass를 자동 검사했다.
- 운영 로그인 대표 화면을 `QA/screenshots/live-api-login-1440.png`와 `QA/screenshots/live-api-login-390.png`에 실제 PNG로 기록했다.
- 전용 Vercel origin `https://room-management-system-prod.vercel.app`에 운영 산출물을 배포했다. 배포된 `runtime-config.json`의 운영 API·Supabase project ref·`local` 세션 정책을 확인하고, 해당 origin의 CORS preflight 204, health, OpenAPI 0.2.0 필수 path를 실제 요청으로 확인했다.
- 운영 Edge Function의 `CORS_ORIGINS`는 `http://127.0.0.1:4173`, `http://localhost:4173`, 전용 Vercel origin만 허용한다. 세 origin 모두 같은 CORS·health·OpenAPI 검사를 통과했다.
- 캐슬디아트 Chrome 프로필에서 Vercel 운영 로그인 화면을 열어 제목, 아이디·비밀번호 접근성 이름, 기본 체크된 로그인 유지와 console warning/error 0건을 확인했다.

### 배포·알림 한계

- GitHub repository variable `RMS_API_BASE_URL`, `SUPABASE_URL`과 secret `SUPABASE_PUBLISHABLE_KEY`를 등록했다. Pages 산출물의 공개 runtime config에만 주입하며 키는 추적 파일에 저장하지 않는다.
- 공유 Pages origin `https://makee-ham.github.io`의 운영 Edge Function preflight는 현재 `403 ORIGIN_NOT_ALLOWED`이며 계속 허용하지 않는다.
- `makee-ham.github.io`의 browser storage와 service worker 권한은 다른 project Pages와 같은 origin을 공유하므로 workflow가 운영 로그인 배포를 거부한다. 운영 확인은 전용 Vercel origin에서 진행한다. Pages를 추가로 사용하려면 앱 전용 custom domain을 연결하고 `RMS_APP_ORIGIN`을 등록해야 한다.
- Vercel 배포는 현재 로컬 정적 산출물을 수동 배포한 상태다. Git push 자동 배포는 Vercel project와 GitHub repository를 별도로 연결해야 한다.
- 현재 백엔드에는 Web Push 구독·알림 이벤트·발송 endpoint가 없다. PWA 설치와 브라우저 권한 요청까지만 동작하며 앱이 닫힌 동안의 실제 푸시는 백엔드 추가 전에는 통과로 기록하지 않는다.
- 현재 알림 payload에는 record 식별자를 허용하지 않고, 클릭 시 실제로 존재하는 `더보기` 화면만 연다. 상세 알림 endpoint와 권한 검사가 생기기 전에는 record deep link를 통과로 기록하지 않는다.
- 실제 iPhone·Android 설치, 홈 화면 실행, OS 알림 전달, 장시간 백그라운드 세션은 실기기와 운영 계정으로 후속 확인이 필요하다.

## 2026-08-31 · 운영 역할별 메인 화면 정합

### 변경·확인

- 운영 관리자의 기본 진입을 기존 `오늘 할 일`로 맞추고 `오늘·객실·간편 예약·청소·메이드·더보기` 전체 내비게이션을 복원했다.
- 실제 관리자 세션에서 운영 객실 121실을 기존 객실 리스트에 렌더링하고, 오늘 요약 카드의 실제 상태 합계가 전체 객실 수와 일치하는지 확인했다.
- 관리자 `오늘·객실·간편 예약·청소·메이드·더보기`를 모두 이동해 제목, 활성 내비게이션, 가로 넘침 0px, console warning/error 0건을 확인했다. 백엔드에 없는 작업 버튼은 비활성 또는 `API 연결 대기`로 표시했다.
- 메이드 운영 화면은 기존 `내 업무·근무 일정·주급·더보기`, 업무 알림 영역, 어두운 현재 업무 영역, 하단 내비게이션을 유지한다. 운영 메이드 계정이 없어 서버 요청을 발생시키지 않는 로컬 임시 역할 미리보기로 렌더링만 확인했고, 미리보기 분기는 확인 뒤 소스에서 제거했다.
- 360·390·768·1440px에서 역할별 메인과 객실 목록의 문서 가로 넘침 0px를 확인했다. 390px에서는 하단 내비게이션, 1440px에서는 좌측 내비게이션이 기존 구조와 일치했다.
- 실제 운영 계정의 비밀번호·역할·객실 상태를 변경하지 않았고 로그아웃도 실행하지 않았다.

### 대표 PNG

- `QA/screenshots/live-admin-main-1440.png`
- `QA/screenshots/live-admin-main-390.png`
- `QA/screenshots/live-maid-main-1440.png`
- `QA/screenshots/live-maid-main-390.png`

### 한계

- 예약·청소 배정·검수·사진·주급·객실 PIN·Web Push endpoint는 아직 백엔드에 없으므로 해당 화면의 실제 업무 처리와 모바일 푸시는 통과로 기록하지 않는다.
- 메이드 실제 로그인과 장시간 세션·실기기 PWA 알림은 운영 메이드 계정과 백엔드 endpoint가 준비된 뒤 별도로 확인해야 한다.

## 2026-08-31 · 운영 객실·메이드 화면 정본 재정합

### 변경·확인

- 운영 객실 타입 탭을 `전체 객실 → 스탠다드 → 프리미어 → 파셜 오션뷰 프리미어 → 파셜 오션뷰 패밀리 투룸`으로 고정했다. 실제 API 집계는 `121 → 22 → 51 → 13 → 35`로 일치했다.
- 객실 목록도 기존 `ROOM_CATALOG` 순서를 사용해 첫 타입이 스탠다드, 첫 객실이 `350·352·516·552` 순서인지 확인했다. 파셜 오션뷰 프리미어 필터는 13실과 첫 객실 `536·639·640·641·701`을 표시했다.
- 객실 행은 기존 5열 목록과 하단 4개 작업 구성을 유지하고, 정본에서 숨긴 차단 사유·보조 상태 배지를 운영 목록에서도 제거했다. 예약·PIN·청소 endpoint가 없는 값과 작업은 `API 연결 대기` 또는 비활성으로 유지했다.
- 관리자 `메이드`를 계정 관리 표에서 기존 `메이드 운영` 화면으로 되돌렸다. `주간 근무표·근무 기록·주급 정산·컴플레인·벌점` 네 탭, 근무 가능일 표, 메이드 카드를 유지하고 실제 계정 API의 메이드 1명만 표시했다.
- 근무 가능일·배정·기록·주급·컴플레인 endpoint가 없는 값은 데모 fixture로 채우지 않고 기존 구성 안에서 `API 연결 대기`로 표시했다.
- 360·390·768·1440px 객실·메이드 화면에서 가로 넘침 0px, 타입 필터와 네 탭 이동, console warning/error 0건을 확인했다. 실제 계정·객실 변경과 로그아웃은 실행하지 않았다.

### 대표 PNG

- `QA/screenshots/live-admin-rooms-1440.png`
- `QA/screenshots/live-admin-rooms-390.png`
- `QA/screenshots/live-admin-maids-1440.png`
- `QA/screenshots/live-admin-maids-390.png`

### 한계

- 관리자 세션에서 메이드 계정이 운영 카드에 표시되는 것만 확인했다. 해당 메이드 계정으로 로그인하거나 근무 데이터를 생성·변경하지 않았다.

## 2026-09-01 · 객실·간편 예약·청소 사용성 보완

### 변경

- 객실 목록의 하단 작업 셀 경계를 상단 5열 경계에 맞췄다. 첫 예약 작업은 `객실 + 유형·위치` 두 열을 합친 폭을 사용하고 나머지 세 작업은 일정·상태·PIN 열에 각각 맞춘다.
- 간편 예약표에 전체화면 진입·종료 버튼과 `Escape` 종료, 전체화면 안쪽 가로·세로 스크롤, 키보드 포커스 순환을 추가했다.
- 청소 배정에 `이 페이지` 목차를 추가하고 여섯 구역으로 이동·포커스하도록 했다. 메이드별 배정 요약은 읽기 전용으로 바꾸고 순서 위·아래 이동과 보드 내 담당 변경 컨트롤을 제거했다.
- 현재 제출 전 메이드 작업의 사진 계약을 구역별 최대 10장 정책으로 정규화했다. 같은 구역의 다른 빈 필수 항목에 필요한 최소 한 장을 예약한 뒤 항목별 추가 가능 수를 계산한다. 객실 특이사항·폭탄방 증빙도 각각 최대 10장이다.
- 지급 방식·자동 차감·사진 규칙의 상시 설명 박스를 제거하고 관리자·메이드 제목 옆 원형 `ⓘ` 도움말로 옮겼다.

### 실제 확인

- `node scripts/check-workspace.mjs`를 실행해 인라인 스크립트 파싱, 객실·예약·청소·사진·PWA 정적 계약, 휴대용 경로 검사와 manifest/SHA-256 검사를 모두 통과했다.
- 1440×1000 객실 목록에서 상단과 하단의 세로 경계가 일치하는지 확인했다. 390×844에서는 2×2 작업 배치가 유지되고 화면 밖으로 잘린 주 컨트롤이 없는지 확인했다.
- 간편 예약 전체화면을 1440×1000과 390×844에서 실제로 열고 닫았다. 360×800에서도 `dialog` 접근성 역할이 유지되고 닫기 버튼에서 `Escape`를 눌렀을 때 원래 표로 복귀하는지 확인했다.
- 청소 목차의 `배정 요약·저장`을 눌러 768×900과 1440×1000에서 해당 요약 카드로 스크롤·포커스되는지 확인했다. 고정 목차가 상단 앱 바를 가리지 않도록 데스크톱 50px 데모 바까지 보정했다.
- 관리자 배정 요약에는 객실 순번·일정·요금만 표시되고 순서 이동 버튼과 보드 내 담당 셀렉트가 0개인지 접근성 스냅샷과 정적 계약으로 확인했다.
- 메이드 332호 청소 상세 390×844에서 각 구역에 `0/10장 · 구역별 최대 10장`, 각 항목에 촬영·갤러리·개별 삭제 구조가 표시되는지 확인했다. 기존 제출 전 작업 스냅샷도 같은 정책으로 정규화되는지 확인했다.
- 관리자 `주별 지급 이력`과 메이드 `지금까지 주급 내역`에서 큰 송금 안내 박스가 사라지고 `ⓘ`를 눌렀을 때 직접 송금하지 않음·지급 여부 기록·벌점 자동 차감 없음 설명이 툴팁으로 열리는지 확인했다.
- 변경 화면의 360·390·768·1440px 접근성 트리와 대표 PNG에서 프레임워크 오류 화면, 겹침, 잘린 주 컨트롤이 나타나지 않는지 확인했다.

### 대표 PNG

- `QA/screenshots/admin-room-list-aligned-1440.png`
- `QA/screenshots/admin-room-list-aligned-390.png`
- `QA/screenshots/admin-quick-booking-fullscreen-1440.png`
- `QA/screenshots/admin-quick-booking-fullscreen-390.png`
- `QA/screenshots/admin-cleaning-toc-readonly-1440.png`
- `QA/screenshots/admin-cleaning-toc-readonly-768.png`
- `QA/screenshots/maid-zone-photo-limit-390.png`
- `QA/screenshots/admin-pay-help-tooltip-1440.png`

### 한계

- 인앱 브라우저 제어 API가 파일 입력 주입과 콘솔 로그 수집을 제공하지 않아 실제 11장 선택·10장 절단과 console warning/error 개수는 이번 실행에서 재측정하지 않았다. 파일 개수 제한은 소스 계약과 정적 검사로 확인했고, 실물 카메라·갤러리·20MB 파일 처리는 실기기 후속 검증이 필요하다.
- 사진은 계속 현재 탭 메모리의 미리보기 데모다. 실제 서버 업로드·보존·권한·재시도는 구현된 것으로 간주하지 않는다.

## 2026-09-01 · 청소 단계·모바일 촬영 문구 정리

### 변경

- 관리자 청소 배정에서 `1단계`·`2단계`를 비롯한 숫자 단계 표기를 숨기고 `메이드 주간 근무표`, `동선 고려 랜덤 배정`, `객실별 담당 수정`, `메이드별 배정 요약` 제목만 남겼다.
- 메이드의 `구역별 사진 촬영` 제목은 `구역별 촬영`, 카메라 버튼의 `사진 촬영`은 `촬영`으로 줄였다.
- 420px 이하에서 사진 카드 여백과 미리보기 크기를 줄이고 `촬영 / 갤러리` 버튼을 48px 높이 한 줄로 고정했다.

### 실제 확인

- 관리자 청소 관리 1440×900 접근성 트리에서 `1단계`, `2단계`와 그 밖의 숫자 단계 표기가 0개인지 확인했다.
- 메이드 332호 청소 상세 390×844에서 `구역별 촬영`, `촬영`, `갤러리`가 표시되고 첫 버튼 두 개가 각각 128×48px로 같은 줄에 배치되는지 확인했다.
- 360×800과 768×900에서 문서 `scrollWidth`가 viewport 너비와 같고 촬영 버튼이 각각 48px·54px 높이를 유지하는지 확인했다.
- 페이지 제목·본문 렌더링, 프레임워크 오류 화면 부재, 콘솔 warning/error 0건을 확인했다.

### 대표 PNG

- `QA/screenshots/admin-cleaning-no-step-labels-1440.png`
- `QA/screenshots/maid-compact-capture-390.png`

### 한계

- 카메라 파일 선택과 실물 기기 후면 카메라는 이번 문구·레이아웃 수정에서 다시 실행하지 않았다. 기존 메모리 미리보기와 업로드 데모 계약은 변경하지 않았다.

## 2026-09-01 · 관리자·메이드 모바일 UX 단순화

### 변경

- 관리자 청소 상태 탭을 모바일에서 3개 + 2개의 두 줄 배치로 바꿔 가로 스크롤과 잘린 탭을 없앴다. 상단 앱 바와 같은 `청소 관리` 제목도 모바일 본문에서 한 번 더 반복하지 않는다.
- 청소 목차는 모바일에서 `이 페이지 · 현재 구역` 한 줄만 보이는 접이식 바로가기로 바꿨다. 열면 여섯 링크를 2열로 모두 표시하고, 링크를 누르면 메뉴를 닫은 뒤 현재 구역 문구·`aria-current`·대상 초점을 함께 갱신한다. 데스크톱은 기존 한 줄 목차를 유지한다.
- 메이드 청소 상세은 800px 이하에서 구역을 한 열로 고정했다. 카드 안의 카드, 빈 사진의 큰 카메라 그림, 반복된 최소 1장·최대 10장 안내 박스를 제거하고 `구역명 · 0/10장 → 항목명 · 사진 필요 → 촬영 / 갤러리` 순서로 평면화했다.
- 담당·출입은 모바일 2열 요약으로 압축했다. 아직 비활성인 `남은 인증 사진` 버튼과 맨 위 이동 버튼은 숨겨 촬영 버튼을 가리지 않고, 사진이 준비되어 실제 완료 행동이 활성화될 때만 하단 완료 버튼을 유지한다.

### 실제 확인

- `RMS_RUNTIME_MODE=demo python3 scripts/serve.py --port 4178`로 실행하고 Codex 인앱 브라우저에서 관리자 로그인 → 청소 관리와 메이드 로그인 → 내 업무 → 332호 계속 청소를 실제 조작했다.
- 관리자 390×844에서 청소 상태 탭 가로 넘침 0px, 접힌 목차 높이 60px를 확인했다. 목차를 열면 여섯 링크가 각각 174×44px로 좌우 19–371px 안에 표시되고 잘린 문구가 0개였다. `배정 요약·저장`을 누른 뒤 메뉴가 닫히고 현재 문구·`aria-current`·초점이 같은 구역으로 바뀌었다.
- 메이드 360·390·420·768px에서 구역 그리드가 한 열이고 첫 `촬영 / 갤러리` 버튼 높이가 모두 48px인지 확인했다. 너비는 차례로 160/175/190/360px였고, 빈 안내 박스·카메라 그림·비활성 하단 버튼·맨 위 이동 버튼의 표시값은 모두 `none`이었다. 1440px에서는 데스크톱 비교를 위해 2열과 54px 버튼을 유지했다.
- 메이드 390×844에서 첫 세 구역의 촬영 버튼이 하단 내비게이션과 겹치지 않고 연속으로 보이는지 원본 PNG로 확인했다. 촬영 도움말 `ⓘ`는 44×44px이고 클릭으로 연 뒤 Escape로 닫으면 같은 버튼으로 초점이 돌아왔다.
- 관리자 `오늘 / 객실 / 예약 / 청소 / 메이드 / 더보기`와 메이드 `내 업무 / 근무 일정 / 주급 / 더보기`를 390px에서 각각 이동했다. 열 화면 모두 문서 `scrollWidth=390px`, 접근성 이름 없는 보이는 버튼 0개, 44px 미만 주 컨트롤 0개였다.
- 관리자 청소 관리와 메이드 청소 상세를 360·390·420·768·1440px에서 확인해 문서 가로 넘침 0px, 프레임워크 오류 화면 없음, console warning/error 0건을 확인했다. 768px 관리자 담당 표도 가로 표 대신 모바일 카드 행으로 표시했다.

### 대표 PNG

- `QA/screenshots/admin-cleaning-mobile-menu-390.png`
- `QA/screenshots/maid-cleaning-mobile-flat-390.png`

### 한계

- 카메라·갤러리 버튼이 여는 실물 기기 선택기와 실제 사진 업로드는 이번 레이아웃 작업에서 실행하지 않았다. 사진은 계속 현재 탭 메모리의 데모 미리보기이며 서버 업로드·보존을 구현한 것으로 간주하지 않는다.
- 관리자·메이드 주요 내비게이션의 공통 넘침·터치 크기는 모두 확인했지만, 각 화면의 모든 하위 모달을 이번 작업에서 다시 열지는 않았다.

## 2026-09-02 · 객실 호수 링크·배정 요약 담당 변경

### 변경

- 객실별 담당 표에서 객실 타입에 있던 상세 링크를 제거하고 객실 호수에 연결했다. 객실 타입은 일반 정보 문구로 남겼다.
- 메이드별 배정 요약 카드의 원형 순번은 유지하되 객실명 앞의 중복 `N번째` 문구는 제거했다.
- 메이드별 배정 요약 카드마다 `담당` 선택기를 추가했다. 여기서 담당을 바꾸면 같은 객실의 표 선택값, 이전·새 메이드 레인, 자동 실행 순서, 총 청소요금, 저장 대상이 즉시 다시 계산된다. 2026-09-01의 읽기 전용 요약 기록은 이번 사용자의 명시적 결정으로 이 범위에서 대체한다.
- 청소 우선순위를 위·아래로 바꾸는 컨트롤은 다시 추가하지 않았다.

### 실제 확인

- `RMS_RUNTIME_MODE=demo python3 scripts/serve.py --port 4179`로 실행하고 Codex 인앱 브라우저에서 관리자 로그인 → 청소 → 내일 배정 34건을 실제 조작했다.
- 623호 요약 카드에서 담당을 김민지2에서 김민지1로 바꾸자 표와 요약 선택값이 모두 `m1`로 바뀌고, 김민지1 레인은 1건·16,000원, 김민지2 레인은 0건·0원으로 즉시 갱신되며 `배정된 변경 1건 저장·통보`가 활성화됐다. 다시 김민지2로 되돌린 뒤에는 표·요약이 모두 `m2`, 저장 버튼이 비활성으로 돌아왔고 초점은 같은 요약 선택기에 유지됐다.
- 표의 `623호 객실 상세정보 열기`를 눌러 URL이 `detail=room%3A623`, 문서 제목이 `623호 객실 상세`로 바뀌는지 확인했다. 객실 호수 링크는 34개, 객실 타입 링크는 0개였다.
- 랜덤 배정 뒤 요약 선택기는 33개, 순서 이동 컨트롤은 0개였고, 보이는 요약 문구에서 `N번째 · N호` 패턴은 0건이었다.
- 360×800, 390×844, 768×900, 1440×1000에서 문서 `scrollWidth`가 각각 viewport 너비와 같았다. 요약 선택기 높이는 모두 44px였고 너비는 360px에서 225px, 390px에서 255px, 768px에서 617px였다. 프레임워크 오류 화면과 console warning/error는 0건이었다.

### 대표 PNG

- `QA/screenshots/admin-assignment-room-link-1440.png`
- `QA/screenshots/admin-assignment-summary-edit-1440.png`
- `QA/screenshots/admin-assignment-summary-edit-390.png`

### 한계

- 담당 변경은 저장 전 데모 원장에서 검증했다. 실제 서버 저장·메이드 알림·동시 관리자 충돌을 구현한 것으로 간주하지 않는다.

## 2026-09-13 · 백엔드 v0.2.0 운영 연동

### 변경·확인

- 운영 OpenAPI `0.2.0`의 39개 path·43개 operation을 기준으로 예약, 다음 주 근무 가능일, 객실 운영 상태, 개발자 상태 로더와 mutation 계약을 연결했다.
- 관리자 예약 화면에서 실제 목록 projection을 렌더링하고 예약 등록·단건 고객명 조회/변경·soft cancel·수동 체크아웃을 연결했다. 예약 등록 요청에 현재 객실 `stateVersion`과 `Idempotency-Key`, 변경·취소·체크아웃 요청에 예약 `version`을 보내는지 확인했다.
- 객실 화면에서 예약 일정을 표시하고 단건 projection, 촛불 수량, 운영 차단, 객실 이슈, PIN 동기화 상태 기록을 연결했다. PIN 숫자 원문은 입력·응답·DOM·URL·로그·웹 저장소에 사용하지 않는다.
- 메이드의 다음 주 가능일 최초/재제출과 마감 후 변경 요청, 관리자의 메이드별 주간 표와 변경 요청 승인·반려를 연결했다. 승인 전에는 현재 제출 version을 유지한다.
- 개발자 운영 상태에 Edge runtime, migration·RLS, scheduler, 계정·객실 요약을 표시했다. 설정은 `configured` 여부만 사용한다.
- Browser 플러그인이 설치되어 있지 않아 로컬 Chrome을 Playwright로 제어했다. 운영 API 요청은 계약과 같은 모의 응답으로 가로채 운영 데이터를 변경하지 않고 관리자·메이드·개발자 역할을 확인했다.
- 360·390·768·1440px 관리자 예약 화면과 390px 메이드 가능일 화면에서 문서 가로 넘침 0px, console error 0건, 접근성 이름이 있는 역할별 내비게이션, 키보드 Enter 모달 열기, Escape 닫기·원래 버튼 초점 복귀를 확인했다.
- 운영 API의 `/health` 200, 로컬 origin CORS preflight 204와 `authorization, apikey, content-type, idempotency-key, x-request-id`, 실제 `/openapi.json`의 `0.2.0`·39 path·43 operation을 읽기 전용 요청으로 확인했다.

### 대표 PNG

- `QA/screenshots/backend-v020-admin-reservations-1440.png`
- `QA/screenshots/backend-v020-admin-reservations-390.png`
- `QA/screenshots/backend-v020-maid-availability-390.png`

### 한계

- 운영 계정 자격 증명이 제공되지 않아 실제 로그인과 운영 mutation 성공은 실행하지 않았다. 역할별 mutation은 `v0.2.0` OpenAPI와 같은 mock 응답으로 검증했으며 production 데이터 변경을 통과로 기록하지 않는다.
- 청소 담당 배정·현장 수행·사진·검수·주급·PIN 원문·Web Push는 `v0.2.0` 이후 범위다. 수동 청소 요청 생성·취소까지만 연결했다.
- 객실 기준정보 변경은 요청에 필요한 `roomTypeId` 카탈로그 endpoint가 없어 안전하게 노출하지 않았다. 운영 차단·객실 이슈 해제는 목록 endpoint가 없으므로 현재 세션에서 생성 응답의 `entityId`를 받은 건만 바로 해제할 수 있다.
- 실기기 PWA, 장시간 refresh token 갱신, 다중 관리자 CAS 충돌과 실제 운영 고객명 복호화는 승인된 운영 계정으로 후속 확인해야 한다.

## 2026-09-13 · Issue #137 예약 배정 불가 방어

### 변경·확인

- 운영 배포의 `WIREFRAME/index.html` SHA-256이 작업 시작 시 `origin/main` commit `8c1c14da93294a36ce5fc842143bf668ad9cf373`과 일치하는지 먼저 확인했다.
- `allocationReady === false`인 객실 카드에서 예약 등록 버튼이 disabled이고, `현재 예약 없음 · 차단 사유를 해소한 뒤 등록 가능`과 모든 한국어 차단 사유가 표시되는지 확인했다. disabled 버튼의 programmatic click 뒤 예약 POST는 0건이었다.
- 배정 가능한 객실이 0실이면 `새 예약 등록` 폼 대신 `예약 등록 불가` 안내와 사유별 객실 수를 표시했다. Escape로 닫으면 동등한 `새 예약` 버튼으로 초점이 복귀했다.
- 등록 모달에서 배정 불가 option은 disabled와 `배정 불가` 문구를 함께 가졌다. 배정 가능 객실 선택 뒤 `stateVersion`이 8 → 9로 바뀐 모의 응답을 다시 읽고, 제출 직전 10으로 바뀐 최신 값을 `expectedRoomVersion: 10`으로 한 번만 POST했다.
- `ROOM_ALLOCATION_BLOCKED` 409 뒤 객실 목록을 재조회해 `PIN 불일치`와 `객실 기준정보 미확인`을 함께 표시했다. 안내는 서버 내부 message가 아닌 코드 매핑 문구였고 문의 번호 `b557bdd4-571a-4b67-b3f8-b77d3959d16a`을 유지했다.
- `STALE_VERSION`은 객실 재조회와 최신 상태 안내를, `RESERVATION_OVERLAP`은 기존 겹침 안내를 유지했다. 기존 인증 세션 복원, 예약 목록·상세, 변경 PATCH, soft cancel, 수동 체크아웃 요청도 전부 모의 API에서 회귀 확인했다.
- `node scripts/check-pwa.mjs`의 VM Service Worker 검사에서 실패한 navigation이 rejected promise 대신 캐시 또는 503 fallback으로 완료되고, `/v1/reservations` POST에는 `respondWith`, cache read, Service Worker fetch·재시도가 모두 0건인지 확인했다.
- Browser 플러그인이 제공되지 않아 로컬 Chrome을 Playwright로 제어했다. 360·390·768·1440px에서 가로 넘침 0px, 모달 키보드 닫기·초점 복귀, 예상한 모의 409 네트워크 로그 외 앱 console warning/error 0건을 확인했다.

### 대표 PNG

- `QA/screenshots/issue-137-blocked-rooms-390.png`
- `QA/screenshots/issue-137-blocked-rooms-1440.png`
- `QA/screenshots/issue-137-allocation-race-409-390.png`

### 한계

- 운영 사이트에서는 실제 예약을 생성·변경·취소·체크아웃하지 않는다. production smoke test는 공개 런타임 설정·정적 자산·health·OpenAPI 읽기까지만 수행했고, 배정 불가 UI와 mutation 경쟁 상태는 `v0.2.0` 계약과 같은 모의 응답으로 검증했다.
- 청소 담당 배정은 Issue #137과 이 변경의 범위에 포함하지 않는다.

## 2026-09-15 예상 청소시간 nullable · 미퇴실 수행 · 운영 OFF

Chrome 152.0.7977.83 / Playwright 1.62.1, `http://127.0.0.1:4175/index.html`에서 확인했다. `Browser plugin not available`이므로 설치된 Chrome을 Playwright로 제어했다. 테스트는 문서 응답에만 QA 진입점을 주입하고 모든 Edge 업무 요청을 데모 fixture로 가로챈다. 실제 로그인 bootstrap·운영 mutation·DB 동시성 결과로 취급하지 않는다.

| 실제 확인 범위 | 결과 |
| --- | --- |
| 백엔드 PR #166 exact source OpenAPI 109 paths / 117 operations, 요청 duration 필수 제거·요청/응답 nullable·1~10080 범위, 소스 타입 생성 | 통과 |
| 로컬/Pages live 설정 생성기의 플래그 OFF, OFF 화면의 새 템플릿 API 미호출 | 통과 |
| null 조회 `미설정(선택사항)`, 빈 예상시간 폼, 필수 표시 없음, null 게시 | 통과 |
| 0 / 10081 입력 거부, 1 / 10080 게시 허용, 필수 사진 이름 누락 시 게시 차단 | 통과 |
| 생략/null 정규화, 응답 유실 뒤 동일 payload/key, 서버에서 이미 처리된 결과의 멱등 replay | 통과 · 데모 API |
| 템플릿 CAS 409 후 재조회/재편집, 게시 템플릿 없음 안내 | 통과 |
| 예상시간 없는 템플릿으로 예약 POST, 예약 응답 유실 시 같은 요청 결과 확인 | 통과 · 데모 API |
| 열린 checkout 배정이 있어도 수동 추가 계획 POST, dueAt 빈 값 null, 임의 예상 종료 없음 | 통과 |
| 최신 assignment/current attempt 조회 후 execution version·assignment ID/revision 전달 | 통과 |
| PREVIOUS_ROOM_WORKFLOW_ACTIVE / CHECKOUT_INCIDENT_OPEN / MAID_ALREADY_IN_PROGRESS / ATTEMPT_VERSION_CONFLICT의 안내·재조회, 409에서 로컬 성공 없음 | 통과 |
| 동시에 보낸 두 client 요청 중 데모 API가 한 건 수용/다른 건 room 409 반환 | 통과 · 실제 서버 동시성 미검증 |
| 이번 attempt의 startedAt→fieldCompletedAt 37분, 중단/재시작 합산 없음 | 통과 |
| 미퇴실 신고 후 시작·완료·PIN·사진 제출 버튼 차단, 같은 탭 재로드 후 사건 GET으로 차단 유지 | 통과 |
| 관리자 version/fingerprint 충돌 후 변경된 예약·배정·수행 영향 재확인, 입력/확인 체크 초기화, 최신 CAS로 결정, 새 assignment 갱신 | 통과 |
| EXTEND_CHECKOUT / CONFIRM_DEPARTED / FALSE_REPORT별 reasonCode·newCheckoutAt·reassignment·키 | 통과 |
| 360 / 390 / 768 / 1440px 본문/템플릿 모달 가로 넘침 없음, 주요 버튼 최소 44×44px | 통과 |
| 템플릿 모달 Tab 포커스 내부 유지, Escape 닫기, 브라우저 뒤로가기 닫기, 이후 배경 포커스 복구, dialog 접근성 이름 | 통과 · 스크린리더 실기기 미검증 |
| 앱 JavaScript error / console warning·error 없음 | 통과 · 의도한 데모 401/409/응답 유실 network 진단은 구분 |
| 계정 전환 중 도착한 401에서 이전 payload를 새 계정으로 재실행하지 않음 | 통과 |
| `node scripts/check-workspace.mjs`, PIN/PWA/권한/예약 배정 가능 guard·자체 포함 JS·이식성·감사 해시 유지 | 통과 |

대표 PNG를 `view_image`로 확인했다. 기존 내 업무와 모달의 폰트·네이비 버튼·카드·여백을 재사용했고, 모바일 긴 폼은 본문 스크롤과 하단 확인 버튼을 유지한다.

- `QA/screenshots/optional-duration-template-360.png`
- `QA/screenshots/optional-duration-template-390.png`
- `QA/screenshots/optional-duration-template-768.png`
- `QA/screenshots/optional-duration-template-1440.png`
- `QA/screenshots/optional-duration-maid-blocked-390.png`
- `QA/screenshots/optional-duration-incident-conflict-390.png`

미검증/활성화 보류: 운영 56번째 migration·main exact source API 배포·운영 nullable OpenAPI/Swagger·운영 타입 재생성·예약/템플릿 smoke·실제 서버 두 메이드 동시 시작. 사건 알림에 incident ID가 없어 자동 관리자 사건 큐 연결과 다른 기기의 사전 차단은 현재 단건 계약만으로 완료할 수 없다. 기존 PIN 공개·사진 업로드/제출 연동도 대기 상태를 유지한다. 이 조건을 확인/보완하기 전 플래그 ON 금지. 상세 인계는 `DOCS/22_OPTIONAL_CLEANING_DURATION_FRONTEND_RELEASE.md`를 따른다.

## 2026-09-16 · 청소관리 운영 API v0.3.0

운영 `openapi.json`과 Swagger를 읽어 v0.3.0, 109 paths / 117 operations 및 배정·attempt·사진·submission·inspection·notification 계약을 확인하고 `WIREFRAME/cleaning-api.d.ts`를 다시 생성했다. 운영 source 기준은 `main@6604b2215e06b9e9ebf0b3138e3716a000c57ddb`다.

Browser 플러그인이 제공되지 않아 앱 번들 Node 패키지와 설치된 Chrome 152.0.7977.83을 Playwright로 제어했다. 모든 업무 API 쓰기는 로컬 fixture로 가로챘으며 운영 mutation은 실행하지 않았다.

| 실제 확인 범위 | 결과 |
| --- | --- |
| 관리자 배정 조회, 비영속 Preview, version 초안 저장 | 통과 |
| Commit impact fingerprint와 assignment/availability version, Commit 뒤 재조회 | 통과 |
| 배정 revision 이력, 담당 변경, 취소 요청 결정 | 통과 |
| 메이드 본인 통보 배정만 표시, 다른 메이드 attempt 403 | 통과 |
| 작업 시작 응답 유실 후 동일 idempotency key/payload replay | 통과 |
| attempt 409에서 로컬 성공 전이 없음, 최신 상태 재조회 | 통과 |
| lease 기반 시작, 현장 완료, 서버 시각 기반 실제 37분 표시 | 통과 |
| 서버 사진 슬롯, 필수 누락 차단, 업로드 415 실패와 재선택, verified 재조회 | 통과 |
| immutable submission, 중복 클릭 1회, 검수 대기 표시 | 통과 |
| 관리자 사진 원본 proxy 상세, 승인, 반려·재청소 | 통과 |
| stale submission 승인 409 차단과 검수 목록 재조회 | 통과 |
| 서버 알림 목록, 읽음 POST, allowlist 대상 진입 전 재조회 | 통과 |
| 401 세션 만료와 403 역할 오류 구분 | 통과 |
| token/PIN/guest PII가 console·URL에 없음 | 통과 |
| 360/390/768/1440px 가로 넘침 없음, 보이는 주요 버튼 44×44px 이상 | 통과 |
| 앱 JavaScript error, console warning/error | 0건 |

대표 PNG:

- `QA/screenshots/cleaning-api-admin-390.png`
- `QA/screenshots/cleaning-api-admin-1440.png`
- `QA/screenshots/cleaning-api-maid-390.png`

미검증: 승인된 운영 계정이 없어 실제 로그인, protected 운영 GET, production 사진 content, 실제 mutation, DB 동시성, 실기기 카메라, 장시간 refresh token, 외부 Web Push 전달은 확인하지 않았다. 운영에서는 공개 health/OpenAPI/Swagger/CORS 읽기 smoke만 실행한다. 2026-09-15의 운영 OFF 기록은 역사 기록이며 현재 정본은 `DOCS/23_CLEANING_API_INTEGRATION.md`다.

## 2026-09-16 · 운영 API 화면의 와이어프레임 정합성 복원

운영 연결 화면을 기존 데모 와이어프레임과 나란히 비교했다. Browser 플러그인이 제공되지 않아 앱 번들 Playwright와 설치된 Chrome 152.0.7977.83을 사용했다. 업무 요청은 모두 로컬 OpenAPI 형태 fixture로 가로챘고 운영 mutation은 실행하지 않았다.

### 발견한 차이와 수정 결과

| 비교 지점 | 수정 전 | 수정 후 |
| --- | --- | --- |
| 객실 유형 | API의 긴 이름을 그대로 표시 | 기존 `스탠다드 / 프리미어 / 파셜 오션뷰 / 패밀리 투룸` 표기 |
| 객실 일정 | API 상태 설명 문장을 일정 칸에 표시 | 기존 `체크인 / 체크아웃` 두 줄과 `일정 없음` |
| 객실 상태 | allocation 차단을 항상 대표 상태로 표시 | `투숙 중 → 청소 필요 → 배정 가능 → 배정 불가` 순으로 주 상태를 표시하고 PIN 등 차단 이유는 보조 배지 |
| PIN 영역 | 동기화 상태와 `상태 관리`만 표시 | 기존 `객실 PIN •••• / 보기 / 수정`; reveal 최대 30초, 변경 lease·version 연결 |
| 객실 카드 작업 | API 동작명이 직접 노출 | 기존 `예약 / 운영 상태 / 청소 / 전체 상세` 네 작업과 기존 목적 화면 |
| 전체 상세 | API 필드 나열 모달 | 기존 목록 복귀·2열 상세·기본정보·예약·청소·촛불·특이사항·운영 상태 구조 |
| 청소 관리자 | `청소 계획·검수` 단일 API 스택 | 기존 다섯 탭과 단계형 오늘/내일 배정 화면 안에 API 데이터 투영 |

### 실제 확인

- 오늘 요약의 네 상태 카드를 각각 눌러 기존 객실 목록으로 이동하고 `occupied / cleaning / ready / blocked` 필터 결과만 표시되는지 확인했다.
- 객실 행마다 PIN `보기·수정`과 네 작업 버튼이 유지되는지, 예약 상세·변경 모달, 운영 중지 모달, 해당 객실 청소 진행, 전체 객실 상세로 이동하는지 확인했다.
- PIN reveal은 숨김 뒤 DOM에서 제거되고, PIN 변경은 prepare lease 뒤 confirm에 같은 current pin version과 각 mutation의 `Idempotency-Key`를 보내는지 확인했다. token·PIN·고객명 sentinel은 console과 URL에 0건이었다.
- 청소의 `오늘 배정 / 내일 배정 / 진행 중 / 검수 대상 목록 / 완료` 탭, 배정 요약·근무표·Preview/impact·객실별 담당 영역을 확인했다. Preview/Commit/검수/사진/제출의 기존 API 회귀도 함께 통과했다.
- 객실 목록·객실 상세·청소 화면을 360/390/768/1440px에서 확인했고 가로 넘침 0, 앱 JavaScript error와 console warning/error 0건이었다.

### 대표 PNG

- `QA/screenshots/live-wireframe-rooms-390.png`
- `QA/screenshots/live-wireframe-rooms-1440.png`
- `QA/screenshots/live-wireframe-room-detail-390.png`
- `QA/screenshots/live-wireframe-room-detail-1440.png`
- `QA/screenshots/live-wireframe-cleaning-390.png`
- `QA/screenshots/live-wireframe-cleaning-1440.png`

### 한계

- 승인된 운영 계정이 없어 protected 운영 GET과 실제 mutation은 실행하지 않았다. production 배포 화면의 변경 반영은 PR 병합·배포 뒤 읽기 smoke가 필요하다.
- 완료 청소 최근 7일 전용 목록과 청소요금은 현재 OpenAPI에 없어 데모 값으로 대체하지 않고 각각 계약 부재와 `API 미제공`으로 표시한다.

## 2026-09-16 · 운영 팝업·세부페이지 와이어프레임 완전 정합

운영 API 데이터를 축약형 카드·모달에 맞추던 잔여 화면을 제거하고, 기존 와이어프레임의 화면 구조 위에만 서버 값을 투영하도록 다시 비교했다. Browser 플러그인이 제공되지 않아 앱 번들 Playwright와 설치된 Chrome 152.0.7977.83을 사용했다. 모든 업무 mutation은 로컬 OpenAPI 형태 fixture로 가로챘고 운영 데이터는 변경하지 않았다.

| 비교 지점 | 와이어프레임 정합 결과 |
| --- | --- |
| 객실 전체 상세 | 목록 복귀, 객실 기본정보, 현재 상태, 예약·입퇴실, 현재 투숙, 촛불, 특이사항, 청소 작업, 운영 상태, 사건 타임라인, 하단 고정 행동 순서로 복원 |
| 예약 팝업 | 객실·인원 첫 행, 장기숙박 자리, 번호가 붙은 체크인·체크아웃, 기간 안내, 고객명, 하단 취소·저장 구조 유지 |
| 운영 상태 팝업 | 운영 중지 안내, 대체 객실, 사유, 하단 취소·확정 구조 유지. 계약이 없는 입력은 같은 자리에서 `API 미제공`으로 잠금 |
| PIN 수정 팝업 | 4자리 직접 입력·무작위 생성·검토의 기존 하단 시트 구조에 prepare→confirm/rollback 계약 연결 |
| 객실별 청소 상세 | 진행 탭으로 우회하지 않고 기존 청소 상세 전체 페이지와 하단 주 행동으로 진입 |
| 관리자 제출 검수 | 축약 모달을 없애고 제출 요약·사진·특이사항·판정·하단 승인/반려가 있는 기존 전체 페이지로 진입 |

360·390·768·1440px에서 객실 상세의 정보 순서와 2열 확장, 팝업 폭·스크롤·44px 이상 행동, 객실별 청소 상세와 제출 검수 상세의 가로 넘침을 확인했다. 객실 카드 네 버튼은 각각 기존 목적 화면만 열었고, 앱 JavaScript error와 console warning/error는 0건이었다. token·PIN·고객 PII sentinel은 console과 URL에 나타나지 않았다.

대표 PNG:

- `QA/screenshots/live-wireframe-room-detail-390.png`
- `QA/screenshots/live-wireframe-room-detail-1440.png`
- `QA/screenshots/live-wireframe-reservation-modal-390.png`
- `QA/screenshots/live-wireframe-reservation-modal-1440.png`
- `QA/screenshots/live-wireframe-operation-modal-390.png`
- `QA/screenshots/live-wireframe-operation-modal-1440.png`
- `QA/screenshots/live-wireframe-pin-sheet-390.png`
- `QA/screenshots/live-wireframe-room-cleaning-detail-1440.png`
- `QA/screenshots/live-wireframe-inspection-detail-1440.png`

승인된 운영 계정이 없어 protected 운영 GET, 실제 PIN·객실·청소 mutation, production 사진 content는 hosted 검증하지 않았다. PR 병합과 배포 뒤에는 임의 mutation 없이 역할별 읽기 smoke와 정적 자산 반영만 확인해야 한다.

## 2026-09-16 · 운영 간편 예약·청소 배정 와이어프레임 복원

운영 API 연결 뒤 생긴 예약 목록형 화면과 독립 `배정 Preview·확정 영향` 패널을 제거했다. API 응답은 새 화면을 만들지 않고 기존 와이어프레임 표시 모델에 투영했다. Browser 플러그인이 제공되지 않아 앱 번들 Playwright와 설치된 Chrome 152.0.7977.83을 사용했으며, 모든 업무 mutation은 로컬 fixture에서 가로채 운영 데이터를 변경하지 않았다.

| 실제 확인 범위 | 결과 |
| --- | --- |
| 운영 간편 예약이 기존 29일 객실×날짜표, 고정 객실 열·날짜 머리글, 1박·연박·잠금 범례, 검색·유형 필터, 전체화면을 유지 | 통과 |
| 516호의 연속 빈 날짜 두 칸을 마우스로 가로 드래그 → 기존 예약 등록 팝업에 선택 객실·16:00 체크인·마지막 날 다음 날 11:00 체크아웃 입력 | 통과 · POST 0건 |
| 운영 예약 칸 선택 → 서버 예약 상세, 객실번호 선택 → 기존 객실 전체 상세 | 통과 |
| 청소 배정에서 `배정 Preview·확정 영향` 독립 패널 부재 | 통과 |
| `동선 고려 랜덤 배정 → 객실별 담당 수정 → 메이드별 배정 요약·저장 통보` 정보 구조와 기존 카드·표·버튼 규격 유지 | 통과 |
| Preview 비영속, 초안 CAS 저장, commit impact 확인, version/fingerprint 확정, 성공 뒤 목록 재조회 | 통과 |
| 360·390·768·1440px 문서 가로 넘침 0px, 주요 컨트롤 44px, 앱 JavaScript error·console warning/error 0건 | 통과 |
| token·PIN·고객 PII sentinel이 console·URL에 없음 | 통과 |

대표 PNG:

- `QA/screenshots/live-wireframe-quick-booking-390.png`
- `QA/screenshots/live-wireframe-quick-booking-1440.png`
- `QA/screenshots/live-wireframe-cleaning-390.png`
- `QA/screenshots/live-wireframe-cleaning-1440.png`

승인된 운영 계정이 없어 protected production 예약·배정 데이터와 실제 mutation은 hosted 검증하지 않았다. 배포 뒤에는 운영 mutation 없이 새 정적 자산, 런타임 live 설정, 간편 예약 표와 청소 배정 화면의 읽기 렌더만 확인한다.

## 2026-09-16 · 예약 있음·입실 예정·객실 변경

Browser 플러그인이 제공되지 않아 앱 번들 Playwright와 설치된 Chrome 152.0.7977.83을 사용했다. `RMS_RUNTIME_MODE=demo` 로컬 서버에서만 상태와 mutation을 실행했으며 운영 API에는 요청하지 않았다.

| 실제 확인 범위 | 결과 |
| --- | --- |
| D-1 `예약 있음` → D-day 시각 전 `입실 예정` → 시각 도달 `투숙 중` | 통과 |
| D+2 이후 미래 예약이 현재 주 상태를 점유하지 않음 | 통과 |
| 객실 목록·상태 필터·큰 상태와 청소/차단 보조 배지 | 통과 |
| 체크인 전 객실 변경 시 예약 ID·일정 유지, 대상 전체 기간 겹침 재검증 | 통과 |
| 투숙 중 방 이동 시 원 객실 구간 보존, 새 구간 생성, 원 객실 청소 필요, 새 객실 투숙 중 | 통과 |
| 예약 상세 → 객실 변경 확인 모달, 키보드 Escape 닫기 | 통과 |
| 360·390·768·1440px 문서 가로 넘침 0px, 보이는 주요 객실 버튼 44×44px 이상 | 통과 |
| 앱 JavaScript error·console warning/error | 0건 |

대표 PNG를 `view_image`로 확인했다.

- `QA/screenshots/admin-room-arrival-status-390.png`
- `QA/screenshots/admin-room-arrival-status-1440.png`
- `QA/screenshots/admin-reservation-room-move-390.png`

운영 API에는 예약 객실 변경·투숙 중 방 이동 endpoint와 예약 임박/readiness 분리 조회 필드가 아직 없다. 운영 모드는 성공을 흉내 내지 않고 `API 미제공`으로 잠그며, 구현 요구사항은 `DOCS/24_RESERVATION_ARRIVAL_ROOM_MOVE_BACKEND_HANDOFF.md`에 기록했다. 실제 운영 계정·DB 동시성·PIN lease 폐기·outbox 알림은 백엔드 구현 뒤 별도 검증해야 한다.

## 2026-09-16 · 주급·컴플레인·Web Push 운영 연결

Browser 플러그인이 제공되지 않아 저장소의 Playwright 회귀와 설치된 Chrome 152.0.7977.83을 사용했다. 운영 OpenAPI/health/CORS는 읽기 전용으로 확인했고, 인증이 필요한 모든 mutation은 로컬 fixture에서 가로채 운영 데이터는 변경하지 않았다.

| 실제 확인 범위 | 결과 |
| --- | --- |
| 운영 OpenAPI v0.3.0 | 109 paths / 117 operations, 주급 10·컴플레인 10·Web Push 3 operation 존재 확인 |
| 관리자 주급 | 마감 주차 목록·kind별 상세 pagination·확정 수익 정정·지급 시작·외부 송금 완료 전이 통과 |
| 메이드 주급 | 본인 주급 카드와 산출 상세만 표시, 관리자 지급 행동 미노출 통과 |
| 컴플레인 | 관리자 접수→검토→판정, 메이드 본인 확인, 관리자 종결과 사건 history 재조회 통과 |
| 주급 원칙 | 외부 송금 결과만 기록, 컴플레인 벌점 자동 차감 없음, 모든 POST idempotency key 확인 통과 |
| Web Push | session-bound proof 조회, keyVersion 비전송, 브라우저 subscription 등록, safe projection 저장, retire·unsubscribe 통과 |
| 객실 상태 | `입실 예정`·`예약 있음` 큰 상태와 두 필터, `CLEANING_REQUIRED`를 실제 운영 차단으로 오인하지 않는 fallback 통과 |
| 반응형 | 주급·컴플레인·푸시 화면 360·390·768·1440px 문서 가로 넘침 0px |
| 접근성·콘솔 | 의미 있는 버튼 이름 유지, 앱 JavaScript error·console warning/error 0건 |
| 민감정보 | access token·푸시 endpoint/key를 URL·console·웹 저장소에 기록하지 않음. 웹 저장소는 safe subscription ID/version/status만 허용 |

대표 PNG는 실제 브라우저 렌더를 `view_image`로 확인했다.

- `QA/screenshots/live-admin-payroll-390.png`
- `QA/screenshots/live-admin-complaint-1440.png`
- `QA/screenshots/live-maid-payroll-390.png`
- `QA/screenshots/live-push-settings-390.png`

회귀 명령은 `RMS_QA_BROWSER_CHANNEL=chrome node scripts/check-operational-api.mjs`다. 이 환경에서는 앱 번들 Playwright 경로를 `NODE_PATH`로 제공했다. 기존 청소 회귀도 다시 실행해 객실 큰 상태 변경에 맞춘 `blocked` 예상값 3→1을 확인하고 전체 시나리오를 통과했다.

### 확인된 백엔드 blocker

- `PayrollAdjustmentEntry`에 후속 정정·취소 CAS용 `bookVersion`이 없어 기존 adjustment의 재정정·취소는 활성화하지 않았다.
- 완료 청소 최근 7일 전용 목록, 객실 이동 preview/commit, 예약 구간 전체 bookability, 객실 유형 ID 카탈로그 endpoint가 없다.
- 실제 외부 푸시 발송은 provider/worker 운영 설정이 필요하다. 프런트 구독 등록 성공과 외부 전달 성공을 같은 것으로 기록하지 않는다.
- 승인된 운영 계정으로 protected 주급·컴플레인·푸시 데이터를 읽거나 실제 mutation/외부 푸시 수신을 실행하지 않았다. 배포 뒤에는 역할별 읽기 smoke와 별도 테스트 계정의 승인된 소액/비운영 대상 검증이 필요하다.

## 2026-09-20 · OpenAPI v0.4.0 객실 상태·예약 기간 정합

백엔드 `FRONTEND_CODEX_HANDOFF_V0.4.0.md` 전체와 운영 OpenAPI를 정본으로 다시 비교했다. 실제 공개 API에서 `0.4.0`, 120 paths / 130 operations, health, 공개키와 로컬 origin CORS를 읽기 전용으로 확인했다. Browser 플러그인이 제공되지 않아 앱 번들 Playwright와 설치된 Chrome 153.0.8010.48을 사용했다. 인증 업무 요청과 모든 mutation은 OpenAPI 0.4.0 형태의 로컬 fixture로 가로챘으며 production 데이터는 변경하지 않았다.

### 조사 결과와 수정 영향

| 화면 | 발견한 혼용 | 수정 결과 |
| --- | --- | --- |
| 객실 현황·상세 | `occupied`, `cleaningRequired`, `allocationReady`, 예약 lifecycle로 대표 상태를 다시 계산 | 서버 `primaryDisplayStatus` 여섯 값만 기존 큰 상태 UI로 변환. 나머지 축은 보조 안내로 분리 |
| 간편 예약 달력 | 현재 `allocationReady`가 false인 객실의 미래 행·날짜까지 잠금 | 범위 GET의 예약 구간만 `[checkInAt, checkOutAt)`로 표시하고, 현재 준비 상태로 미래 칸을 잠그지 않음 |
| 예약 생성·변경 | 객실 projection의 `allocationReady`를 미래 예약 가능성으로 사용 | `POST /v1/reservations/bookability/preview` 후보의 `intervalBookable`만 활성 조건으로 사용. `checkInReady`는 현재 청소·PIN 안내로만 표시 |
| 예약 명령 | 현재 객실 version을 직접 사용하고 등록 후 일부 화면만 갱신 | 제출 직전 preview의 `roomStateVersion`을 보내고 성공 후 객실·예약·29일 달력을 모두 재조회 |
| 객실 변경 | 운영 화면에서 preview/commit이 비활성 | 체크인 전·투숙 중 모두 preview의 TTL·fingerprint·세 version·effectiveAt을 그대로 commit에 전달 |
| 객실 기준정보 | 타입 ID 카탈로그 부재 | `GET /v1/room-types`를 기존 상세 폼에 투영하고 `PATCH /v1/rooms/{roomId}/master-data` CAS에 연결 |

### 인계 문서 브라우저 체크리스트

| 실제 확인 범위 | 결과 |
| --- | --- |
| `primaryDisplayStatus`의 BLOCKED / OCCUPIED / ARRIVAL_PENDING / RESERVATION_PRESENT / CLEANING_REQUIRED / READY 표시 | 통과 |
| 레거시 `cleaningRequired=true`, `allocationReady=false`와 충돌해도 대표 상태 READY 유지 | 통과 |
| 미래 예약이 오늘 객실을 즉시 청소 필요로 바꾸지 않고 생성 성공 뒤 GET rooms 재조회 | 통과 · fixture |
| 예약 하나의 실제 겹침 날짜만 기존 예약으로 표시하고 체크아웃 경계 이후 날짜 재선택 | 통과 |
| PIN mismatch·현재 준비 미완료여도 `intervalBookable=true`인 미래 기간 선택·등록 | 통과 |
| standard / long_stay discriminator, 장기 투숙 종료일 미정 `checkOutAt:null` preview | 통과 |
| 생성 직전 preview, 후보 `roomStateVersion` → `expectedRoomVersion`, Idempotency-Key, 성공 뒤 객실·예약·달력 재조회 | 통과 · fixture |
| BEFORE_CHECKIN 및 DURING_STAY 객실 이동 preview/commit과 TTL·fingerprint·세 version 전달 | 통과 · fixture |
| 기존 예약 변경·취소·수동 체크아웃이 공통 성공 경로에서 객실·예약·달력을 재조회 | 통과 · 기존 운영 API 회귀 |
| 관리자 청소 배정·검수·사진과 메이드 시작·완료, 응답 유실 동일 key/payload replay, 401/403/409 분리 | 통과 · 기존 청소 회귀 |
| 360 / 390 / 768 / 1440px 객실·달력·예약 모달 가로 넘침 없음 | 통과 |
| 앱 JavaScript error·console warning/error, token·PIN·고객명·service-role/provider secret의 URL·console 노출 | 0건 |
| 생성 타입이 운영 OpenAPI 0.4.0, 120 paths / 130 operations와 일치 | 통과 |

대표 PNG를 실제 렌더로 확인했다.

- `QA/screenshots/openapi-v040-rooms-390.png`
- `QA/screenshots/openapi-v040-calendar-1440.png`
- `QA/screenshots/openapi-v040-reservation-create-390.png`
- `QA/screenshots/live-wireframe-room-detail-390.png`
- `QA/screenshots/live-wireframe-room-detail-1440.png`
- `QA/screenshots/live-wireframe-quick-booking-390.png`
- `QA/screenshots/live-wireframe-quick-booking-1440.png`

### 전용 운영 origin 배포 검수

- `https://room-management-system-prod.vercel.app`을 새 live 산출물로 재배포했다. 배포 뒤 `index.html` SHA-256은 로컬 정본과 같은 `c6a2cdc12d227313de2957a0165b7b4f6269a544661b6275cdb24fd74e71ad04`다.
- 배포된 `runtime-config.json`은 `mode=live`, 정본 Supabase API, `sessionPersistence=local`, optional cleaning workflow 활성, 브라우저 publishable key만 포함한다. service-role/provider secret 이름은 없다.
- 배포 origin을 요청 origin으로 실제 CORS preflight 204, health, OpenAPI 0.4.0 120 paths / 130 operations를 다시 확인했다.
- production 업무 데이터를 읽거나 바꾸지 않도록 브라우저에서 runtime config만 demo로 가로채고, 배포된 정적 `index.html` 자체로 관리자 `오늘·객실·간편 예약·청소·메이드·더보기`와 메이드 `내 업무·근무 일정·주급·더보기`를 처음부터 끝까지 순회했다.
- 전 화면을 360/390/768/1440px에서 확인해 가로 넘침, 페이지 예외, console warning/error가 0건임을 확인했다. 배포본 객실·달력 PNG를 `view_image`로 와이어프레임 기준 PNG와 나란히 검수했다.

배포 증거:

- `QA/screenshots/deployed-v040-rooms-390.png`
- `QA/screenshots/deployed-v040-calendar-1440.png`

### 한계

- 승인된 운영 계정이 없어 protected production 객실·예약·청소 데이터를 읽거나 실제 예약·객실 이동 mutation을 실행하지 않았다.
- Google Drive 사진 provider, Google Sheets PIN projection, Web Push/Cron의 hosted 동작은 OpenAPI endpoint 존재와 별개이며 이번 검수에서 성공으로 기록하지 않는다.
- 관리자·메이드·개발자 역할별 기존 권한 회귀는 통과했지만 production 데이터의 동시성은 로컬 fixture로 대체하지 않았다.
- 승인된 production 업무 계정이 없어 live 모드의 보호된 데이터 화면은 hosted 로그인으로 검증하지 않았다. 동일한 배포 파일의 live UI는 OpenAPI fixture E2E로, 배포 정적 파일과 전체 와이어프레임 화면은 demo-mode hosted smoke로 나누어 검증했다.

## 2026-09-20 · 운영 API Vercel Preview와 예약 취소 보강

프런트 `dev` 기준 별도 브랜치에서 production 배포 없이 Vercel Preview만 준비했다. Preview runtime은 운영 Supabase Edge API와 같은 project ref를 사용하되 세션 영속성은 `session`으로 제한하고, 로그인 전부터 `운영 API 연결 중 · Preview`를 표시한다. Browser 플러그인이 제공되지 않아 앱 번들 Playwright와 Chrome 153.0.8010.48을 사용했다.

| 실제 확인 범위 | 결과 |
| --- | --- |
| 공개 OpenAPI | 0.4.0 · 120 paths / 130 operations · 예약 취소 POST 존재 |
| 생성 타입 | `openapi-typescript@7.13.0`으로 `src/api/generated/room-management-api.ts` 생성 |
| 예약 취소 노출 | 서버 snapshot 시각이 체크인 전인 active 예약에만 버튼 표시, 투숙 중 예약에는 미표시 |
| 확인 모달 | 객실·투숙 기간·고정 사유 `GUEST_REQUEST`·최신 version 표시, 고객명 미표시 |
| 취소 command | 최신 `expectedVersion`, 사용자 동작별 `Idempotency-Key`, hard delete 없는 cancelled projection 확인 |
| stale 처리 | 첫 `STALE_VERSION`에서 단건·목록·객실·달력을 다시 읽고 자동 재시도 없이 사용자가 재확인 |
| 성공 후 갱신 | 예약 목록·객실 현황·29일 달력·동일 기간 bookability를 서버에서 재조회 |
| 오류 분기 | `RESERVATION_CANCELLATION_NOT_ALLOWED`, `CLEANING_WORKFLOW_CANCEL_CONFLICT`를 message가 아닌 code로 안내 |
| 반응형·콘솔 | 360/390/768/1440px 가로 넘침 0건, JavaScript error·console warning/error 0건 |
| 운영 데이터 | 실제 로그인·`/v1/auth/me` 역할 projection·121개 객실 보호 조회·bookability preview·승인된 예약 1건 soft cancel 확인, 그 밖의 예약/청소/PIN mutation 미실행 |

대표 PNG:

- `QA/screenshots/openapi-v040-reservation-cancel-390.png`

### Preview 배포 확인

- 고정 Preview origin `https://room-management-system-prod-preview.vercel.app`은 Vercel deployment `target=preview`, `Ready`다. Production 승격은 실행하지 않았다.
- 보호된 배포의 `runtime-config.json`을 Vercel 인증 요청으로 확인해 `mode=live`, 정본 API/project ref, publishable key 유형, `sessionPersistence=session`, `deploymentChannel=preview`와 금지된 secret key 이름 0건을 확인했다. 키 원문은 출력하지 않았다.
- 2026-09-20 사용자가 고정 Preview origin 등록을 완료한 뒤 실제 preflight가 `204`를 반환하고 `access-control-allow-origin`이 정확한 origin을 echo하며 credentials와 `authorization, apikey, content-type, idempotency-key, x-request-id`, `GET, POST, PATCH, OPTIONS`를 허용함을 다시 확인했다. 이어 운영 health와 OpenAPI `0.4.0`의 120 paths / 130 operations가 모두 통과했다.
- Vercel 보호를 통과한 읽기 전용 요청으로 배포된 `index.html`, `runtime-config.json`, `sw.js`, `app.webmanifest`를 내려받아 Preview 산출물과 바이트 단위로 일치함을 확인했다. 따라서 배포 문서와 동일한 산출물을 설치된 Chrome 153.0.8010.48에서 렌더링해 시각 검수했다.
- Browser 플러그인이 제공되지 않아 저장소의 Playwright를 사용했다. 360·390·768·1440px 모두 가로 넘침 0px, 로그인 버튼 높이 44px, 로그인 필드 접근성 이름, 빈 제출 시 첫 필수 입력 포커스, Preview의 영구 로그인 비활성 상태를 확인했다. 페이지 예외·console warning/error·실패한 네트워크 요청은 0건이다.
- 객실 상태·예약 달력·예약 생성/취소·객실 변경, 청소 배정/수행/검수, 주급·컴플레인·Web Push 회귀를 OpenAPI 0.4.0 로컬 fixture로 다시 실행해 각각 9·19·6·8개 검사를 통과했다. 모든 mutation은 fixture가 가로챘고 production 데이터는 읽거나 변경하지 않았다.
- 사용자가 로그인해 둔 Chrome Preview에서 active business admin 역할과 보호된 121개 객실을 실제로 조회했다. 객실 필터는 전체 121개, 예약 있음 2개, 청소 필요 7개를 각각 분리했고 예약 있음 필터의 두 카드는 청소 필요 상태로 섞이지 않았다. 관리자 `오늘·객실·간편 예약·청소·메이드·더보기`를 순회해 빈 화면·stale loading·framework overlay·console warning/error가 없음을 확인했다.
- 실제 예약 달력에서 135호의 기존 `2026-09-22 16:00 → 2026-09-23 11:00` 예약 다음 구간인 `2026-09-23 16:00 → 2026-09-24 11:00`을 선택했다. 서버 bookability preview는 비겹침 구간을 예약 가능으로 반환했고, 현재 청소·PIN 준비도는 별도 문구로 표시했다.
- 같은 기존 예약의 상세와 취소 확인 모달을 열어 체크인 전 active 예약의 취소 버튼, 객실·전체 기간·사유 `고객 요청`·현재 version `1`, soft cancel·감사 이력 보존 안내와 고객명 미노출을 확인했다. 확인용 실제 화면에는 운영 계정 표시명이 포함되므로 저장소 스크린샷으로 남기지 않았다.
- 사용자의 명시적 승인 뒤 위 135호 예약 한 건만 실제로 취소했다. `POST /v1/reservations/{reservationId}/cancel`은 Bearer 인증·`Idempotency-Key`, `expectedVersion: 1`, `reasonCode: GUEST_REQUEST`로 `200`을 반환했고 응답은 `status=cancelled`, version `2`, `cancelledAt` 존재를 확인했다. 같은 요청과 키를 브라우저 내부에서 한 번 재전송했을 때도 `200`, cancelled, version `2`로 유지돼 중복 side effect가 없었다.
- 취소 성공 뒤 앱이 서버를 다시 조회해 29일 달력 요약이 예약 4→3건, 예약 객실 4→3개, 숙박 칸 5→4박으로 갱신됐고 135호의 기존 1박 셀은 빈 선택 가능 셀로 바뀌었다. 같은 `2026-09-22 16:00 → 2026-09-23 11:00` 구간의 preview 응답에서 135호 `intervalBookable=true`, `checkInReady=true`, room state version `3`, reason code 0건을 확인했다. 새 예약 모달의 서버 일정에는 기존 예약이 `취소` 상태로 남아 hard delete가 아님을 확인했다.
- 취소 전후 객실 대표 상태 요약은 예약 있음 2개, 청소 필요 7개로 유지됐고 135호는 현재 배정 가능 상태였다. 미래 예약의 취소가 현재 객실을 청소 필요로 바꾸거나 `checkInReady`를 미래 구간 bookability로 대신 사용하지 않았다.

대표 PNG:

- `QA/screenshots/vercel-preview-login-390.png`
- `QA/screenshots/vercel-preview-login-1440.png`

승인된 135호 예약 취소 외 production 예약 생성·변경·객실 이동, 청소·PIN mutation은 실행하지 않았다. 실제 stale version과 취소 금지·청소 충돌 오류는 production 상태를 인위적으로 만들지 않고 OpenAPI 0.4.0 로컬 fixture 회귀로만 확인했다.

## 2026-09-20 · 메이드 API 최신화와 잔여 화면 연결

백엔드 인계 문서 전체와 공개 OpenAPI를 다시 읽고 메이드 화면에서 아직 연결되지 않았거나 이전 계약을 가정하던 부분을 조사했다. 공개 정본은 계속 `0.4.0`, 120 paths / 130 operations이며 전체 TypeScript 생성물은 기존 정본과 바이트 단위로 일치했다. 축약 청소 타입 생성 목록에는 이번 화면이 직접 사용하는 `RoomPinRevealRequest`, `CleaningHistoryPage`, `WorkHistoryPage` 계열을 추가했다.

| 실제 확인 범위 | 결과 |
| --- | --- |
| 메이드 PIN 요청 | 통과 · 현재 통보된 exact `assignmentId`만 전송, deprecated `attemptId`·`accessLeaseId` 0건 |
| 관리자 PIN 요청 | 통과 · 같은 reveal endpoint에 빈 객체 전송 |
| PIN 원문 수명 | 통과 · 최대 30초 현재 탭 메모리, 내비게이션 이동 즉시 제거, local/session storage·URL·console 노출 0건 |
| PIN 권한 변경 | 통과 · 최신 청소 재조회에서 current/notified 배정이 아니면 즉시 제거 |
| 메이드 청소 내역 | 통과 · `GET /v1/cleaning-history?date=&limit=100` 최근 7일, 본인 수행 기록만 기존 `청소 내역` 카드에 표시 |
| 관리자 완료 청소 | 통과 · 같은 history endpoint를 기존 청소 `완료` 탭과 검색 UI에 표시 |
| 과거 사진·제출 상세 | 계약 부재 · 기존 상세 버튼 위치를 유지하고 `사진·제출 상세 · API 미제공`으로 비활성 표시 |
| 관리자 주간 근무 기록 | 통과 · `GET /v1/work-history?weekStart=&limit=100`, 가능 제출·담당 통보·실근무 완료를 독립 축으로 표시 |
| pagination | 통과 · 두 이력 endpoint의 opaque `nextCursor`를 변형하지 않고 최대 100개씩 이어서 조회 |
| 권한·오류 | 통과 · 다른 메이드 attempt 403, 401 세션 오류, 409 CAS 충돌을 fixture 성공 상태로 대체하지 않음 |
| 반응형 | 통과 · 신규 청소 내역·주간 근무 기록 360/390/768/1440px 가로 넘침 0건 |
| 브라우저 품질 | 통과 · Chromium 151.0.7922.34, page error·console warning/error·접근성 이름 없는 신규 버튼 0건 |

Browser 플러그인이 제공되지 않아 번들 Playwright로 검증했다. 인증 업무 요청과 mutation은 OpenAPI 형태의 로컬 fixture에서 가로챘고 production 데이터를 읽거나 변경하지 않았다. 실제 운영 계정의 protected history 응답, production PIN 원문, provider 사진 원본, DB 동시성은 이번 통과 범위에 포함하지 않는다.

대표 PNG:

- `QA/screenshots/live-maid-cleaning-history-390.png`
- `QA/screenshots/live-admin-work-history-1440.png`

## 2026-09-20 · 객실별 예약 현황 버튼 통합

객실 카드와 목록의 예약 행동을 `예약 현황`으로 통일했다. 운영 상태 버튼은 기존 위치·문구·기능을 그대로 유지했다. Browser 플러그인이 제공되지 않아 번들 Playwright의 Chromium 151.0.7922.34로 검증했다.

| 실제 확인 범위 | 결과 |
| --- | --- |
| 객실 예약 버튼 | 통과 · 예약 없음은 `예약 현황`, 활성 예약은 `예약 현황 · N건` |
| 객실별 서버 조회 | 통과 · 클릭 시 `GET /v1/reservations?roomId={roomId}`, 고객명 없는 목록 projection 사용 |
| 여러 예약 | 통과 · 현재·미래 활성 예약 2건을 한 목록에 표시하고 각 행에서 기존 예약 상세·변경으로 이동 |
| 예약 없는 객실 | 통과 · 빈 상태를 표시하고 `새 예약 등록`에서 해당 객실을 선택한 기존 등록 화면으로 이동 |
| 예약 가능성 축 | 통과 · 현황 목록은 기록 조회만 수행하고 새 예약은 기존 `intervalBookable` preview를 다시 사용 |
| 운영 상태 버튼 | 통과 · 기존 `운영 상태` 문구·위치·운영 중지 모달 유지 |
| 다른 객실 행동 | 통과 · 청소 상세·전체 상세·PIN 관리 회귀 통과 |
| 반응형·접근성 | 통과 · 360/390/768/1440px 가로 넘침 0건, 주 버튼 최소 44px, Escape 닫기와 접근성 이름 유지 |
| 브라우저 품질 | 통과 · page error·console warning/error·URL/console의 token·PIN·고객명 노출 0건 |

대표 PNG:

- `QA/screenshots/live-room-reservation-status-390.png`
- `QA/screenshots/live-room-reservation-status-1440.png`

예약·청소·주급·컴플레인·Web Push mutation은 모두 로컬 OpenAPI fixture에서 가로챘다. production mutation은 실행하지 않았다.

### 고정 Preview 배포 확인

- PR #158을 `dev`에 squash merge한 뒤 Vercel Preview deployment `dpl_ExVrGS9EK5GyWZCgBk7ykwTMKUqb`를 만들고 고정 origin `https://room-management-system-prod-preview.vercel.app`에 연결했다. Production 승격은 실행하지 않았다.
- 배포된 HTML은 Vercel Toolbar 주입분을 제외하면 로컬 `WIREFRAME/index.html`과 바이트 단위로 일치하며 SHA-256은 `2b7e719b3c892dd54bfe4d48fc3bcdfa195b178560440f3daf9d01bbb50d3efd`다. runtime은 `mode=live`, `sessionPersistence=session`, `deploymentChannel=preview`, optional cleaning workflow 활성이고 브라우저 publishable key만 포함한다.
- 사용자가 인증한 Chrome의 고정 Preview에서 보호된 객실 121개를 읽기 전용으로 확인했다. 350호 카드에 `예약 현황 · 1건`과 기존 `운영 상태`가 함께 표시됐고, 예약 현황을 열면 서버의 활성 예약 1건과 체크아웃 완료 기록 1건이 고객명 없이 표시됐다.
- 같은 배포 화면을 기본 데스크톱과 390×900에서 확인했다. 390px 문서 `scrollWidth=innerWidth=390`, 모달·목록 잘림 없음, console warning/error 0건이며 닫기 뒤 원래 객실 화면으로 복귀했다.

## 2026-09-20 · 개발자 객실 등록 관리 화면

개발자 내비게이션에 `객실`을 추가하고, 현재 등록 객실 수와 DB 객실 행을 같은 요약에서 비교하도록 구성했다. 이어 네 객실 유형별 기준 인원·최대 인원 입력을 같은 화면에 추가했다. 기존 와이어프레임의 셸·요약 카드·폼·안내 색상과 반응형 규칙을 그대로 사용했다.

| 실제 확인 범위 | 결과 |
| --- | --- |
| 객실 수 현황 | 통과 · developer overview의 `rooms.total` 121실과 database `rowCounts.rooms` 121행 표시·일치 판정 |
| 객실 유형 | 통과 · 스탠다드·프리미어·파셜 오션뷰·패밀리 투룸을 드롭다운으로 선택 |
| 유형별 인원 입력 | 통과 · 네 유형마다 기준 인원·최대 인원 number input과 명시적 label 제공 |
| 인원 규칙 안내 | 통과 · 기준 인원은 초과 인원 표시 기준, 최대 인원은 예약 허용 상한으로 분리 |
| 객실 추가 입력 | 통과 · 숫자 키패드 힌트가 있는 호수 입력, 브라우저 저장소·서버 전송 없음 |
| 객실 삭제 입력 | 통과 · 삭제 대상 호수 입력과 예약·청소·PIN 이력 영향 확인 안내 |
| 변경 API 부재 | 통과 · OpenAPI v0.4.0에 developer용 유형·인원 조회와 인원 변경·객실 생성·비활성화 계약이 없어 세 변경 버튼을 `API 미제공`으로 비활성 표시 |
| 네트워크 안전성 | 통과 · `/v1/room-types`, `/v1/rooms` POST·PUT·PATCH·DELETE 요청 0건, production 읽기·쓰기 0건 |
| 반응형·접근성 | 통과 · 360/390/768/1440px 가로 넘침 0건, 신규 폼 컨트롤 최소 44px, label·키보드 포커스 순서 확인 |
| 브라우저 품질 | 통과 · Chromium 151.0.7922.34, page error·console warning/error 0건 |

Browser 플러그인이 제공되지 않아 `scripts/check-developer-room-management.mjs`를 번들 Playwright로 실행했다. 개발자 역할의 실제 보호된 응답을 사용할 자격 증명이 없어 OpenAPI 형태의 읽기 전용 fixture로 렌더링했으며, 인원 저장·객실 추가·비활성화 성공은 통과로 기록하지 않는다. 필요한 백엔드 endpoint·schema·권한·오류·검증은 `DOCS/25_DEVELOPER_ROOM_CATALOG_CAPACITY_BACKEND_PROMPT.md`에 정리했다.

대표 PNG:

- `QA/screenshots/live-developer-room-management-390.png`
- `QA/screenshots/live-developer-room-management-1440.png`
- `QA/screenshots/live-developer-room-capacity-390.png`

## 2026-09-23 · 새 예약 인원수 1명 고정 회귀

새 예약 화면이 객실 유형 카탈로그를 아직 받지 못했을 때 `1명`을 임시 기본값으로 사용하는 경로를 제거했다. 브라우저 fixture는 처음에 room type 상태를 비워 두고, 예약 상세 또는 신규 등록 과정에서 서버 카탈로그를 다시 불러오는지 검증한다.

| 실제 확인 범위 | 기대 결과 |
| --- | --- |
| 카탈로그 지연 | 예약 화면에서 `GET /v1/room-types`를 다시 호출하고 기본 2명·최대 3명을 표시 |
| 카탈로그 실패 | 1명으로 조용히 고정하지 않고 `ROOM_TYPE_CAPACITY_UNAVAILABLE`로 입력 차단 |
| 신규 등록 진입 | 첫 기간 preview에는 `guestCount`를 생략하고, 선택 객실 확정 뒤 기본 2명으로 다시 preview |
| 인원 조절 | 2명에서 3명으로 증가 가능, 최대 3명에서 `+` 비활성, 다시 2명으로 감소 가능 |
| 저장 | 제출 직전 preview와 예약 create가 동일한 실제 인원 사용 |
| 회귀 명령 | `RMS_QA_BROWSER_CHANNEL=chrome node scripts/check-reservation-bookability.mjs` |

이 검증의 API mutation은 로컬 fixture가 가로채며 production 예약 데이터는 변경하지 않는다.

## 2026-09-24 · 업무관리자 간편예약 응답성 최적화

Browser 플러그인이 제공되지 않아 번들 Playwright Chromium 151.0.7922.34와 지연을 넣은 OpenAPI 로컬 fixture로 검증했다. production 업무 데이터와 mutation은 사용하지 않았다.

| 실제 확인 범위 | 결과 |
| --- | --- |
| 첫 진입 | 통과 · 객실·객실 유형·현재 29일 예약을 각각 1회 조회 |
| 기간 이동 선렌더 | 통과 · 다음 7일 클릭 직후 기존 표 유지, 전체 로딩 화면 없음, 새 범위 GET 1회 |
| 범위 캐시 | 통과 · 이미 본 이전 29일 범위 복귀 시 예약 GET 0건 |
| 등록 폼 | 통과 · 지연 fixture 응답 전 폼 표시, 매번 객실 GET 제거, 초기 bookability 1회 |
| 연속 조작 | 통과 · 인원 2→3→4 연속 클릭을 마지막 preview 1회로 합침 |
| 동일 조건 | 통과 · 4→3→4 복귀 시 10초 메모리 캐시로 preview 0건 |
| 서버 정본 | 통과 · 제출 직전 강제 preview와 `intervalBookable`·`roomStateVersion` 검증 유지 |
| 낙관적 표시 | 통과 · create 응답 전 점선 `저장 중`, 성공 응답 뒤 서버 예약 ID·version projection으로 교체 |
| 실패 복구 | 통과 · cancel `STALE_VERSION`에서 임시 상태를 되돌리고 단건·목록·객실·현재 범위를 재조회한 뒤 사용자 재확인 |
| 보안 | 통과 · 고객명은 범위·bookability 캐시와 URL·로그·웹 저장소에 미포함 |
| 반응형·콘솔 | 통과 · 390·1440px 가로 넘침 0건, page error·console warning/error 0건 |

회귀 명령:

- `node scripts/check-live-performance.mjs`
- `node scripts/check-reservation-bookability.mjs`
- `node scripts/check-cleaning-workflow.mjs`

대표 PNG:

- `QA/screenshots/admin-quick-booking-optimistic-390.png`

## 2026-09-26 · 운영 청소 구역 사진 UI 일치·3장 상한

와이어프레임과 운영 메이드 청소 상세의 사진 구성을 `구역명 · N/3장 → 항목명·설명 → 썸네일·개별 삭제 → 촬영/갤러리`로 통일했다. 기존 10장 상한은 현재 사용자 결정에 따라 와이어프레임과 운영 화면 모두 3장으로 낮췄다. Browser 플러그인이 제공되지 않아 번들 Playwright Chromium 151.0.7922.34로 검증했으며 운영 mutation은 실행하지 않았다.

| 실제 확인 범위 | 결과 |
| --- | --- |
| 와이어프레임 상한 | 통과 · 공통 `MAID_ZONE_PHOTO_LIMIT=3`, 모든 현재 구역·기타·특이사항·폭탄방 선택 수가 같은 상한 사용 |
| 운영 구역 구조 | 통과 · 서버 슬롯을 객실 유형의 기존 구역·항목 표시 모델에 투영하고 모든 구역 헤더에 `N/3장` 표시 |
| 컬렉션 추가 | 통과 · 서버 `maxPhotos: 10` fixture에서 갤러리 4장 선택 시 POST 3회만 실행하고 네 번째 파일 제외 |
| 사진 미리보기 | 통과 · 권한이 있는 현재 attempt 사진만 `GET /v1/photos/{photoId}/content`로 읽어 탭 메모리의 blob URL로 표시 |
| 개별 삭제 | 통과 · 사진 항목별 DELETE에 assignment revision·collection revision·item revision·Idempotency-Key 사용, 성공 후 서버 슬롯 재조회 |
| 삭제 후 재추가 | 통과 · 3/3에서 추가 버튼 잠김, 한 장 삭제 후 2/3과 버튼 활성 복원, 카메라 WebP 한 장 재추가 후 3/3 |
| 모달 복귀 | 통과 · 사진 3장 표시 중 알림함을 열고 닫은 뒤 재렌더해도 기존 blob 미리보기를 재사용하고 중복 content GET을 생성하지 않음 |
| 일반 슬롯 계약 부재 | 통과 · 현재 서버 `maxPhotos: 1` 슬롯은 기존 한 장 교체를 유지하고 `추가 촬영·사진 삭제 API 미제공` 표시 |
| 반응형·접근성 | 통과 · 360/390/768/1440px 가로 넘침 0건, 촬영·갤러리·삭제 컨트롤 44px 이상, 파일 입력 접근성 이름 유지 |
| 브라우저 품질 | 통과 · page error·console warning/error 0건, token·PIN·고객명 URL/console 노출 0건 |
| 운영 CORS DELETE | 차단 · 운영 preflight의 `Access-Control-Allow-Methods` 에 `DELETE` 가 없어 실제 브라우저 개별 삭제는 아직 검수 통과로 표시할 수 없음 |

대표 PNG:

- `QA/screenshots/live-maid-section-photos-390.png`

현재 OpenAPI v0.5.1의 다중 업로드·삭제는 `extra-proof` 슬롯에만 허용되고 일반 구역은 `maxPhotos: 1`이다. 따라서 이번 프런트는 지원 슬롯에서 3장·삭제를 실제 연결하고, 일반 구역에는 성공을 가장하지 않고 API 미제공 상태를 노출한다. 다만 현재 운영 CORS가 `DELETE`를 허용하지 않으므로 로컬 fixture에서 개별 삭제 계약을 통과했어도 운영 브라우저 삭제는 백엔드 배포 전까지 차단 상태다. 모든 구역의 실제 3장·삭제 활성화는 백엔드 계약 변경 후 서버가 해당 슬롯을 컬렉션으로 내려주고 CORS에 `DELETE`를 포함할 때 완성된다. 백엔드 추적 이슈는 `wrongstory/room-management-system-backend#303`이다.

## 2026-09-26 · 전체 제출 검수 사진 URL 수명주기

관리자 청소 상세의 전체 제출 검수 사진이 깨진 원인은 사진 API가 아니라 프런트의 blob URL 조기 폐기였다. 검수 상세를 열면서 만든 URL을 일반 모달 정리 함수가 즉시 폐기하던 결합을 제거하고, 검수 상세 이탈·탭 이동·세션 종료 경계에서만 폐기하도록 수정했다.

| 실제 확인 범위 | 결과 |
| --- | --- |
| 사진 content 응답 | 통과 · 유효한 PNG fixture 2장을 `GET /v1/photos/{photoId}/content`로 로드 |
| 실제 렌더 | 통과 · 두 이미지 모두 `complete=true`, `naturalWidth/naturalHeight > 0` |
| 일반 모달 간섭 | 통과 · 검수 상세에서 알림함을 열고 닫아도 blob URL 2개 유지, content GET 추가 0건 |
| 상세 이탈 정리 | 통과 · 기존 뒤로가기·청소 탭 이동 경계에서 inspection detail과 blob URL 정리 유지 |
| 세션 정리 | 통과 · 로그아웃·인증 전환 경계에서 inspection blob URL 명시 폐기 |
| 오류·민감정보 | 통과 · page error·console warning/error 0건, token·사진 원문 로그 노출 0건 |

회귀 명령:

- `node scripts/check-workspace.mjs`
- `RMS_QA_BROWSER_CHANNEL=chrome node scripts/check-cleaning-workflow.mjs`

대표 PNG:

- `QA/screenshots/live-wireframe-inspection-detail-1440.png`

## 2026-09-28 · 운영 개편 1차: 이동·확정 주급·사진 확대

Browser 플러그인이 제공되지 않아 번들 Playwright Chromium으로 검증했다. 아래 API는 모두 로컬 fixture로 가로챘으며 실제 운영 계정·사진·지급·예약은 변경하지 않았다. 일반 사진 1~20장 입력과 최근 7일 과거 사진 조회의 완료 기록이 아니다.

| 실제 확인 범위 | 결과 |
| --- | --- |
| 홈 목적지 | 통과 · 이전에 내일 배정을 열었어도 검수 보기는 검수 탭, 청소 배정은 오늘 배정 탭으로 이동 |
| 직접 링크 | 통과 · 화면·하위 탭 query 복원, 메이드의 관리자 검수 URL 직접 접근은 본인 업무로 제한 |
| 브라우저 기록 | 통과 · 홈/청소 탭/주급 주차/주급 상세/검수 상세의 Back·Forward, 확대 창 Back·Escape |
| 사진 | 통과 · 클릭 확대·다음 사진, 실제 img naturalWidth 확인, 일반 모달을 닫을 때 중복 content GET과 blob 조기 폐기 없음 |
| 민감정보 | 통과 · live history에 모달 HTML·blob URL·인증 토큰 없음. PIN/고객명 URL·console 회귀 검사 유지 |
| 주급 조회 | 통과 · 이번 주 40,000원/직전 주 28,000원 fixture, 현재 주차 지급 잠금, 늦게 도착한 이전 주 응답 무시, 금액 누락을 0원으로 위장하지 않음 |
| 기존 운영 기능 | 통과 · 로컬 fixture의 지급 시작/외부 송금 결과/정정/컴플레인/배정/업로드/검수 승인·반려 회귀 |
| 반응형·키보드 | 통과 · 360/390/768/1440px 가로 넘침 없음, 확대 모달 Tab 포커스 유지, 주차 버튼 44px 이상 |
| 브라우저 품질 | 통과 · 신규 회귀에서 page error·console warning/error 0건 |
| 실제 설치 앱 | 미검증 · iOS/Android 설치 앱의 물리 뒤로가기·OS 종료 동작은 실기기 검수 필요 |
| 운영 API preflight | 차단 · `node scripts/check-api-integration.mjs`에서 운영 publishable key 검증은 통과했지만 `CORS 허용 method가 없습니다: DELETE`로 실패. 운영 삭제 검수 완료로 표시하지 않음 |
| 새 업로드·과거 조회 | 미완료 · 일반 1~20장 입력/제출, 미제출 작업 전환, 메이드 과거 사진 상세는 백엔드 계약 변경 후 후속 구현 |

비교 기준은 같은 관리자 주급 화면의 `admin-payroll-per-maid-toggle-390.png`와 새 운영 화면이다. 탭, 주급 합계, 주차 선택, 메이드별 카드, 산출 보기의 위치를 대조했다. fixture 날짜·금액은 다르며 예상/검수 대기 금액과 기존 지급 스위치까지 와이어프레임과 완전히 일치했다고 기록하지 않는다. 주급의 API 미제공 항목과 전체 UI 대조는 후속 범위에 남는다.

회귀 명령:

- `node scripts/check-live-navigation.mjs`
- `node scripts/check-operational-api.mjs`
- `node scripts/check-cleaning-workflow.mjs`
- `node scripts/check-workspace.mjs`

대표 PNG (검수 사진은 `QA FIXTURE / NOT A ROOM PHOTO`로 표시한 640×400px 테스트 패턴이며 실제 청소 사진이 아님):

- `QA/screenshots/live-inspection-gallery-390.png`
- `QA/screenshots/live-inspection-gallery-1440.png`
- `QA/screenshots/live-inspection-photo-viewer-390.png`
- `QA/screenshots/live-weekly-payroll-current-390.png`
- `QA/screenshots/live-weekly-payroll-current-1440.png`

## 2026-09-28 · 운영 개편 2차: 일반 사진·별도 증빙·이력·예상 주급

앞선 1차의 미완료 사진/API 항목을 구현했다. 아래는 로컬 API fixture와 Chromium Playwright 검사이며 운영 계정 mutation 성공으로 간주하지 않는다. Browser 플러그인이 없어 Playwright를 사용했다.

| 실제 확인 범위 | 결과 |
| --- | --- |
| 사진 수 | 통과 · 0장 제출 차단, 1장 가능, 모바일 갤러리 20장 한 번 선택, 기존 7장에 13장 추가, 남은 수량 초과 선택 거부, 삭제 후 추가 가능 |
| 업로드 실패 | 통과 · 3장 중 1장 성공 후 503 시 실제 사진 재조회, 동일 요청 키로 결과 확인 후 최신 revision 재조회, 개별 삭제·다시 추가. 업로드 중 진행 장수 표시 |
| 작성 메모 | 통과 · 사진 추가·삭제·업로드 오류 후 특이사항 메모 메모리 유지, 등록 성공 시 삭제. 저장소/history에 초안을 기록하지 않음 |
| 별도 증빙 | 통과 · 폭탄방은 bomb-proof만 전송, 특이사항은 issue-proof와 메모만 전송, 일반 필수 사진과 분리 |
| 이력 | 통과 · 메이드 최근 목록에서 읽기 전용 상세, 사진/특이사항 메모, 확대 창 Back과 Escape |
| 주급 | 통과 · 이번 주 확정 40,000원/예상 56,000원/대기 16,000원 fixture, 이전 주·산출 상세 복귀·응답 역전·누락 금액 비조작 |
| 내비게이션 | 통과 · 홈 검수/배정의 목적 하위 탭, 직접 링크 권한, page/modal Back·Forward |
| 기존 기능 | 통과 · 배정/업로드/검수·예약/객실/PIN·급여 명령·컴플레인·Web Push 로컬 회귀 |
| 반응형 | 통과 · 360/390/768/1440px 가로 넘침 없음, 모달 키보드 포커스·접근성 이름·44px 주요 컨트롤 |
| 정적/전체 화면 | 통과 · workspace/PWA/hash, 로컬 관리자 6개·메이드 4개 주 화면, console/page 오류 없음 |
| 한계 | 실제 운영 청소 생성·촬영·검수·송금 및 iOS/Android 카메라/설치 앱 물리 Back은 미실행 |

와이어프레임의 주급 탭/합계/주차/메이드 카드/산출 보기 위치를 유지했다. 일반 사진만 사용자 결정에 따라 구역 카드를 제거했고 폭탄방·특이사항은 별도 유지했다. 과거 제출 화면은 당시 구역 계약을 유지한다. fixture 사진에는 `QA FIXTURE / NOT A ROOM PHOTO`를 표시한다.

검증: `check-workspace.mjs`, `check-cleaning-workflow.mjs`(27개 그룹), `check-live-navigation.mjs`, `check-operational-api.mjs`, 로컬 origin의 `check-deployed-visual.mjs`.

대표 PNG:
- `QA/screenshots/live-flat-cleaning-photos-390.png`
- `QA/screenshots/live-flat-cleaning-photos-1440.png`
- `QA/screenshots/live-history-photos-1440.png`
- `QA/screenshots/live-weekly-payroll-current-390.png`
- `QA/screenshots/live-weekly-payroll-current-1440.png`

## 2026-09-28 · 운영 배포 검증

프런트 `30231a5`와 백엔드 main `5303fd5`/Git `v0.7.0`을 배포했다. 이 절은 앞선 1차의 미완료 API/CORS 상태를 대체하며, 합성 UI 검사와 운영 read-only 검사를 구분한다.

| 실제 확인 범위 | 결과 |
| --- | --- |
| 운영 HTML | 통과 · production alias의 SHA-256 `a7ec94764499ba9a29dd96dbc3728285ddc74b234e9fd92423323f471160c767`가 병합 소스와 일치 |
| 운영 설정 | 통과 · live/production/cleaning enabled, `.env.local`와 사용자 미커밋 PNG는 404, 업로드 dry-run에서도 제외 확인 |
| 운영 API | 통과 · publishable key, health, OpenAPI 0.6.0(131/141), production origin CORS DELETE, 토큰 없는 이력/주급 401/no-store |
| 운영 DB | 통과 · 85번째 migration, 현재 주 payroll 숫자 projection, service-only RPC/private RLS. 미시작 17건 전환, 제출1/사진11 및 16개 테이블 보존 hash 동일 |
| 보안 점검 | 기존 leaked-password 보호 설정 WARN 1건 유지. 이번 migration 관련 추가 WARN/ERROR 없음 |
| 배포 UI | 통과 · 실제 배포 HTML의 관리자 6개/메이드 4개 주 화면, 360/390/768/1440px 가로 넘침·page error·console warning/error 0건. 런타임만 데모로 가로채 고객 업무를 조작하지 않음 |
| live 로그인/PWA | 통과 · 실제 운영 설정의 4개 너비 로그인 화면, 새 브라우저 worker `2026-09-28-1`, 캐시 HTML hash 일치, shell 5개 외 API/사진/runtime config 캐시 없음 |
| 기존 탭 업데이트 | 미완료 · worker 전환 중 자동검사 코드가 중단됨. 새 브라우저 검사를 기존 설치 앱 업데이트 성공으로 간주하지 않음 |
| 실기기/업무 UAT | 미실행 · iOS/Android 갤러리·카메라·설치 앱 물리 Back, 실제 운영 계정의 청소 제출·검수·지급 |

명령: production origin의 `check-api-integration.mjs`, `check-deployed-visual.mjs`; 별도 익명 live 로그인/PWA read-only 검사. 백엔드 feature/release의 application/migration 필수 CI 통과 후 운영 반영. 릴리스 CI의 외부 ECR 이미지 한도는 세 번째 실행에서 정상화됐고 검사 기준이나 고정 이미지는 변경하지 않았다.

대표 PNG:
- `QA/screenshots/deployed-20260928-login-390.png`
- `QA/screenshots/deployed-20260928-login-1440.png`

프런트 컨펌 뒤 남은 화면/API 차이를 기대 동작·재현 방법과 함께 백엔드 이슈로 등록한다. 현재는 이슈를 생성하지 않았다.

## 2026-09-28 홈 내일 배정·API 연결 재점검

검증 흐름: 관리자 홈 → 검수/내일 배정 → 정확한 하위 탭과 Back/Forward, 메이드 관리 → 상세·이력 → 해당 수행자 사진 → 직전 상세, 승인 → 주급 재조회.

- `check-live-navigation.mjs` 통과: 검수/배정 DOM 순서, 내일 URL/serviceDate, 360/390/768/1440px, 키보드·모달 포커스·사진 확대·역할 가드, 검수 cursor, 메이드 상세의 타인 기록 제외, 승인 후 주급 캐시 무효화.
- 주급 새로고침 버튼과 홈 예상액 `expectedAmount` 표시를 포함해 위 검사를 재실행했다.
- `check-cleaning-workflow.mjs` 27그룹, `check-operational-api.mjs` 8그룹, `check-workspace.mjs` 통과. 일반 사진 1~20장, 다중 선택·부분 실패·이력 사진·검수 회귀 유지.
- Browser plugin not available. 로컬 `http://127.0.0.1:4177`에서 bundled Playwright Chromium 151.0.7922.34 사용. 테스트 업무 API는 모두 fixture로 가로채 운영 쓰기 없음.
- 페이지 식별/비어 있지 않은 화면/오류 overlay 없음/console warning·error 없음/overflow 없음/실제 버튼 전이 확인. 대표 PNG를 눈으로 확인했다.
- 운영 읽기 전용 집계: 최근 7일 완료 1건, 검수 대기 0건, 이번 주 확정 수익 0건, 지난주 1건. 빈 검수/이번 주 0원을 API 미동작으로 단정하지 않는다.
- 기존 대기 문구와 실제 API의 차이는 `DOCS/27_PRODUCT_API_IMPLEMENTATION_MATRIX.md`에 F01~F11/B01~B03으로 기록했다. 전부 고쳤다는 뜻이 아니며 프런트 컨펌 전 이슈는 만들지 않았다.
- 실제 로그인 이후 업무 API 전체왕복, 실기기 갤러리/카메라/설치 앱 Back, 운영 승인/반려/송금 결과 기록은 미실행이다.

대표 PNG: `QA/screenshots/live-home-tomorrow-390.png`, `QA/screenshots/live-home-tomorrow-1440.png`, `QA/screenshots/live-maid-detail-history-390.png`, `QA/screenshots/live-weekly-payroll-current-390.png`.

## 2026-10-31 · 객실 점유·일정·청소·운영 제한 분리 (#276)

- 환경: `http://127.0.0.1:4179/index.html`, Playwright Chromium 151.0.7922.34. Browser plugin not available. 운영 API 요청은 합성 fixture로 전부 대체했으며 실제 계정·객실·예약·PIN·사진·업무 데이터를 읽거나 변경하지 않았다.
- 흐름: 관리자 홈 집계 → 객실 조건 선택 → 검색/유형 결합 → 예약 현황·전체 상세 → 뒤로가기 → CSV/XLSX. 기존 카드 구조·PIN 버튼·예약/운영/청소/상세 버튼 목적지를 유지했다.
- 같은 6개 객실 fixture에서 `투숙 중 3 / 공실 3 / 입실 예정 2 / 퇴실 예정 1 / 청소 미완료 4 / 입실 가능 1 / 운영 제한 1`을 확인했다. 한 객실의 투숙·당일 퇴실·다음 입실·퇴실 대기 동시 표시, 운영 제한+검수 대기, 투숙 중 연박 청소를 검사했다. 각 축의 객실 ID 중복 집계는 없다.
- 청소 단계: 퇴실 대기·청소 대기·청소 중·업로드 대기·검수 대기·재청소, 최종 승인/취소, 교체 revision, 여러 target, 이전 날짜 활성 의무를 검사했다. 데모의 투숙 중 추가 청소도 현장 완료→업로드→검수→재청소 동안 남고 승인 후 해제된다. 운영/촛불 제한은 점유를 미확정으로 바꾸지 않는다.
- API 실패: 확인된 청소 객실은 계속 보이고 전체 수는 확인 필요로 표시한다. 미래 미배정 대상·과거 단계 미제공을 0건으로 채우지 않는다. 날짜 변경·세션 종료 후 지연 응답이 이전 화면을 복원하지 않는다.
- 제거 확인: 예약 있음/퇴실점검 필터 없음, 옛 필터는 전체로 복원, 카드 표시 override 입력·명령 없음. 기존 override가 READY여도 실제 운영 제한·청소 미완료를 유지한다.
- 360/390/768/1440px에서 문서 제목·본문·오류 overlay 없음·가로 넘침 없음·44px 컨트롤·접근성 이름·키보드 Enter/Tab/Escape·모달 포커스·브라우저 Back·카드 목적지를 통과했다. 앱 console warning/error 및 page exception 0건.
- 넓은 회귀: 관리자/메이드 41개 화면·모달을 360/390/768/1024/1280/1440px에서 확인했다. 첫 실행의 메이드 재로그인 대기 timeout은 진단을 추가한 동일 시나리오 재실행에서 통과했고 앱 예외는 발견되지 않았다.
- 운영 상태 편집: 실제 이슈 생성/해결, 운영 중지/해제, 403·409 입력 유지, 503 동일 키/본문 재시도, 닫힌 모달의 늦은 응답, 메이드 접근 거부를 통과했다. 화면 표시만 바꾸는 명령은 발생하지 않는다.
- 예약 등록/수정/취소 후 목록·상세 동기화, 과거/미래 CSV/XLSX 내용 일치, 내보내기 최신 조회·검색·유형·조건·중복 요청·날짜/역할/세션 경합, 예약 인원/연박 배지, 퇴실 경계·KST·종료일 미정 회귀를 통과했다.
- 정적 검사와 API 계약 검사/생성 타입/비호환 diff 검사를 통과했다. 최종 감사 원문은 변경하지 않았다.

검증 명령:

- `node scripts/check-room-state-axes.mjs`
- `node scripts/check-checkout-due.mjs`
- `node scripts/check-room-export.mjs`
- `node scripts/check-room-reservation-badges.mjs`
- `node scripts/check-reservation-card-refresh.mjs`
- `node scripts/check-live-connections.mjs`
- `node scripts/check-responsive-ui.mjs` (진단 재실행은 같은 시나리오의 임시 사본)
- `node scripts/check-workspace.mjs`
- `npm run contract:check`, `npm run contract:test-diff`, `CONTRACT_BASE_REF=origin/dev npm run contract:diff`

대표 PNG: `QA/screenshots/room-state-axes-{before,after}-{390,1440}.png`, `room-state-axes-filtered-{390,1440}.png`, `room-state-axes-turnover-{390,1440}.png`, `room-state-axes-home-{390,1440}.png`. Before는 dev `c763ac9`의 동일 역할·날짜·fixture·뷰포트다. 의도한 차이는 독립 집계·보조 상태·다음 입실·조건 그룹이며 기존 카드·버튼·내비게이션 구조는 유지했다.

한계: 실기기 Safari/카메라/도어락·실제 운영 로그인과 업무 변경·서버 동시 트랜잭션은 이번 UI 검사 범위가 아니다. 오늘·내일 외 미배정 청소 대상과 과거 상세 단계는 API 계약 한계로 확인 필요 안내를 유지한다.

## 2026-10-31 · 투숙 객실 PIN 미설정의 운영 제한 오분류 수정

- 운영 화면 읽기 확인: 332·211·455호에는 PIN 미설정만 제한 사유로 중복 표시됐다. 211·455호는 10/31 퇴실 예정, 332호는 11/3 퇴실 예정이었다. 실제 예약·PIN·업무 데이터는 변경하지 않았다.
- 원인: `readinessReasonCodes`의 청소 외 사유를 전부 운영 제한으로 올려 이미 투숙 중인 객실의 `PIN_UNCONFIGURED`까지 제한으로 분류했다. 투숙 중 PIN 미설정만 제외하고 같은 사유 목록으로 카드·집계·필터·내보내기를 계산한다. PIN 경고·조회 잠금, 실제 `allocationBlocked`, 촛불·운영 중지·이슈·기준정보 미확인·PIN 불일치와 공실/점유 미확정 준비 판정은 유지한다.
- 재현: 합성 API의 3개 투숙 객실에 PIN 미설정을 넣었을 때 수정 전 운영 제한 4개(실제 중지 1+잘못 분류한 3), 수정 후 1개. 별도 332·211·455호 합성 화면은 운영 제한 3→0, 332 투숙 중, 211·455 청소 미완료/퇴실 대기로 확인했다.
- 환경: `http://127.0.0.1:4181`, Playwright Chromium 151.0.7922.34. Browser plugin not available. 운영 화면 원인 확인은 연결된 Chrome에서 읽기만 했고 자동 회귀의 API는 모두 fixture다.
- `check-room-state-axes.mjs`: 360/390/768/1440px의 페이지 식별·내용·오류 overlay 없음·가로 넘침 없음·44px/접근성 이름·Enter/Tab/Escape·모달 포커스와 복귀·Back·예약/상세 목적지 통과. PIN 경고 한 번 표시·보기 잠금, 투숙/퇴실/청소/운영 집계와 필터, 실제 차단 유지, 누락값·API 실패·날짜/세션 경합 통과. 앱 console warning/error·page exception 0건.
- `check-room-export.mjs`: CSV/XLSX 조회·필터·전체 셀 일치·민감정보 제외·조회 실패/경합·4개 폭·포커스/Back 회귀 통과. `node scripts/check-workspace.mjs` 통과.
- 같은 날짜·역할·합성 fixture·390/1440px의 수정 전후 PNG를 눈으로 비교했다. 상태와 PIN 경고 중복만 달라지고 기존 카드·버튼·목적지는 유지된다. 대표 PNG: `QA/screenshots/occupied-pin-{before,after}-{390,1440}.png`.
- 한계: 실기기 Safari/Android·도어락·운영 PIN 변경·예약 변경·청소 수행은 미실행. API 응답과 업무 권한을 변경하지 않았다. 운영 반영은 릴리스 배포 신원과 별도로 확인한다.

## 2026-11-02 · 촛불 경고·객실 이슈 가시성

- 환경: `http://127.0.0.1:4183/index.html`, Playwright Chromium 151.0.7922.34, 360/390/768/1440px, 브라우저 America/New_York·표시 KST. Browser plugin not available. 기존 로컬 Playwright Core와 설치된 Chromium을 임시 실행 어댑터로 사용했으며 저장소 의존성은 변경하지 않았다. 모든 업무 API는 합성 응답이고 실제 운영 데이터는 읽거나 변경하지 않았다.
- 흐름: 객실 카드 → 운영 상태 → 목록 첫 항목의 촛불 수량·회수 필요·입실 차단 확인 → 회수 기록 → 기존 현재 물리 수량·현장 확인 → 저장 → 객실 상태 재조회. 기존 예약·전체 상세·이슈 해결·운영 중지 버튼 목적을 유지했다.
- 동일 역할·날짜·fixture·390/1440px의 dev `39291d6` 전후 PNG를 직접 비교했다. 수정 전에는 모든 보조 배지가 같은 붉은색이고 촛불은 목록에 없었다. 수정 후에는 촛불을 황금색과 아이콘으로, 다른 차단을 붉은색·경고 아이콘으로 구분하고 목록을 입력 폼 위에 표시한다. 공실·청소 배지도 각각 중립색·주황색으로 구분한다.
- 임시 Playwright 시나리오: 촛불만 있는 512호, 촛불+파손 753호, 0개/1개/2개, 부분 회수·전체 회수, 다른 파손이 남은 경우 운영 제한 유지, 현장 미확인 감소 요청 0건, 확인 후 실제 `/candles` 명령·최신 version·idempotency key, 409 후 최신 수량 유지, 조회 중/실패를 이슈 없음으로 표시하지 않음, 재조회, 메이드 직접 진입 차단을 통과했다. 촛불 표시를 위해 이슈나 운영 중지 생성 요청은 보내지 않는다.
- 페이지 URL·제목·본문, 오류 overlay 없음, 4개 너비의 가로 넘침 없음, 주요 버튼 44×44px 이상·접근성 이름, Enter·Tab/Shift+Tab 포커스 트랩, Escape·브라우저 Back·객실 운영 버튼 초점 복귀를 통과했다. 앱 console warning/error·page exception·예상 밖 API 요청 0건.
- `scripts/check-live-connections.mjs` 전체 회귀: 실제 이슈 생성/해결·운영 중지/해제·예정 중지, 403/409 입력 유지, 503 동일 요청 재시도, 늦은 조회·권한, 예약/상세 목적지와 4개 너비 검사 통과. `scripts/check-room-state-axes.mjs`: 점유·일정·청소·운영 제한의 독립 집계/필터, PIN 경고, 날짜/세션 경합·부분 조회 실패 회귀 통과. 기존 스크린샷을 덮지 않도록 두 스크립트의 임시 사본에서 증거 출력 위치만 바꿨다.
- 정적 검증: `node scripts/check-workspace.mjs`, `npm run contract:check`, `npm run contract:test-diff`, `CONTRACT_BASE_REF=origin/dev npm run contract:diff`, `git diff --check` 통과. 최종 UX 감사 원문 해시는 유지했다.
- 대표 PNG: `QA/screenshots/candle-issues-before-390.png`, `QA/screenshots/candle-issues-after-390.png`, `QA/screenshots/candle-issues-before-1440.png`, `QA/screenshots/candle-issues-after-1440.png`.
- 한계: 실제 촛불 회수·운영 쓰기·실기기 Safari/Android·서버 동시성은 검사하지 않았다. 촛불 수량 기록·현장 확인·기존 API 계약과 권한은 그대로 사용한다. 기존 데모 전용 운영 중지 폼의 정보 구조는 변경하지 않았다.

## 2026-11-02 이번 주 근무가능일 변경 승인

- 사용자 결정: 메이드도 이번 주를 수정 요청할 수 있으며 관리자 승인 후 반영. 다음 주 직접 제출은 유지한다. 정본 `DOCS/16_WEEKLY_AVAILABILITY_ASSIGNMENT_POLICY.md`에 반영했으며 FINAL_UX_AUDIT 원문은 변경하지 않았다.
- 화면: 메이드 근무 일정과 관리자 주간 근무표의 이번 주/다음 주 선택, 오늘·이후 날짜 수정, 사유 선택, 승인 대기, 현재/요청 비교, 승인·반려. 데모와 live adapter 모두 구현했다. 기존 메이드 상세·이력과 뒤로가기 목적 화면을 유지한다.
- 검증 환경: Browser plugin not available. 기존 Playwright Chromium 151을 사용했으며 모든 API 쓰기는 합성 fixture로 가로챘다. 운영 계정·업무는 변경하지 않았다.
- `node scripts/check-availability-approval.mjs` PASS: 다음 주 제출, 이번 주 요청, 대기 중 원본 보존, 중복 요청/메이드 승인 차단, 반려 후 기존 값, 승인 후 새 값, 배정 충돌 응답 시 원본 보존, 미제출 sourceVersion 0 요청·승인, 데모 승인·반려, 관리자 상세 버튼·뒤로가기, 키보드·모달 포커스와 Escape, 콘솔 warning/error 0. 360/390/768/1440px 가로 넘침·44px 버튼·접근성 이름 확인.
- 기존 `check-responsive-ui.mjs`의 화면 흐름을 임시 실행본으로 검증: 41개 화면/모달 × 360/390/768/1024/1280/1440px PASS. 관리자/메이드 내비게이션, 객실·예약·청소·주급·알림, 모달 버튼 정렬, 브라우저 Back·트리거 포커스, 콘솔 및 외부 업무 요청 0. 이 회귀 실행이 갱신한 기존 사진 PNG는 원래대로 복원했다.
- `node scripts/check-workspace.mjs`, `npm run contract:check` PASS. 기존 배포 OpenAPI snapshot은 그대로 유지하고 신규 nullable source/최초 요청 계약은 백엔드 PR에서 별도로 관리한다.
- 같은 역할·시나리오·390/1440px의 기존 다음 주 화면과 변경 화면을 비교했다. 기존 카드와 제출/상세 목적을 유지하고 주차 선택·승인 정보를 추가했다. 대표 PNG: `QA/screenshots/availability-before-maid-next-390.png`, `availability-maid-next-390.png`, `availability-maid-current-390.png`, `availability-maid-pending-390.png`, `availability-admin-current-390.png`, `availability-demo-admin-current-390.png` (같은 접두사의 1440px도 보존).
- 서버 의존성: [백엔드 PR #556](https://github.com/wrongstory/room-management-system-backend/pull/556). 이번 주 직접 submit 차단, 미제출자의 sourceVersion 0, 승인 시 주차·지난 날짜 재검증은 후속 migration이 필요하다. 기존 배포 API의 관리자 승인 흐름과 새 서버 계약을 혼동하지 않는다. 새 UI가 보인다는 이유로 서버의 승인 우회 차단이나 최초 요청이 이미 운영 반영됐다고 간주하지 않는다.
- 한계: Full DB NOT RUN. 백엔드 AGENTS.md에 따라 migration 적용/DB reset·release는 별도 승인 전 실행하지 않았다. 운영 배포·실기기·실제 동시 DB 경합은 미확인이다. 백엔드 단위 테스트 5,847개, availability Edge 33개와 development manifest는 통과했으며 CI/PR 상태를 최종 인계에서 별도로 확인한다.
- PR 통합 검증: `dev`의 객실 작업 메모·운영 상태·촛불 변경을 보존해 병합했고, 충돌은 SHA/캐시 버전 메타데이터에서 해결했다. 통합 HTML에 workspace/contract 검사와 가능일 승인 브라우저 시나리오를 다시 실행해 통과했다. 작업 메모 전용 회귀도 4개 너비, 생략/삭제, 통보 전후, 400/409, 응답 유실 재시도, 권한·잠금·Back·포커스·민감값 비영속까지 PASS다. 다른 작업의 대표 PNG는 변경하지 않았다.

## 2026-11-02 이번 주 승인 요청 릴리스 계약 준비

- 프런트 PR302는 운영 main 위에 이번 주 승인 요청 UI와 서비스워커 `2026-11-02-5`를 준비한 draft다. 운영 반영 증거가 아니다.
- 백엔드 PR557의 로컬 후보 `68990a876ef3`에서 OpenAPI를 추출했다. 최초 요청의 `availabilityVersionId=null`/`sourceVersion=0`, 요청·결정 CAS0, 메이드 요청/관리자 결정 권한과 필수 멱등 키를 계약 검사로 확인한다.
- `AVAILABILITY_APPROVAL_REQUIRED`가 기존 공통 오류 enum에 한 개 추가된다. 동일 enum을 참조하는1,061개 오류 응답과 최초 요청 응답6개 차이를 정확한 이전·이후 snapshot 해시에만 한정해 기록했다. 일반 breaking diff 기준은 유지한다. 기존 운영 API의 선택적 `floorDistance` 응답도 snapshot에 동기화했다.
- 신규 계약은 배포 전 소스 후보이며, 운영 배포 후 실제 OpenAPI·main SHA·API 버전·migration 개수로 provenance를 갱신해야 한다. backend의 추가 검증 승인과 성공 증거 전에는 이 draft를 운영 배포하지 않는다.

## 2026-11-03 이번 주 승인 기능의 통합 릴리스 검증 확인

- 정책 재확인: 메이드가 이번 주 변경을 요청해도 즉시 반영하지 않는다. 관리자 승인 후 새 가능일을 반영하며, 승인 대기·반려 상태에서는 기존 가능일을 유지한다. 다음 주 직접 제출은 기존 계약이다.
- 백엔드 [PR553](https://github.com/wrongstory/room-management-system-backend/pull/553)이 main `a5b3e27124d0001b13f0727a6f2dc7be9fbff490`에 병합됐다. 이번 기능의 서비스·라우트·Edge 구현, 두 migration, 주간 가능일 SQL, SQL include 보완과 경합 fixture는 로컬 hotfix 후보 `416a624`와 원문이 같다. 프런트 후보와 main의 가능일 5개 경로 및 공통 오류 enum을 제외한 참조 계약 9개도 동일하며 `AVAILABILITY_APPROVAL_REQUIRED`를 포함한다. 전체 계약은 후보154경로와 main161경로로 다르므로 후보 snapshot을 main·운영 계약으로 재표기하지 않는다.
- 통합 입력의 실제 [Full DB run41486433759](https://github.com/wrongstory/room-management-system-backend/actions/runs/41486433759)에서 fresh/upgrade/SQL/동시 요청/정리와 proof `36ab189dcf8dbbd84d0a68007c919c47c03173d2ca47f061c516ac4d6dfb4865` 성공을 GitHub step으로 확인했다. [main run41511733992](https://github.com/wrongstory/room-management-system-backend/actions/runs/41511733992)는 application/migration PASS이고 동일 PR·입력 증거를 재사용했다. 이는 이전 hotfix 실패를 PASS로 바꾸거나 다른 입력에 proof를 재사용한 것이 아니다.
- 통합 릴리스가 기능과 수정본을 포함하므로 PR557 hotfix의 추가 push·전체 DB 재실행은 하지 않았다. 이번에 승인받은 추가 실행은 0회이며, 이전 실패 두 번은 그대로 실패 기록이다. 새로운 입력에 사용할 포괄 실행 권한으로 넘기지 않는다.
- 운영 읽기 확인: migration history124건, API55 ACTIVE, health200/ok, 공개 OpenAPI154경로이며 새 승인 필요 오류는 아직 없다. 운영 DB/API는 이번 기능의 배포 완료 상태가 아니다. 통합 릴리스의 운영 이력 대조·정확 적용 목록 확정과 승인된 배포가 먼저 필요하다. 기존 두 migration만의 hotfix 계획을 통합 릴리스 전체 적용으로 확대하지 않았다.
- 프런트 PR302는 배포 후보 draft로 유지한다. 백엔드 운영 배포 후 실제 계약/provenance를 갱신하고 프런트 보호 병합·배포·운영 smoke를 이어가야 한다. 이번 확인은 소스·CI·운영 읽기만 수행했으며 UI·업무 데이터·DB·API·Vercel 배포를 변경하지 않았다. 기존 합성 UI 회귀와 실기기/실사용 미확인 한계는 위 기록을 따른다.

## 2026-11-06 이번 주 승인 기능 운영 배포 사전 확인

- 사용자에게 백엔드 배포 완료와 PR 병합·프런트 운영 배포 지시를 받았다. 읽기 확인에서 운영 API57 ACTIVE, history150건과 `current_week_availability_approval`/`availability_guard_unused_parameter` 적용을 확인했다. DB 적용·reset·백엔드 배포는 이번 작업에서 실행하지 않았다.
- 운영 OpenAPI161경로/174operation은 backend main `00668f84e572efb9657ab42b3fed0e0bc83e1320`의 명세와 서버 URL 외에 동일하다. 공개 명세를 가져와 서버를 `.`으로 정규화하고 snapshot·TypeScript·청소 타입·source provenance를 갱신했다.
- 계약 목록은161/174, CAS36, cursor20으로 대조했다. 새 READY 미리보기의 멱등 키 예외와 고정 메모/타입 단가 CAS 두 개를 정확한 operation ID로 검사한다. 기존 ErrorCode 보존 및14개 추가, 감사/객실 이벤트의 `room.ready_corrected` 추가 두 곳, 최초 가능일 요청 nullable ID/version0 여섯 변경을 검토했다. 이벤트 표시의 기존 escaped 값/객실 상태 변경 fallback을 확인했고 일반 breaking 검사 기준은 유지했다.
- `contract:check`, `contract:test-diff`, main 대비 `contract:diff` PASS. 정확한 이전·이후 snapshot 해시의1069개 변경만 검토 기록으로 묶었다. workspace·PWA·diff 검사 PASS.
- Browser plugin not available: 기존 Playwright로 가능일 회귀를 실행했다. 이번 주 변경 요청·대기 중 기존 값 보존·승인·반려·최초 제출·중복 방지·메이드 승인 차단·충돌·다음 주 직접 제출·360/390/768/1440px·뒤로가기·키보드·모달·콘솔 PASS. 모바일 메이드 대기 화면과 관리자 현재/요청 비교·승인/반려 화면도 시각 확인했다. API는 합성 응답이며 실제 업무 데이터는 변경하지 않았다. UI 원문은 이전에 검증한 후보와 동일하고 기존 대표 PNG를 보존했다.
- 운영 Vercel은 확인 시 main `b2edb126`/SW `2026-11-02-4`였다. 이번 후보 SW `2026-11-02-5`를 main 보호 병합 후 배포한다. 현재 운영 runtime 설정과 featureFlags를 그대로 보존하며 배포 후 HTML/SW/build-info/설정 및 호스팅 화면을 검증한다. 이 사전 확인 기록 자체는 프런트 운영 배포 완료를 뜻하지 않는다. 실제 메이드·관리자 계정의 실사용 승인 UAT는 별도다.

## 2026-11-06 이번 주 승인 기능 운영 배포 완료

- PR302의 필수 api-contract CI42134084957 PASS 후 main `41983a6d8f3328e550eaf03f230c87ae0869a09f`로 squash 병합했다. 미해결 review thread0건을 확인했으며 보호 규칙을 우회하지 않았다.
- 해당 main에서 만든 정적 artifact를 기존 Vercel production 프로젝트에 배포했다. 배포 ID `dpl_9N5pd9thR79823bYMpKoyDAiVttT`, 배포 URL `https://room-management-system-prod-p3kuknli4.vercel.app`, 운영 주소 `https://room-management-system-prod.vercel.app`이다.
- 운영 HTML·SW·build-info·runtime-config bytes가 로컬 artifact와 일치한다. HTML SHA256 `51e5a9962d3fdf0c24ce436d4f371f00c3b947b2035acdb6355c5a7e38a38dd8`, SW `2026-11-02-5`, build-info sourceCommit은 위 main이다. 기존 featureFlags·프로젝트·로그인 저장 방식도 그대로 유지했다.
- 운영 API health200 및 production Origin CORS PASS. Python 로컬 CA 저장소 문제로 최초 urllib 확인은 실패했고, TLS 검증을 끄지 않고 Node fetch로 재확인해 통과했다.
- 배포본 Playwright smoke: 관리자6개/메이드4개 메뉴와360/390/768/1440px의 가로 넘침·페이지 예외·console warning/error0건 PASS. runtime을 데모로 가로채 실제 운영 업무 데이터는 접근·변경하지 않았다. 배포 HTML은 승인 요청/승인/반려 합성 회귀를 통과한 후보와 동일하다. 실제 계정의 승인 실사용 UAT와 실기기 Safari/Android는 미실행이다.
- 개발 정본에도 운영 계약과 이 배포 기록을 반영한다. 이 기록 PR은 UI·운영 설정·배포물을 다시 변경하지 않는다.

## 2026-11-06 · 업무 관리자 청소 가격표 수정 (#303)

- 사용자 최종 선택: 기존 운영 API대로 업무 관리자(`admin`)만 수정한다. 개발자·메이드·비밀번호 변경 전 계정은 버튼과 직접 handler 진입을 차단한다. 실제 가격을 임의 변경하지 않았다.
- 환경: `http://127.0.0.1:4185/index.html`, Playwright Core와 기존 Chromium 151.0.7922.34, 360/390/768/1440px, 브라우저 America/New_York·표시 KST. Browser plugin not available. 저장소 의존성을 추가하지 않고 기존 설치 브라우저를 사용했다.
- 검증 흐름: 관리자 더보기 → 가격표 수정 → 타입별 금액 입력 → 변경 전후/비소급 범위 확인 → 명시 체크 → 가격 저장 → 현재 가격표 재조회. 기존 계정 상태 버튼 목적지와 데모 읽기 전용 가격표도 유지했다.
- `check-cleaning-prices.mjs`: 인상·인하·0원·동일금액·최대값, 빈 값/음수/소수/지수/잘못된 쉼표/범위 초과 거부, 정확한 PUT 본문·CAS·Idempotency-Key, 이중 클릭 단일 명령, 409 이후 입력 보존/최신 가격/새 확인·키, 성공 후 조회 실패와 재시도, 네트워크 응답 소실 뒤 같은 키 재전송, 과거 receipt 뒤 더 최신 GET 가격 표시, 잘못된 receipt와 503 보류, 닫기/재진입 후 같은 요청 결과 확인을 통과했다.
- 400/401/403/404와 비밀번호 변경 필요를 구분하고 서버 오류 message를 그대로 표시하지 않는다. 목록 실패·빈 목록·잘못된 envelope·가격 미제공은 0원과 구분한다. 오프라인 저장 요청 0건, 조회/저장 중 모달 닫기·역할/세션 변경 후 늦은 응답이 이전 화면을 복원하지 않는 것을 확인했다.
- 네 너비에서 URL·제목·의미 있는 본문·오류 overlay 없음, 가로 넘침 없음, 입력/주 버튼 최소 44px·접근성 이름, Enter·Tab/Shift+Tab 포커스 가두기, Escape·브라우저 Back·가격표 버튼 초점 복귀를 통과했다. 앱 console warning/error·page exception·예상 밖 API 요청 0건. API 쓰기는 모두 합성 fixture로 가로챘다.
- 같은 역할·fixture·390/1440px의 변경 전(`e2ba020`) 더보기와 변경 후 더보기/가격표/확인 모달 PNG를 비교했다. 새 가격표 항목만 추가하고 기존 목록 형태·버튼 목적지는 유지했다. 모바일 긴 타입명·본문 스크롤·고정 하단 버튼을 직접 확인했다.
- 기존 `check-live-connections.mjs` 전체 회귀를 출력 경로만 임시 위치로 바꾼 사본으로 실행: 개발자 객실 카탈로그/정원 preview/CAS/추가/비활성, 관리자 운영 이슈/차단/촛불·내보내기·알림·메이드 권한과 네 너비·모달/키보드/Back PASS. 기존 스크린샷은 덮어쓰지 않았다.
- `node scripts/check-workspace.mjs`, `npm run contract:check`, `npm run contract:test-diff`, `CONTRACT_BASE_REF=origin/dev npm run contract:diff`, `git diff --check` PASS. 최종 UX 감사 원문 hash는 유지했다.
- 운영 읽기 전용 확인: 현재 OpenAPI 0.6.0/161 paths의 가격표 GET/PUT과 의존 schema를 `contracts/cleaning-prices.openapi.json`에 발췌해 원문 비교 PASS. 운영 origin PUT preflight 204·정확 origin·PUT 허용, 익명 가격표 조회 401/no-store PASS. 최신 개발 브랜치의 전체 161/174 snapshot과 발췌 내용의 일치도 검사하며, 이 기능의 발췌 검사를 계약 CI에 추가했다.
- 대표 PNG: `QA/screenshots/cleaning-prices-{before,after}-more-{390,1440}.png`, `cleaning-prices-list-{390,1440}.png`, `cleaning-prices-confirm-{390,1440}.png`.
- 한계: 실운영 가격 변경·새 청소 생성에 따른 서버 금액 snapshot/기존 정산 보존의 실데이터 UAT, 실기기 Safari/Android, 서버 DB 동시 트랜잭션은 미실행이다. 운영 계정/가격/청소/정산을 테스트용으로 변경하지 않았다. 프런트 요청이 가격 변경 한 경로만 사용하는 것을 검증했으며 서버 보존 정책은 배포 계약과 별도로 실제 사용자 확인이 필요하다.

## 2026-11-06 · 청소 가격표 운영 배포 완료

- 개발 PR305와 운영 PR306을 각각 필수 API contract CI 통과 후 squash 병합했다. 운영 main은 `0e580ca06567365f0ee1b956ed4a744a767ae262`이며 미해결 review thread는 없었다. main API contract run42136156194와 GitHub Pages run42136156144도 PASS다.
- 기존 Vercel production 프로젝트의 배포 `dpl_AcmL4t34vRAVMwepveLCWL3epgQd`가 Ready이며 `https://room-management-system-prod.vercel.app`에 연결됐다. 배포 URL은 `https://room-management-system-prod-ngy8me3hh.vercel.app`이다.
- 운영 HTML·SW·build-info·runtime-config가 해당 main에서 만든 artifact와 byte 일치한다. HTML SHA256 `22a881cf840cd4dcd97e50fd0c273bc31a91e6afeef61ed4347f990a6eba2ba2`, SW `2026-11-06-1`. 기존 운영 API·featureFlags·local 로그인 저장 정책을 유지했다. 환경 파일·Vercel 로컬 메타데이터·QA 이미지의 운영 URL은 404다.
- 배포본 Playwright smoke: 관리자6개·메이드4개 주요 화면, 360/390/768/1440px 가로 넘침·페이지 예외·console warning/error 0건 PASS. runtime은 데모로 가로채 운영 업무 데이터에 접근하지 않았다.
- 배포 HTML과 로컬 검증본의 일치를 확인한 뒤 같은 가격표 브라우저 시나리오를 배포 origin에서 재실행했다. 인상·인하·0원·범위·CAS·오류·응답 불명확 재시도·역할 차단·키보드·모달·Back·접근성 이름 PASS, 합성 저장20회, 예상 밖 요청·console warning/error·페이지 예외0건. 대표 화면은 위 가격표 PNG와 동일하며 호스팅 재검사 출력은 임시 경로에만 보관했다.
- 운영 OpenAPI 가격표 계약·production PUT preflight·익명 조회401/no-store를 다시 읽기 확인했다. 실제 가격 변경·새 청소 생성·정산 쓰기는 실행하지 않았으며 실기기 Safari/Android와 실제 계정 쓰기 UAT는 위 한계를 유지한다. 이 기록은 문서만 갱신하며 운영 앱을 재배포하지 않는다.

## 2026-11-06 근무 가능일 변경 알림 연결

- 원인: 운영 backend의 요청·결정 명령에 availability 알림 생성이 없었다. 백엔드 PR #592가 요청→관리자, 승인·반려→요청한 메이드의 typed inbox/outbox 및 `availabilityRequest` 링크를 추가한다. 이 프런트 기록만으로 서버 적용·실기기 발송 성공을 주장하지 않는다.
- 알림함을 열 때 최신 목록을 다시 조회하고 앱 복귀 시 알림 배지를 갱신한다. 요청 처리 뒤 관리자 알림의 `resolvedAt`을 확인하여 처리 필요 필터에서 제외한다. 조회 경합과 계정 변경 뒤 늦은 응답을 무시한다.
- 알림 클릭은 서버의 역할·소유권 범위로 요청을 다시 확인한다. 이번 주 대기 요청은 기존 관리자 주간 근무표의 승인 버튼으로 이동한다. 메이드 결정 결과·과거 요청은 해당 요청의 읽기 전용 이력을 표시한다. 다른 메이드의 요청은 차단한다. 알림 모달을 닫은 이력 복원이 끝난 뒤 이동하여 Back과 포커스가 앞 화면으로 되돌아가는 경합을 막았다.
- `scripts/check-availability-approval.mjs` PASS: 기존 승인 정책 회귀 + 관리자 요청/메이드 승인·반려 알림, 처리 완료 필터, 현재 주차 이동·버튼 포커스, 과거 요청·다른 메이드 차단, 360/390/768/1440px·가로 넘침·44px 컨트롤·접근성 이름·키보드·모달·뒤로가기·콘솔. 합성 API만 사용했다.
- 기존 `check-live-connections.mjs` 회귀 PASS: 알림 pagination/대상·날짜·요청·주급 링크, 역할 차단, 객실·카탈로그·취소/주급 등 기존 연결, 네 너비·모달 키보드/Back/포커스. 출력만 임시 경로로 바꾼 사본을 실행해 기존 스크린샷은 보존했다.
- API 계약은 백엔드 `aa87c9713203ba50dcdb8823ce9585824b4183fb` 소스에 고정했다. 기존 6종 링크를 보존하고 새 kind의 두 response enum 확장만 정확한 전후 문서 해시로 검토했다. 운영 배포 전 소스 계약이다.
- 변경 전/후 같은 390px 알림 화면 비교: `QA/screenshots/availability-notification-before-admin-request-390.png` ↔ `QA/screenshots/availability-notification-admin-request-390.png`, `QA/screenshots/availability-notification-before-maid-rejected-390.png` ↔ `QA/screenshots/availability-notification-maid-rejected-390.png`. 기존 모달·필터·카드·관련 화면 버튼 위치를 유지했다. 승인 화면: `QA/screenshots/availability-notification-maid-approved-390.png`.
- Browser plugin unavailable: 기존 Playwright를 사용했다. 실제 운영 계정 요청·승인·반려 쓰기, 기기 push 수신, backend migration 실행은 이 QA에서 하지 않았다.


## 2026-11-06 모든 알림의 PC·휴대폰 푸시 수신

- 범위: 더보기/알림 연결 → 브라우저 허용 안내 → typed push 수신 → 알림 클릭 → 로그인 및 서버의 본인 알림 재조회 → 기존 관련 화면. API가 전송한 원문은 기기 화면에 직접 표시하지 않는다.
- Browser plugin not available: 기존 Playwright 합성 API를 사용했다. `scripts/check-device-push.mjs`는 실제 Chromium IndexedDB에서 동시8회 동일 사건1회 표시,7종 링크, 표시 실패 뒤 재시도,24시간/1000개 상한, ID·시각만 저장, 외부 URL 차단과 기존 창 입력을 재로드하지 않는 클릭을 검증했다. 실제 push provider 호출은0회다.
- `scripts/check-availability-approval.mjs`:360/390/768/1440px, 가로 넘침,44px 컨트롤, 접근성 이름, 모달 포커스·Tab·Escape·뒤로가기, 기존 요청/승인/반려 및 권한 회귀를 확인했다. 푸시 클릭은 서버가 반환한 현재 계정 알림만 열며, 로그인 전 클릭은 메모리에서 기다린 뒤 이어진다.
- 같은 메이드 근무일 화면의390px 권한 안내 전/후를 비교했다. 카드·버튼 위치와 목적 화면은 유지하고 안내 문구만 기기별 연결 방법으로 바꿨다. 대표 PNG: `availability-notification-before-device-push-settings-390.png`, `availability-notification-device-push-settings-390.png`.
- 정적 workspace/PWA·OpenAPI 계약 검사와 기존 전체 연결 회귀(`check-live-connections`)를 통과했다. 서버 정책은63개 알림 family를 push 대상으로 확대하는 별도 백엔드 변경이며, 이 화면 검사만으로 운영 worker/기기 수신 완료를 주장하지 않는다. PC OS 알림 센터·Android/iOS 실제 표시·권한 허용은 실기기 확인 전이다.

## 2026-11-06 엘리베이터 기준 배정·350호 정정

- 흐름: 청소 관리 → 오늘/내일 자동 배정 → 엘리베이터·층 기준 묶음/요금 차이 확인 → 담당 편집 → 기존 저장·통보. 운영 요약 카드에 기존 표와 같은 실제 엘리베이터 값을 표시한다. 값이 없는 기존 통보는 `위치 미기재`로 남긴다.
- 환경: 로컬 `http://127.0.0.1:4177`, Chromium151/Playwright. Browser plugin not available. API fixture의 요청은 전부 가로채 실제 업무 쓰기 0건.
- 통과: 360/390/768/1440px 가로 넘침 없음, 페이지 제목/본문/오류 overlay 없음, 콘솔 warning/error 없음, 기준 툴팁·키보드 Enter/Escape·포커스 복귀, 기존 담당 유지·되돌리기, 추가 모달 뒤로가기.
- 운영 UI fixture 통과: A/C 엘리베이터와 미기재 표시, 요금 차이/목표 충족·초과·0원 카드, 부분 실패 성공 보존·동일 키 재시도·추가 통보, 착수 후 변경 차단, 350호 중복 Preview/수동 배정 차단. 기존 카드/담당 선택/저장 버튼 목적 유지.
- 계산 회귀: 556/639=C와 623=A 분리, 구역별 인원 배분, 요금 목표 유지, 같은 층 우선, 미기재 추정 금지, 기존 중복·고정 담당 방어. 서버 합성 26객실/8명은 구역 혼합0·요금 차이≤30,000·층 이동합≤8을 검증.
- 운영 데이터 정정은 사용자 별도 승인 후 실시: 350호 이전 미배정 target 및 원본 의무만 감사 이력과 함께 취소, 최신 target 전체 행 유지. 재조회한 실제 preview snapshot에 350호1건 확인. 예약/기존 이력/수당/스키마 변경 없음.
- 대표 화면: `QA/screenshots/assignment-elevator-rule-{390,1440}.png`, `assignment-elevator-{390,1440}.png`, `assignment-elevator-live-{390,1440}.png`. 이전 요금 균형 화면과 같은 카드 구조를 비교했다.
- 한계: 실제 메이드 담당 저장·통보는 하지 않았으며 전체 DB/서버·화면 배포는 아직 미실행. 운영 적용 후 별도 결과를 기록한다.

### 2026-11-06 내일 배정 요금 합계 보정

- 과거 현장 완료(`field_completed/upload_pending/submitted`) 업무가 내일 계획의 합계와 객실 카드에 다시 포함되던 표시 문제를 수정했다. 서버와 같은 날짜·수행 상태 조건으로 계획 목록만 제외하며 원본 배정·통보 이력은 유지한다. 오늘 화면, 진행 중/미시작 작업과 날짜·상태 미제공 항목은 추정하여 제거하지 않는다.
- `check-assignment-planning-day.mjs`와 `check-cleaning-assignment-continuity.mjs` PASS. 과거30,000원 업무 때문에32,000원으로 보이던 합계를 실제 내일 두 업무의2,000원 차이로 표시하고 이력이 남는 것을 검증했다. 기존 부분 실패/동일 키 재시도/통보/착수 차단/350호 중복 방어도 통과했다.
- Chromium151/Playwright, 합성 API만 사용. 360/390/768/1440px 가로 넘침 및 콘솔 warning/error 없음. 대표 PNG: `QA/screenshots/assignment-tomorrow-fee-390.png`, `QA/screenshots/assignment-tomorrow-fee-1440.png`. 기존 카드와 담당 선택·저장 버튼 위치/목적은 유지했다. 서비스워커 `2026-11-06-10`.
- 동일 합성 조건의 수정 전/후390·1440px 비교: `assignment-tomorrow-fee-before-{390,1440}.png` → `assignment-tomorrow-fee-{390,1440}.png`. 이전 main ea291ac는 지난30,000원을 내일 총액에 포함하여32,000원 차이를 표시했고, 수정본은2,000원을 표시했다. 이전 화면은 신규 상태 회귀 assertion을 이전 동작(3행/32,000원)에 맞춘 임시 비교 스크립트로 촬영했다. 구조·버튼 목적과 과거 이력은 보존했다.

### 2026-11-06 엘리베이터 배정 운영 배포 완료

- 화면 PR322/323·324/325, 운영 main `5b005e1f207fa6e58ee9764d139a1733227764a9`, Vercel `dpl_5jU7nsFJ2XvWP78ViH3cRsV3zbyp` READY. 서비스워커 `2026-11-06-10`, index SHA256 `ea290d2b5de5577f4f1993a84bb308c8a08971fdedf327c1d3947e5277a4fc22`. 기존 runtime와 모든 feature flag 유지.
- backend PR610/tag v1.0.5/API62 ACTIVE. 사용자 승인 전체 DB run42163687634 attempt1 PASS(SQL/upgrade/KST clock/경합/cleanup 포함), main run42167968771은 동일 입력의 성공 증거만 재사용했다. 운영 migration0회, 기존152개 유지.
- 배포 index/sw/build-info/runtime4개 byte 일치, health200/OpenAPI161경로·익명 권한401 확인. 익명 실제 로그인 화면·서비스워커5개 shell cache와 runtime 비캐시 확인. 배포 HTML에 demo runtime만 가로챈 관리자6/메이드4 화면, 360/390/768/1440px 넘침·콘솔 오류0 PASS. 실제 계정 업무 쓰기0건.
- 실제 운영 읽기 snapshot의 내일26객실/9명 계산 재생은 엘리베이터 혼합0, 총요금48,000~60,000원(차이12,000원). 556/639/649호는 C,623호는 A 묶음이다. 350호는 정정 뒤 신규 읽기 snapshot과 별도 운영 탭에1건 확인했다.
- 한계: 배포 후 실제 계정 미리보기 클릭은 브라우저 사용과 탭 제어 오류로 확인하지 못했다. 기존 사용자 탭의 저장 전 초안·담당 저장·통보는 변경하지 않았다. 새 화면에서 자동 배정을 다시 실행해야 새 로직이 적용된다. 운영 로그인/토큰을 복사하거나 테스트 fixture로 쓰지 않았다.
- 이 기록과 수정 전 비교 PNG만 dev에 추가한다. 위 운영 배포 commit/HTML을 문서 변경 때문에 다시 배포하지 않는다.

## 2026-12-04 · 청소 자동 배정 추천 방식 (#326)

관리자 오늘·내일 배정 화면에서 근거리·요금 균등·건수 균등 중 선택한 값과 해당 청소일을 `POST /v1/assignments/preview`로 전송한다. 방식 변경은 읽기만 수행한다. 새 결과를 받기 전에 이전 자동 제안을 지우고, 사용자가 입력한 수동 담당·메모는 유지한다. 업무 저장·통보는 기존 확인 경로를 따른다.

- `node scripts/check-assignment-preview-strategy.mjs` 통과. 같은 날짜 A→B→A 응답 역전, 날짜/계정 전환, 오래된 오류와 새 오류, 응답 날짜 불일치, 읽기 중 저장 차단 및 마지막 추천의 담당만 저장하는 동작을 검사했다.
- 격리 Chromium 158.0.8127.0과 합성 API로 관리자 화면의 세 방식, 요청 본문, 키보드 선택/포커스와 360·390·768·1440px 넘침을 검증했다. 방식을 바꿔도 초안 저장·통보 요청은 0회였고 페이지 예외와 콘솔 경고·오류는 없었다.
- 기존 연속 배정 브라우저 회귀 12개 그룹 통과. 미배정·수동 변경, 일부 실패 후 재시도, 최신 버전 저장·통보, 객실 중복 차단, 내일 배정 금액·이력을 함께 점검했다. 운영 계정으로 배정을 변경하는 테스트와 실제 기기 확인은 남는다.
- 전후 화면은 `WIREFRAME/QA/screenshots/strategy-{before,after}-{390,1440}.png`에 있다.

## 2026-12-04 · 관리자 객실 복구 점검 (#268)

객실 현황에서 현재 점검할 객실을 조회한다. 객실 상세에서도 청소·수당·운영 중지·객실 이슈·촛불의 변경 범위를 확인할 수 있다. 청소 취소에 새 수당이 발생하지 않거나 촛불을 회수해야 할 때 별도 확인이 필요하다. 예약이나 투숙이 남은 경우 기존 처리 화면으로 이동한다.

- 합성 관리자 세션에서 점검 목록, 빈 결과, 조회 실패와 재조회, 목록/객실 상세 두 진입점, 예약 차단 안내, 수당과 촛불 각각 확인, 만료와 충돌 후 새 미리보기, 복구 성공 후 목록·카드·청소·예약 재조회, 응답 유실 후 같은 키·본문 재요청을 확인했다.
- Chromium의 360/390/768/1440px에서 가로 넘침, 키보드 진입, 모달 포커스와 Escape, 뒤로가기 중 늦은 응답 무시, 메이드 직접 진입 차단 및 콘솔 오류를 검사했다. 변경 전후 상세 화면은 `WIREFRAME/QA/screenshots/room-recovery-before-390.png`와 `room-recovery-detail-390.png`에, 복구 확인은 `room-recovery-390.png`에 기록했다. 각각 1440px 자료도 있다.
- `node scripts/check-room-recovery.mjs`는 Playwright·Chromium이 있는 환경에서 합성 데이터를 사용한다. 운영 객실·예약·청소·수당 변경과 실계정 검증은 수행하지 않았다.

## 2026-12-04 · #291 객실 고정 메모

관리자 객실 상세에서 고정 메모를 조회·수정·비우고 현재 통보된 담당 메이드는 내 업무를 펼쳐 읽는다. 배정별 작업 메모와 별도이며 정기 청소를 생성하지 않는다. 매번 역할·배정에 맞춰 활성 화면에서만 읽고, 메모 내용은 DOM의 일반 텍스트로 표시한다. 입력 초안·알 수 없는 저장 결과는 로컬 저장소나 브라우저 방문 기록에 기록하지 않는다.

- 합성 API + Chromium 158에서 `node scripts/check-room-fixed-memo.mjs`를 실행했다. 등록 전 빈 상태, 저장/비우기, 배정별 메모와 구분, 담당자 읽기·타인 차단, 403 후 본문 폐기, 계정 전환, 중복 조회 방지, 409 후 최신값 확인·초안 보존·재저장, 응답 유실 뒤 같은 요청 키/본문 재시도와 서버 단일 반영을 확인했다.
- 360/390/768/1440px 가로 넘침, 수정 버튼 접근성/크기, 키보드로 수정, 뒤로가기 후 초안 폐기 및 메모 원문 방문 기록 제외를 확인했다. 대표 화면은 `QA/screenshots/room-fixed-memo-admin-390.png`와 `QA/screenshots/room-fixed-memo-maid-390.png`다.
- 기존 객실 상태 축·지연 청소일·메이드 상세 지연 조회·검수 요청 단일 제출 회귀도 합성 데이터로 검증했다. 업무 목록만 볼 때는 고정 메모를 조회하지 않으며, 열린 상세 화면 안에서 같은 데이터를 다시 그릴 때는 불필요한 메모 요청을 합친다. 실제 운영 계정의 저장과 실기기 확인은 별도다.

## 2026-12-04 · #337 배정 자동 갱신과 앱 알림음

백엔드 v1.0.8의 [비공개 세션 채널 계약](https://github.com/wrongstory/room-management-system-backend/blob/main/docs/ASSIGNMENT_LIVE_UPDATES.md)을 연결했다. 열린 앱은 배정·알림 신호를 묶어 현재 계정과 선택한 청소일의 API를 다시 읽는다. 소켓 연결 중에도 60초마다 확인하고 접속 실패 시 15→30→60초 간격으로 재접속한다. 전경·온라인 복귀 시에도 동기화한다. 기기 푸시 동의를 거절한 사용자가 열린 앱에서 같은 기능을 사용할 수 있다.

더보기에서 앱 알림음을 켜거나 끄고 소리를 시험할 수 있다. 알림음은 최초 목록 조회 이후 현재 계정에 새로 수신한 알림에만 재생한다. 여러 탭에서 받은 같은 알림은 IndexedDB의 단일 트랜잭션으로 중복을 막는다. 서비스 워커에서 운영체제 알림 표시가 실패해도 열린 창에 갱신 신호를 전달한다.

- `node scripts/check-assignment-live-updates.mjs`는 격리 Chromium과 합성 HTTP·WebSocket으로 관리자와 메이드 2명의 배정 추가·회수·재배정, 관리자 홈, 토큰 갱신, 재접속, 이벤트 병합, 푸시 거부와 조회 복구, 계정·날짜 전환 중 이전 응답 폐기를 확인했다.
- 메모 입력과 열린 모달·사진 큐를 유지했고, 권한이 회수된 업무의 카드와 큐 항목이 제거됐다. 열린 여러 탭의 알림음 1회·최초/읽음 변경 무음·음소거, 시스템 알림 표시 실패 후 열린 창 신호 전달을 확인했다.
- 360/390/768/1440px에서 설정 버튼의 키보드 포커스, 44px 높이, 가로 넘침과 콘솔을 확인했다. [390px 화면](QA/screenshots/assignment-notice-sound-390.png) · [1440px 화면](QA/screenshots/assignment-notice-sound-1440.png)
- 기존 기기 푸시와 메이드 청소 제출 브라우저 회귀, 계약 검사와 비호환 변경 검사도 통과했다. 기존 앱 형식과 배포 방식을 유지하며 실행할 때 외부 스크립트를 가져오지 않는다.
- 이슈 #337의 열린 화면 기능과 소리 테스트를 검증했다. 실계정 간 서버 Broadcast, iOS·Android 잠금 화면 푸시, 기기 음량, 푸시 전달 시간은 이 합성 검증에서 측정하지 않았다. 기기의 푸시 전달을 요청하는 별도 서버 명령은 백엔드 #622에서 추적한다.

같은 계정으로 다른 탭에서 다시 로그인한 경우도 별도로 확인했다. `node scripts/check-live-session-switch.mjs`에서 같은 세션의 토큰 갱신은 작성 중 초안을 유지했다. 다른 세션으로 교체되는 세 가지 경로(저장소 이벤트, 토큰 갱신 직전, 갱신 응답 대기 중)는 이전 초안과 늦게 도착한 알림을 폐기하고 새 세션의 알림만 표시했다.

배정 변경 중에도 작성 중인 입력과 사진 큐를 유지하되, 더는 현재 배정 버전에 속하지 않는 고정 메모는 화면에서 지운다. 같은 계정의 다른 로그인 세션으로 교체할 때 고정 메모 읽기·저장 상태와 비밀번호 변경 재시도 상태도 함께 비워지는 것을 확인했다.

## 2026-12-04 · 개발자 운영 상태 버전 표시 (백엔드 #589)

개발자 화면의 기존 Edge runtime 카드에 소스 릴리스, API 명세, 실행 엔진을 표시한다. 예전 서버는 명세에만 `apiVersion`을 사용한다. 새 명세 값과 호환 필드가 다르면 새 값을 우선하고 안내를 표시한다. 나중에 응답한 과거 조회로 다른 환경·세션의 결과를 덮어쓰지 않는다.

- `node scripts/check-runtime-versions.mjs`로 Chromium 158.0.8127.0, 합성 GET 응답에서 새/이전 응답, 공백·누락·형식 오류, 필드 불일치, 텍스트 이스케이프, 개별 응답이 없을 때 overview 응답 사용, 동시 조회 역전과 조회 실패를 검증했다. 개발자 전용 조회 4개의 관리자·메이드 호출 0회, 페이지 오류 및 예상 밖 요청 0건.
- 360·390·768·1440px의 개요 화면에서 가로 넘침이 없고 새로고침 후 이전 표시가 남지 않았다. 카드 전후는 `WIREFRAME/QA/screenshots/runtime-version-{before,after}-{390,1440}.png`에서 확인한다.
- 운영 계정 접속과 실제 기기 UAT는 별도다.

## 2026-12-04 · BE #622 기기 등록 상태

- 현재 세션의 서버 등록 응답과 브라우저의 같은 기기 구독을 확인한 뒤에만 등록 확인으로 표시한다. 이전 로그인에 남은 등록 기록, 브라우저 권한, 서버 등록 중·실패, 실제 OS 수신 여부를 구분한다. 오류·응답 유실에는 기존 등록 API와 동일한 본문·요청 키로 재확인한다.
- 등록 후에도 잠금 화면 수신은 미확인으로 표시한다. 기기별 테스트 발송은 서버 #622가 제공할 계정/기기 검증, 횟수 제한, 명시적 발송 요청·접수 결과 계약을 기다린다. 현재 화면은 별도 발송이나 테스트 업무 알림을 만들지 않는다.
- Chromium 158 합성 API에서 `node scripts/check-push-registration.mjs`를 실행해 권한 거부/허용, 캐시된 이전 등록, 폐기 상태의 비정상 응답, 동일 요청 재확인, 다른 계정으로 바뀐 뒤 늦은 응답 폐기, 실제 수신 성공으로 오표시하지 않는지 확인했다. 360/390/768/1440px, 키보드·포커스, 콘솔, 저장소에 구독 원문·키 미저장도 검증했다. 대표 화면은 `QA/screenshots/push-registration-confirmed-390.png`다. 실제 푸시 발송과 잠금 화면 수신은 미검증이다.
- 통합 검증에서 운영 명세의 실제 입실 상태를 반영한 합성 객실을 사용했다. 211호 입실 예정·350호 입실 대기·516호 실제 투숙과 필터를 포함해 `check-operational-api.mjs`의 9개 그룹, 기기 등록·해제와 `check-assignment-live-updates.mjs`의 알림음 회귀가 통과했다. 실제 계정·실기기 수신은 미검증이다.

## 2026-12-04 관리자 객실 현황의 복구 대상 조회

객실 현황 도구 영역에 ‘복구 대상 객실 보기’를 회색 텍스트 버튼으로 표시한다. 데스크톱에서는 내보내기 옆, 작은 화면에서는 필터 아래 오른쪽에 놓인다. 대상 목록을 여는 동작은 조회만 수행한다. 개별 객실에서 영향을 확인하고 필요한 항목에 동의한 뒤 ‘복구 확정’을 눌러야 객실 상태가 변경된다.

- 합성 관리자·메이드 데이터와 Chromium으로 360·390·768·1440px에서 대상 목록·빈 상태·키보드 Enter·Escape·초점 복귀를 확인했다. 버튼 높이는 44px이며 목록을 열 때 후보 조회 1회, 확정 요청 0회였다.
- 기존 객실 복구 회귀 검사에서 수당·촛불 확인, 적용 차단, 만료·경합 및 재시도 처리를 확인했다.
- 화면 예시 [모바일](QA/screenshots/recovery-entry-390.png) · [데스크톱](QA/screenshots/recovery-entry-1440.png)

## 2026-12-04 선택한 객실을 입실 가능 상태로 복구

관리자 객실 현황의 ‘객실 상태 복구’에서 현재 활성 객실을 조회한다. 표시와 실제 상태가 다른 객실은 서버가 알려 준 이유와 함께 상단에 표시한다. 객실번호 검색, 개별 선택, 전체 선택·해제를 지원한다. 전체 선택은 검색 결과 밖의 객실도 포함한다.

- 합성 객실 160개를 360px와 1440px에서 모두 선택한 뒤 검색으로 한 객실만 해제했다. 남은 159개 객실의 영향을 조회했고 확정 요청은 0회였다.
- 객실별로 취소될 청소, 수당, 촛불, 운영 중지·이슈의 영향을 먼저 확인한다. 변경할 항목이 없거나 서버가 막은 객실은 건너뛴다. 최종 확인 뒤 처리 중 오류가 생기면 완료한 객실, 확인이 필요한 객실, 남은 객실을 구분한다.
- 360·390·768·1440px에서 합성 관리자 화면의 선택·취소·확정, 차단, 응답 유실·재시도와 개별 객실 상세의 기존 복구 흐름을 검증했다. 사진·수당·객실 현황 등 실제 운영 데이터는 검증에 사용하지 않았다.
- 화면 예시 [모바일 객실 선택](QA/screenshots/room-recovery-multi-list-390.png) · [데스크톱 객실 선택](QA/screenshots/room-recovery-multi-list-1440.png) · [선택한 객실의 영향](QA/screenshots/room-recovery-multi-preview-390.png)

### 2026-12-05 검수 반려와 재청소 (#363)

합성 서버에서 `RMS_QA_SCOPE=reclean node scripts/check-cleaning-workflow.mjs`를 실행했다. 이중 클릭과 응답 유실 뒤 동일 키·사유 재시도에서 결정은 한 건이었다. 409 이후 목록·열린 상세를 다시 읽고 처리된 제출의 버튼이 비활성화됐다. 메이드 카드에서 배정 메모와 재청소 지시를 함께 확인했으며 이전 배정과 빈 지시에서는 해당 줄이 생기지 않았다. 360·390·768·1440px 가로 넘침과 콘솔 오류가 없었다. 화면 예시는 `WIREFRAME/QA/screenshots/reclean-instructions-390.png`에 있다.

### 2026-12-05 자동 배정 추천 (#359)

합성 Chromium에서 네 전략의 전송값, 단일 후보의 수동 담당 변경, 명시적 확정 전 미리보기만 전송됨을 확인했다. 360·390·768·1440px 가로 넘침과 앱 콘솔 오류가 없었다. 화면은 `WIREFRAME/QA/screenshots/balanced-strategy-390.png`에 있다. `check-assignment-preview-strategy.mjs`에서 날짜·전략 연속 변경의 응답 역전과 저장할 초안도 검증했다.

### 2026-12-05 기기 테스트와 배정 푸시 (#364, 백엔드 #622)

`check-push-registration.mjs`에서 현재 메이드 등록값으로 발송 요청, 접수·처리·서비스 접수·결과 불명, 동일 요청 키, 429 대기, 충돌 후 등록 재확인, 권한과 계정 전환을 점검했다. 360·390·768·1440px 설정 화면을 확인했다. `check-device-push.mjs`는 합성 이벤트와 Chromium IndexedDB를 사용한다. 화면은 `WIREFRAME/QA/screenshots/device-test-setting-390.png`에 있다. 실제 휴대폰의 수신·잠금화면 표시는 미검수다.

### 2026-12-05 관리자 PIN 복구 (#220)

`RMS_QA_SCOPE=pin-recovery node scripts/check-cleaning-workflow.mjs`에서 4개 화면 폭, 선행 0 보존, 불일치 유지, 버전 변경 뒤 입력 폐기, 429 대기, 응답 유실 뒤 같은 키 재시도, 생성 PIN의 명시적 현장 확인 체크와 재조회를 합성 자료로 검증했다. 실제 PIN·도어락은 사용하지 않았다. 화면은 `WIREFRAME/QA/screenshots/pin-recovery-390.png`에 있다.

## 2026-12-06 검수 결정별 컴플레인 기록과 변경 알림

- Chromium 158에서 신청 날짜별 첫 페이지 1회, 추가 조회 버튼으로만 커서 요청 1회, 주급 조회 0회를 확인했다. 같은 호실의 반려 원청소·승인 재청소, 수익 없는 사건 접수·검토·판정, 날짜 응답 역전, 오류 재시도와 360/390/768/1440px 레이아웃을 합성 데이터로 검증했다.
- 알림만 변경된 신호의 배정 조회 0회, 배정 변경·접속 복구와 여러 탭 알림음 중복 방지 회귀를 확인했다. 운영 사건 및 실제 휴대폰 알림은 생성하지 않았다.
- 화면 기록은 `WIREFRAME/QA/screenshots/complaint-date-results-390.png`에 있다.

## 2026-12-06 객실 엑셀 등록과 신규 타입의 청소 지침

- 개발자 화면에서 합성 XLSX를 선택했다. 인라인 문자열, 공유 문자열, 압축, 비연속 원본 행, 기존 타입과 신규 타입, 1·001·0001을 포함한 103개 호실을 확인했다. 숫자 셀의 재입력 안내, 중복과 알 수 없는 타입 행, 권한 거부, 409 충돌 후 재검토, 응답 유실 후 같은 키·본문 재전송과 동일 104행 재선택을 확인했다.
- 관리자는 더보기에서 신규 타입의 일반 청소 지침을 작성하고 확인 후 게시한다. 합성 미게시 응답에서 자동 추천·수동 저장의 사유를 확인했고, 게시된 응답에서 새 추천·담당 변경과 저장·통보를 확인했다. 기존 타입의 배정과 진행 중 업무 보호 회귀를 통과했다.
- Chromium 158, 360/390/768/1440px. 화면은 `WIREFRAME/QA/screenshots/catalog-import-390.png`에 있다. 서버 쓰기는 모두 합성 자료로 가로챘다. 운영 계약과 백엔드 v1.0.15 원본의 171경로·186작업이 일치한다.

### #381 · 메이드 내 업무 수행 상태

Chromium에서 합성 API를 연결하고 요청 이벤트를 기록했다. 메이드 → 내 업무의 0/1/10/20개 카드에서 최초·재진입·실시간 갱신의 수행 요약 요청은 각각 0/1/1/1회였다. 동일한 20건의 최초·재진입은 기존 단건 20회(64/82ms)에서 배치 1회(33/19ms)로 바뀌었다. 실시간 갱신은 17ms였다. 이 시간은 로컬 합성 응답을 포함한 화면 로더 측정값이다. null, 배정 누락, 503 후 직전 수행 버전 유지, 외부 배정 revision 전달을 확인했다.

### #381 · 상단 미읽음 알림 배지

메이드 상단 종의 합성 알림 123건을 Chromium에서 최초·재조회했다. 각각 unread-count 1회와 목록 0회였고(20/7ms), 정상 0과 503의 접근성 이름이 달랐다. 같은 notificationId의 신호를 두 번 수신한 경우 재생 함수는 1회 호출됐다. 실제 스피커와 잠금화면 수신은 #364에서 확인한다.

### #381 · 제한 세션과 사진 전송

기존 메이드 세션의 /auth/me 거절 후 제한 목록 1회, 상세 1회, 현장 완료 1회, 최신 목록 1회를 확인했다. 회수·만료·빈 상태, 새 로그인 거절 후 제한 조회 0회를 확인했다. 관리자 사진 전송 복구는 상태 1회, 인계 503 및 409 각각 재조회 1회, 같은 lease 재시도 키 유지 및 새 버전의 새 키를 확인했다. 이 복구 과정의 사진 업로드·신고 등록은 각각 0회였다. Chromium 합성 응답 검수다.

관리자 → 객실 → 객실 상세에서 투숙 점유 정정과 카드 표시 정정·해제를 합성 응답으로 확인했다. 각 적용은 POST 1회였고, 409 시 객실 GET 1회 이후 다시 확인해야 적용됐다. 카드 READY 표시 시 실제 점유와 입실 가능 조건은 바뀌지 않았다.

관리자 → 객실 상세 → 과거 메이드 신고 23건은 첫 10건, 더 보기 10건, 마지막 3건으로 나뉘었으며 요청은 매번 GET 1회였다. 503 후에도 다른 객실 상세 기록이 유지되고, 다른 객실을 연 뒤 도착한 이전 커서는 폐기됐다.

실시간 채널 회귀 검사에서 메모 입력란·초점·편집 중 모달과 사진 큐가 유지됐고, 회수 시 해당 큐가 비워졌다. 동일 알림을 두 탭에 중복 전달해 전체에서 한 번 재생됨을 확인했다. 오래 걸리는 같은 날짜 조회가 뒤로가기→앞으로가기→뒤로가기에서 새 조회를 가로막는 문제가 발견되어, 날짜 선택 회차가 달라지면 별도 요청을 시작하도록 수정했다. 360/390/768/1440px, 키보드 포커스, 날짜 이동 및 오류 재시도를 Chromium에서 확인했다.

### 미룬 청소를 오늘 내 업무에서 진행

- 합성 데이터로 전날 미착수한 퇴실 청소와 진행 중이던 연박 청소를 각각 같은 수행 회차로 검수 요청까지 진행했다. 시작한 연박 청소에서 기존 사진과 시작 시각을 유지하고 추가 시작 요청이 없음을 확인했다.
- 이틀 전 반려된 원청소와 어제 예정이던 재청소를 오늘 한 객실에서 확인했다. 재청소 회차에 시작·현장 완료·검수 요청이 각각 1회 전송됐고 원래 반려 건에는 쓰기 요청이 없었다.
- Chromium 158에서 360/390/768/1440px, 키보드 회차 전환, 이력 뒤로 가기, 현재 담당 확인, 지난 날짜의 읽기 전용 상태를 확인했다. 대표 화면은 `WIREFRAME/QA/screenshots/maid-reclean-deferred-390.png`에 있다. 운영 객실과 서버의 자정 배치 처리는 이 프런트 검증에 포함되지 않는다.

실시간 채널 회귀 검사에서 메모 입력란·초점·편집 중 모달과 사진 큐가 유지됐고, 회수 시 해당 큐가 비워졌다. 동일 알림을 두 탭에 중복 전달해 전체에서 한 번 재생됨을 확인했다. 오래 걸리는 같은 날짜 조회가 뒤로가기→앞으로가기→뒤로가기에서 새 조회를 가로막는 문제가 발견되어, 날짜 선택 회차가 달라지면 별도 요청을 시작하도록 수정했다. 360/390/768/1440px, 키보드 포커스, 날짜 이동 및 오류 재시도를 Chromium에서 확인했다.

### 청소 담당 변경과 추가 급여

- Chromium에서 합성 배정의 자정 이월과 유지된 담당·순번, 진행 중 일반 청소의 관리자가 신규 담당을 선택하고 기존 인계 명령으로 교대하는 흐름을 확인했다.
- 승인된 제출의 담당자 정정과 주급 차액 확인·확정, 무실적 주차의 추가 급여, 0원 입력 차단, 관리자·메이드 접근 구분과 추가 급여 명세 표시를 합성 응답으로 확인했다. 운영 API에 없는 기능은 설정을 끄고 저장 요청 0건을 확인했다. 서버 동작과 실제 송금은 검증하지 않았다.
- `scripts/check-performer-and-extra-pay.mjs` · `WIREFRAME/QA/screenshots/manual-extra-pay-390.png`. 서버 인계는 wrongstory/room-management-system-backend #657, #658이다.

## 2026-12-06 · 검수 반려 사유 직접 입력

관리자 → 청소 → 검수 → 객실 → 전체 반려에서 서버가 서술형 사유를 받으면 500자 입력란을 연다. 기존 API와 계약 조회 실패에서는 종전 세 사유로 반려할 수 있다. 백엔드 인계는 wrongstory/room-management-system-backend#660이다.

Chromium의 합성 업무로 공백 입력 시 POST 0회, 여러 줄·특수문자 전달, 응답 유실 뒤 동일 키·본문 재시도, 409 시 최신 검수 상태 조회, 담당 메이드의 반려 기록 및 옛 코드 표시를 확인했다. 360·390·768·1440px에서 가로 넘침을 확인했고, 뒤로 가기로 모달을 닫았다 다시 열었다. 실제 운영 검수 건은 변경하지 않았다.

![서술형 반려 사유 입력 · 합성 데이터](QA/screenshots/inspection-written-reason-390.png)

## 2026-12-07 · 청소 담당 정정과 주급 (백엔드 v1.0.17)

운영 OpenAPI의 176경로·192연산을 기준으로 생성 타입과 화면을 검증했다. 관리자와 메이드 조작은 합성 계정·배정·급여를 사용했다.

- 배정 관리와 검수 이력에서 실제 담당을 고른 후 두 사람의 차액과 정산 주차를 확인했다. 확인 기한이 지난 뒤에는 확정 요청이 발생하지 않고 사유를 유지한 채 다시 미리볼 수 있었다.
- 메이드 계정은 담당 변경 이력에서 본인이 참여한 교대를 조회했다. 조회 오류 후 재시도와 다음 페이지에서 변경 당시 차액과 원장에 실제 반영된 차액을 구분했다.
- 추가 급여는 0원 입력을 막았다. 응답이 끊겼을 때 같은 본문과 멱등 키로 재확인했다. 주급 명세에서 대상 주차·정산 가능 주차·실제 지급 주차와 미지급을 구분했다.
- Chromium 360·390·768·1440px에서 담당 정정 확인창을 검증했다. 기존 자정 이월, 배정 취소·재배정, 알림·업무 갱신 및 검수 반려 회귀도 합성 데이터로 확인했다.

![담당 정정 전 두 사람의 주급 변동과 주차](QA/screenshots/performer-correction-v1017-390.png)

## 2026-12-08 간편 예약의 당일 객실 상태

- 관리자 합성 세션에서 다른 운영일을 조회한 뒤 간편 예약을 열어 한국 시간 기준 오늘의 객실·청소 조회와 호실 칸, 오늘의 빈 칸, 다음 날 칸의 표시를 확인했다.
- 즉시 배정, 당일 청소, 청소와 객실 이슈 중복, 오늘 퇴실 후 청소와 연박 중 청소, 취소·연기·미확정·조회 실패를 검증했다. 색상은 예약 등록 권한이나 날짜 선택 조건을 변경하지 않는다.
- 360·390·768·1440px의 문서 가로 넘침, 색 대비 구분, 객실 헤더 키보드 탐색과 전체화면 종료를 확인했다. [모바일](QA/screenshots/quick-room-status-390.png) · [데스크톱](QA/screenshots/quick-room-status-1440.png). 실제 예약 쓰기는 수행하지 않았다.

## 2026-12-08 · 간편 예약의 운영 제한 오표시

- 이전 운영 코드에 동일한 PIN 동기화 경고를 넣으면 합성 공실·오늘 청소 배정·투숙 중·실제 운영 중지 4건이 모두 ‘운영 제한’으로 표시됐다. 수정 뒤 같은 4건이 각각 ‘바로 배정 가능’, ‘오늘 청소 후 가능’, ‘투숙 중’, ‘객실 운영 중지’로 표시됐다.
- 합성 관리자 화면에서 호실 헤더와 오늘 빈칸, 제한 사유 우선순위, 조회 실패, 다른 날짜, 키보드와 전체화면을 확인했다. 360·390·768·1440px에서 가로 넘침과 예기치 않은 요청·콘솔 오류가 없었다. [모바일](QA/screenshots/quick-room-status-390.png) · [데스크톱](QA/screenshots/quick-room-status-1440.png).
- 운영 호실별 로그인 조회와 실제 예약 쓰기는 수행하지 않았다.

## 2026-12-09 · 관리자·메이드 화면 안내 문구 정리

- 운영 모드에서 평소 연결 상태 배너, 간편 예약의 백그라운드 갱신 안내, 제목·탭의 중복 설명, 요청·저장 구현 설명을 삭제했다. 메이드의 사진 전송·실패 상태와 운영 데이터를 쓰는 미리보기의 환경 표시는 유지한다.
- 합성 관리자 예약표에서 갱신 중에도 객실 행이 보이고 안내 배너가 사라지는지, 조회 실패 시 이전 일정 경고가 표시되는지, 복구 시 경고가 사라지는지 확인했다. 예약 저장 중 셀과 확정 결과, 네 가지 화면 너비의 키보드·전체화면을 확인했다. [모바일 예약표](QA/screenshots/quick-booking-refresh-390.png)
- 합성 메이드 계정에서 대기열이 비었을 때 상단에 공간을 남기지 않고, 사진 전송·실패 시 표시가 돌아오며, 전송을 마치면 사라지는 것을 확인했다. 운영 예약이나 사진을 등록하지 않았다.

## 2026-12-09 · 관리자·메이드 반응형 업무 화면

- 운영 모드의 합성 관리자 계정에서 객실 목록 → 객실 상세 → 예약 등록·상태 정정, 청소 검수 → 사진 확대·이동 → 승인·반려 동선을 점검했다. 전체화면 간편 예약은 Tab·Shift+Tab이 표 안에 머물고 Escape로 열었던 버튼에 돌아간다.
- 메이드 계정에서 배정 카드 → 청소 시작 → 사진 선택·전송 → 촛불 입력 → 검수 요청 → 이력 사진 보기를 확인했다. 근무 가능일은 키보드로도 선택 표시를 확인했고, 주차 변경·변경 요청·승인 결과와 주급 내역 이동을 검증했다.
- 다른 기기에서 촛불 수량이 먼저 바뀐 경우 제출을 중단하고, 새 수량을 확인한 뒤 다시 제출하는 경로도 점검했다.
- 1659px에서 배정 가능한 객실의 예약 등록 버튼은 1349px에서 112px로, 검수 승인 버튼은 671px에서 112px로 줄었다. 390px 객실 상세 하단 버튼은 344×44px이다. 메이드 검수 요청 버튼은 1440px에서 180×48px이다.
- 320·360·390·768·1440·1659px의 대표 화면에서 문서 가로 넘침이 없었다. 500px 이상 스크롤한 검수 화면에서 헤더 상단은 0px이고, 메이드 사진 전송 중에는 안내 띠와 헤더가 빈틈없이 이어졌다. 사진 20장과 재시도 버튼, 완료·반려·이전 제출의 결재 버튼 표시도 확인했다.
- Chromium 합성 검수에서 데모 관리자·메이드 화면 및 대화상자 41종을 360·390·768·1024·1280·1440px에서 순회했다. 운영 예약·검수·급여 데이터에는 쓰지 않았다. 휴대전화 폭 점검은 브라우저 뷰포트를 사용했다.
- 대표 화면은 `WIREFRAME/QA/screenshots/responsive-room-booking-1659.png`, `responsive-room-booking-390.png`, `responsive-inspection-1440.png`, `responsive-inspection-390.png`, `responsive-maid-submission-1440.png`, `responsive-maid-submission-390.png`, `admin-work-history-filters-1440.png`이다.

## 2026-12-09 관리자·메이드 업무 문구와 예약 객실 변경

- 운영 모드의 합성 관리자와 메이드 계정으로 화면·대화상자 42개와 펼쳐 보는 도움말 2개를 PC 1440×900, 태블릿 세로 820×1180·가로 1024×768, 휴대전화 390×844에서 각각 확인했다. 네 환경에서 가로 넘침, 버튼 글자 가로 잘림, 브라우저 실행 오류가 없었다.
- 관리자 객실에서 **운영 중지**와 **객실 상태 초기화**가 각각 별도의 확인 화면으로 열렸다. 초기화는 해당 객실의 급여·촛불 영향 확인 두 항목에 모두 동의해야 실행 버튼이 활성화됐다. 객실 변경 이력에서 체크아웃 예정 시각과 객실 비밀번호 관련 변경 사유가 한국어로 표시됐다.
- 기존 예약을 열어 **다른 객실로 옮기기 → 옮길 객실 → 변경 내용 확인**을 조작했다. 객실 상세의 운영 상태에서도 중지를 확정하기 전에 같은 예약을 옮길 수 있었다. 미리보기에 기존·새 객실 및 이동 시각이 표시됐다. 예약 버전이 없는 객실 목록에서 진입했을 때 최신 예약을 읽은 뒤 미리보기를 요청했고, 이 단계에서는 예약 이동·운영 중지 저장 요청이 없었다.
- 합성 메이드의 배정·청소 시작·사진 등록·촛불 입력·검수 요청·내역과 근무 가능일 신청을 확인했다. 퇴실·연박·추가·재청소 모두 제출 후 관리자 검수 대기가 표시됐다. 검수 승인 이력의 시각 누락과 미제출을 구분했다. 관리자 배정, 검수 반려·재청소, 추가 급여, 벌점, 로그인·비밀번호 변경 및 요청 결과 확인도 합성 데이터로 점검했다.
- 객실 운영 버튼과 예약 이동 미리보기의 대표 이미지는 각각 [객실 운영 버튼](QA/screenshots/room-operation-actions-1440.png), [예약 객실 변경 확인](QA/screenshots/reservation-room-move-preview-1440.png)에 있다. 운영 계정의 예약·급여·청소 데이터에는 쓰지 않았다. 화면 크기와 터치는 Chromium에서 재현했다.

## 2026-12-09 앱 설치·업데이트 중 입력 유지

- 운영 로그인 첫 화면을 점검한 뒤 820px 합성 브라우저에서 재현했다. 아이디와 비밀번호를 모두 입력한 상태로 두 칸에 번갈아 포커스를 두고 서비스 워커 활성화, 앱 설치 안내, 설치 완료 이벤트를 각각 발생시켰다. 이전 버전에서는 여섯 조합 모두 두 입력값과 포커스가 사라졌다.
- 수정본은 앱 설치·업데이트 버튼만 갱신한다. 관리자·메이드 더보기에서 설치 안내, 설치 취소와 수락, 설치됨 버튼을 확인했고, 비밀번호를 입력하는 도중 설치 이벤트가 와도 같은 입력 요소와 포커스·입력값이 유지됐다. 역할별 화면 및 대화상자 30개와 도움말 2개를 PC 1440px, 태블릿 820·1024px, 휴대전화 390px에서 각각 다시 열어 가로 넘침과 버튼 글자 잘림이 없는 것을 확인했다.

## 2026-12-09 청소 제출·검수와 객실 상세

- 메이드의 청소 진행 화면에서 필수 청소 사진, 촛불 수량, 검수 요청 순서를 점검했다. 폭탄방·특이사항 증빙은 해당 신고를 펼치면 보인다. 증빙 사진 한 장으로 폭탄방 신고가 활성화되며 일반 검수 요청은 계속 잠겨 있다. 퇴실 청소의 미퇴실 신고, 사진 전송 중 다른 객실 메모의 초점·선택 유지, 일반 사진 20장과 제출을 합성 데이터로 확인했다.
- 관리자 홈에서 검수 대기 행을 한 번 눌러 목록에 진입하고, 사진을 열어 확인한 뒤 승인하면 대기 목록이 갱신됐다. 담당 변경 이력과 주급 정정은 담당자 관리에서 열 수 있다.
- 객실 상세에서 입실 가능 여부와 사유, 다음 입실을 확인했다. 예약 체크인과 실제 입실이 같은 시각이면 실제 입실만 표시한다. 상태 수정과 객실 변경 이력의 키보드 접근, 예약 관리 이동, 모바일·데스크톱 가로 넘침을 확인했다.
- 360·390·768·1440px의 Chromium 브라우저와 모의 API를 사용했다. 실제 직원의 휴대폰 촬영과 운영 데이터 쓰기는 검증 범위에 포함하지 않았다.

[메이드 제출](QA/screenshots/work-maid-submit-390.png) · [관리자 검수](QA/screenshots/live-inspection-gallery-390.png) · [객실 상세](QA/screenshots/work-room-summary-390.png) · [관리자 홈](QA/screenshots/live-home-tomorrow-390.png)

### 2026-12-09 객실 상세와 메이드 청소 제출

- 예약이 없는 객실의 예약·입퇴실 카드에서 ‘예약 없음’을 확인했다. 예약 정보가 누락된 경우에는 ‘예약 정보 확인 필요’, 예약이 있는 경우에는 실제 일정을 표시했다.
- 관리자 객실 상세의 촛불 수량은 하나의 조절기로 표시한다. 합성 API에서 0개 감소 비활성, 키보드로 1개 추가, 현장 회수 확인 후 0개로 변경과 갱신을 확인했다.
- 메이드 청소 제출 화면은 직전 개편 전의 업무 정보, 신고 버튼, 사진 입력란, 검수 요청 순서로 복원했다. 퇴실 청소의 미퇴실 신고, 촛불 입력, 일반 사진 20장 제출, 신고 증빙 분리와 다른 객실로 이동 중의 사진 전송을 점검했다.
- Chromium의 360·390·768·1440px 화면에서 가로 넘침과 주요 버튼을 점검했다. 연결된 브라우저는 세션을 가져올 수 없어 합성 세션을 사용했다. 실제 직원 계정과 휴대전화 카메라 촬영은 검수에 사용하지 않았다.
- 화면 예시: `WIREFRAME/QA/screenshots/room-reservation-empty-390.png`, `WIREFRAME/QA/screenshots/room-candle-control-390.png`, `WIREFRAME/QA/screenshots/work-maid-submit-390.png`.

## 2026-12-09 운영 작업 통합

- Chromium에서 초기 준비 확인의 Escape와 버튼 초점 복원, 서버 버전 확인과 객실 갱신을 점검했습니다. 예정 시간이 지난 미입실 예약은 취소할 수 있었고 실제 입실이나 퇴실이 기록되면 취소가 차단됐습니다.
- 시간 부족으로 차단된 재청소의 원 담당자가 수행 불가인 경우 새 유급 청소로 조정했고 실제 새 대상이 기존 배정 작업에 표시됐습니다. 계정 상태로 행정종결이 허용된 컴플레인은 사유와 시각이 상세와 이력에 표시됐습니다.
- PIN 시트 업데이트가 변경 0건과 2건을 구분했고 전체 복구에서만 `mode: full`을 보냈습니다. PIN 불일치 객실의 현장 변경은 기존 PIN 조회 없이 준비 버전과 변경 완료 응답을 검증했습니다.
- 제한 세션의 증빙 전용, 현장 완료, 검수 제출 권한을 서로 다른 서버 응답으로 재현했습니다. 합성 JPEG를 저장한 뒤 서버 제출 버전 7과 촛불 0개로 검수 요청을 보냈습니다. 증빙 전용 권한은 사진 전송만 제공했습니다. 지난주 완료한 재청소를 오늘 승인한 경우 내 업무와 완료일 기록을 열었습니다.
- 화면 너비 360·390·768·1440px에서 가로 넘침과 확인 버튼의 접근성 이름을 점검했습니다. 합성 계정·모의 API로 확인했으며 실제 직원 휴대전화나 운영 데이터는 사용하지 않았습니다. 재현 스크립트는 `node scripts/check-unified-operations.mjs`입니다. 설치된 Chromium 경로는 `RMS_QA_CHROMIUM_EXECUTABLE`로 지정할 수 있습니다.

[객실 준비 확인](QA/screenshots/unified-readiness-390.png) · [재청소 조정](QA/screenshots/unified-reclean-390.png) · [제한 업무 사진·제출](QA/screenshots/unified-limited-390.png)
