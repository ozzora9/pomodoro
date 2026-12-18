# 🚀 운영 로그 / Operations Log

- 레포지토리: <https://github.com/ozzora9/pomodoro> (원본: <https://github.com/kamlendras/pomodoro>, MIT)
- 배포: <https://pomodoro-ps5j.vercel.app> — `main` push → Vercel 자동 배포
- 운영 목표: **9회 배포 사이클(v1.0 → v1.8)** 동안 앱을 직접 쓰며 찾은 결함·개선 요청과 **구글 폼 사용자 설문(1회차 10건 · 2회차 10건 · 3회차 10건)** 의견을 근거로 개선하고, 매 사이클의 근거를 기록으로 남긴다.
- 기록 원칙: **이슈 번호 · PR 번호 · 커밋 해시 · 배포 URL · 스크린샷**을 항상 함께 남긴다. (보고서/과제 증빙용)

---

## 1. 운영 사이클 요약

| 차수 | 버전 | 주요 변경 | 이슈 | PR | 커밋(머지) | 배포 URL | 상태 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1차 | v1.0 | 원본 포크(MIT 유지) · 피드백 이슈 템플릿 · 앱 하단 피드백 링크 · README/운영 로그 · Next.js 보안 패치 | – | – | `40ae2e8` `32dbc77` `6ff80fc` | <https://pomodoro-ps5j.vercel.app> | ✅ |
| 2차 | v1.1 | 전체 UI 한국어화 · 시간 표시 형식 수정 · 상태별 버튼 · 모바일 여백/버튼 크기 · 설정 시간 실제 반영 | #1 | #2 | `954c7d7` | <https://pomodoro-ps5j.vercel.app> | ✅ |
| 3차 | v1.2 | 오늘의 목표 1줄 입력 + 완료 체크 · 날짜별 저장 | #3 | #4 | `6f30c4e` | <https://pomodoro-ps5j.vercel.app> | ✅ |
| 4차 | v1.3 | 종료 알림음(Web Audio) ON/OFF·볼륨 · 브라우저 알림 권한/표시 · 권한 상태 안내 | #5 | #6 | `efd613a` | <https://pomodoro-ps5j.vercel.app> | ✅ |
| 5차 | v1.4 | 키보드 단축키(Space/R/1·2·3) · 오늘 완료 세션 카운터 · 다크모드 대비·토글 정비 | #7 #8 | #9 | `c38903d` | <https://pomodoro-ps5j.vercel.app> | ✅ |
| 6차 | v1.5 | `/login` 404 제거 → 로그인 없이 쓰는 앱 안내 모달 · README/운영 로그 최종 정리 · Before/After 스크린샷 | #10 #11 | #12 | `309fd89` | <https://pomodoro-ps5j.vercel.app> | ✅ |
| 핫픽스 | v1.5.1 | 라이트 모드에서 선택된 모드 버튼 글자 대비 수정 · 안내 모달 문구 정리 | #13 | #14 | `0ff78d6` | <https://pomodoro-ps5j.vercel.app> | ✅ |
| 7차 | v1.6 | 설문 10건 반영 — 오늘의 목표 `완료 체크` 버튼 · 탭 제목 남은 시간 · 시간 프리셋/`시간 바꾸기` · 하단 문구·`로그인 안내`·기록 소실 안내 · 휴식 후 자동 시작 토글 | #15 #16 #17 #18 #19 | #20 | `0bcb577` | <https://pomodoro-ps5j.vercel.app> | ✅ |
| 핫픽스 | v1.6.1 | 휴식 후 자동 시작이 `준비됨` 상태로 멈추는 문제 수정 | #21 | #22 | `a9ed365` | <https://pomodoro-ps5j.vercel.app> | ✅ |
| 8차 | v1.7 | 2회차 설문 10건 반영 — 설정 후 Space 포커스 수정 · 세션 `N / 4`·하루 목표 세션 수/진행률 · 알림음 프리셋 4종/미리듣기 · 최근 7일 통계/JSON 내보내기 · 목표 다중 목록/완료 체크 강조 | #23 #24 #25 #26 #27 | #28 | `799e15b` | <https://pomodoro-ps5j.vercel.app> | ✅ |
| 핫픽스 | v1.7.1 | 다크 모드 `이번 세션 목표` 행 배경·내보내기 안내 대비 수정 | #29 | #30 | `ef73456` | <https://pomodoro-ps5j.vercel.app> | ✅ |
| 핫픽스 | v1.7.2 | 주간 통계 막대·세션 사이클 점 미표시(`sx bg` → `bgcolor`) 수정 | #31 | #32 | `7564724` | <https://pomodoro-ps5j.vercel.app> | ✅ |
| 9차 | v1.8 | 3회차 설문 10건 반영 — `세션 목표`/`오늘 할 일` 용어 분리 · `JSON 가져오기`(백업 복원) · `완료 숨기기`/할 일 순서 변경 · 보조 카드 접기/펼치기 · `최근 30일` 통계·세션 목표 달성 축하 효과 | #33 #34 #35 #36 #37 | #38 | `82a35a3` | <https://pomodoro-ps5j.vercel.app> | ✅ |

---

## 2. 사이클별 상세 / Cycle details

### 1차 — v1.0 오픈소스 운영 기반 세팅
- 원본 저장소를 포크하고 MIT 라이선스·저작권 표시를 유지.
- 피드백 수집 경로를 미리 만듦: `.github/ISSUE_TEMPLATE/feedback.md`(버그/개선/기능 요청), 앱 하단 "💬 피드백 남기기" 링크, `feedback` 라벨.
- **Next.js 보안 패치**: 의존성 경고로 확인된 **CVE-2025-66478** 대응을 위해 Next.js를 15.5.29로 올리고 `bun.lock`을 갱신(`32dbc77`). 빌드·정적 export 재확인.
- Vercel 프로젝트 연결 · 첫 배포에서 HTTP 200 확인(`6ff80fc`).

### 2차 — v1.1 한국어화 · 모바일 레이아웃 (이슈 #1 / PR #2 / `954c7d7`)
- **문제**: 화면 전체가 영어, `25:0`처럼 초가 한 자리로 표시, 시작·일시정지·계속·초기화 4개 버튼이 항상 노출, 모바일에서 여백·버튼이 좁음, 설정 모달의 시간 입력이 앱에 반영되지 않음.
- **원인**: `app/page.tsx`에 UI 문자열과 타이머 상태가 한 덩어리로 들어 있고, 설정 값이 `useState`·localStorage 어디에도 연결되지 않은 표시용 UI였음. `seconds`를 그대로 출력해 두 자리 패딩이 없었음.
- **변경**: `SettingsProvider`(설정 상태 + localStorage) 도입, `TimerApp` 컴포넌트로 타이머 UI 분리, 상태에 따라 **시작 → 일시정지 → 계속** 하나만 노출, 모바일 좌우 여백 16px·버튼 최소 높이 48~52px, 안내 카드 그리드화, `lang="ko"`·한국어 폰트 스택, 진행 막대 추가.
- **검증**: `bun run build` 통과(정적 export 5개 라우트) → 머지 후 Vercel 자동 배포에서 문서 제목이 `뽀모도로 타이머`로 바뀐 것 확인. 배포본에서 시작 → 24:59 카운트다운 → 일시정지 → 계속, 설정에서 1분 저장 시 `01:00` 반영 확인.

### 3차 — v1.2 오늘의 목표 (이슈 #3 / PR #4 / `6f30c4e`)
- **문제**: 타이머를 켜기 전에 "이번 25분에 뭘 끝낼지" 적어 둘 곳이 없음.
- **변경**: `GoalCard` 추가. 한 줄 입력(최대 80자, 글자 수 표시) → 저장 → 체크박스, 완료 시 취소선, 수정/삭제 버튼. `localStorage["pomodoro.goal.v1"]`에 `{ date, text, done }` 저장, 날짜가 바뀌면 새 목표 입력으로 초기화.
- **설계 판단**: 로그인·서버가 없는 정적 앱이므로 서버 저장 대신 브라우저 저장을 택함(개인정보가 서버로 나가지 않음). 대신 "브라우저 기록을 지우면 사라진다"는 한계를 README·안내에 명시.
- **검증**: 배포본에서 입력 → 새로고침 후 유지 → 체크 → 삭제 흐름 확인.

### 4차 — v1.3 종료 알림음 · 브라우저 알림 (이슈 #5 / PR #6 / `efd613a`)
- **문제**: 세션이 끝나도 소리·알림이 없음. `Enable Desktop Alerts` 버튼이 무반응.
- **원인**: `useTimer({ onExpire: () => console.warn("onExpire called") })` — 로그만 호출. 알림 버튼에는 핸들러가 없었고, `Select Sound`/`Select Volume`은 상태에 연결되지 않은 표시용 UI.
- **변경**: `app/lib/alarm.ts` 신규 — Web Audio 오실레이터(880Hz, 0.28초 × 3회) 비프음, `AudioContext` 잠금 해제(자동재생 정책 대응), `Notification.requestPermission()` 래퍼와 권한 상태 판별, `showTimerNotification()`. `AlarmSettingsCard`로 소리 ON/OFF·볼륨(10% 단위)·소리 테스트·알림 허용과 상태 문구 제공. 설정은 `pomodoro.settings.v1`에 저장.
- **한계 인지**: iOS Safari는 홈 화면에 추가한 웹앱에서만 알림이 동작 → 안내 문구에 명시.
- **검증**: 배포본에서 AudioContext 생성·재생 경로 확인(48kHz, `state: running`). 알림 권한을 거부한 상태에서 차단 안내 문구가 표시되는 흐름 확인.

### 5차 — v1.4 단축키 · 세션 카운터 · 다크모드 (이슈 #7, #8 / PR #9 / `c38903d`)
- **문제①**: 화면에 안내된 단축키(Space, Alt+P/S/L, Alt+R)가 동작하지 않음 → 안내만 있고 `keydown` 처리 코드가 없었음.
- **문제②**: 오늘 몇 번 집중했는지 알 수 없음(4개마다 긴 휴식 안내는 있는데 셀 방법이 없음), 다크모드 카드 경계 대비가 약하고 테마 토글에 라벨이 없음.
- **변경**: `window` keydown 리스너로 `Space`(시작/일시정지), `R`(초기화), `1`/`2`/`3`(모드 전환) 구현. 입력창·버튼 포커스 및 `Ctrl`/`Alt`/`Meta` 조합은 무시. `StatsProvider`로 날짜별 완료 개수 저장(뽀모도로 세션 종료 시에만 증가), 타이머 상단에 `오늘 완료 N개` + 4개 단위 점 표시. 테마에 라이트/다크 배경·표면 색 지정, 토글에 툴팁·`aria-label` 추가.
- **검증**: 배포본에서 1분 타이머 종료 후 카운터 증가, 단축키 동작, 목표 입력창에서 `Space` 입력 시 단축키가 동작하지 않는 것 확인.

### 6차 — v1.5 /login 정리 · 문서 최종 반영 (이슈 #10, #11 / PR #12 / `309fd89`)
- **문제①**: 상단 `로그인` 버튼 → `/login` 404. 이 앱은 계정 기능이 없는데 버튼이 남아 "가입해야 저장된다"는 오해를 만듦.
- **변경①**: `/login` 링크 제거, `AccountModal`로 교체 — "로그인 없이 쓰는 앱", 저장 위치(브라우저), 브라우저 기록 삭제 시 소실, 계정 기능 준비 시 로그인 예정 안내 + 피드백 링크.
- **문제②**: README·운영 로그가 1차에서 멈춰 있어 이슈·PR·커밋 이력을 알 수 없음.
- **변경②**: 이 문서와 README의 사이클 표를 1~6차로 갱신, 피드백 처리 표·배포 로그·트러블슈팅 정리, Before/After 스크린샷 경로 추가.

### 6차 후속 — v1.5.1 라이트 모드 대비 핫픽스 (이슈 #13 / PR #14 / `0ff78d6`)
- **문제**: v1.5를 라이트 모드로 써 보니 선택된 모드 버튼(`뽀모도로 25분`)의 글자가 진한 빨강 배경 위에서 거의 보이지 않음.
- **원인**: 모드 버튼 내부 `Typography`가 테마 기본 텍스트 색(거의 검정)을 사용해, `solid` + `danger` 배경을 따르지 않았음. 다크 모드에서는 기본 텍스트가 흰색이라 드러나지 않았던 문제.
- **변경**: 모드 버튼 내부 `Typography`에 `textColor="inherit"` 적용, 안내 모달 문구(`저장 위치` → `운영 기록`) 정리.
- **검증**: 배포본 라이트 모드에서 버튼 배경 `rgb(125,18,18)` / 글자 `rgb(255,255,255)` 대비 확인, 다크 모드도 재확인.

### 7차 — v1.6 사용자 설문 피드백 반영 (이슈 #15~#19 / PR #20 / `0bcb577`)
- **피드백 출처**: 구글 폼 사용자 설문 신규 응답 **10건**.

| 항목 | 결과 |
| --- | --- |
| 평균 만족도 | **4.1 / 5.0** (5점 3명, 4점 5명, 3점 2명) |
| 사용 기기 | PC/노트북 6명(60%) · 모바일 3명(30%) · 태블릿 1명(10%) |
| 유용했던 기능 | 한국어 UI·간편한 버튼, 키보드 단축키(Space/R/1·2·3), 다크/라이트 모드, 오늘 완료 카운터, 종료 알림음/브라우저 알림, 오늘의 목표 입력/체크 |
| 개선 의견 | ① 목표 완료 체크 버튼 ② 탭 제목에 남은 시간 ③ 집중/휴식 시간 커스텀 설정 ④ 하단 문구·로그인 버튼 용도·브라우저 데이터/캐시 삭제 시 기록 소실 안내 ⑤ (후속) 휴식 후 자동 시작 등 |

- **#15 오늘의 목표 완료 체크 버튼** (`GoalCard.tsx`): 목표 옆에 `완료 체크` 버튼 추가, 완료 시 `완료 취소`로 전환. 기존 체크박스와 같은 `done` 상태를 공유하고 `aria-label`을 붙임.
- **#16 탭 제목에 남은 시간** (`TimerApp.tsx`): `document.title`을 `mm:ss 집중 중/휴식 중/일시정지 · 뽀모도로 타이머`로 갱신, 준비 상태에서는 기본 제목으로 복귀.
- **#17 시간 커스텀 설정** (`SettingsModal.tsx`, `TimerApp.tsx`): 모드별 프리셋(집중 25·45·50·90분, 짧은 휴식 5·10·15분, 긴 휴식 10·15·20·30분) 추가, 타이머 아래 `시간 바꾸기` 버튼으로 설정 모달 바로 열기. 기존 1~180분 직접 입력 유지.
- **#18 하단 문구·로그인 버튼·기록 소실 안내** (`FooterFeedback.tsx`, `AccountModal.tsx`, `SettingsModal.tsx`): 하단을 `v1.6 · 설정과 기록은 이 브라우저에만 저장됩니다` + `브라우저 데이터·캐시를 지우면 오늘의 목표·설정·완료 기록이 사라져요.`로 정리. 상단 버튼을 `로그인 안내`로 바꿔 모달 첫 문단에서 용도를 설명.
- **#19 휴식 후 자동 시작** (`SettingsProvider.tsx`, `SettingsModal.tsx`, `TimerApp.tsx`): `autoStartNext` 설정(기본 꺼짐) 추가. 휴식 종료 시 알림 후 뽀모도로 모드로 전환해 자동 시작.
- **부가**: 설정 로딩 직후 이미 시작한 타이머가 리셋되던 제한 보완, `TipsCard` 안내 문구 갱신.
- **검증**: `bun x tsc --noEmit` 통과, `bun run lint` 경고·오류 없음, `bun run build` 성공(정적 export 5개 라우트). 배포 청크 `app/page-5f12be07b59b36ca.js`. 배포본에서 탭 제목(`24:59 집중 중` → `24:57 일시정지` → 초기화 시 기본 제목), 목표 `완료 체크`/`완료 취소` 및 새로고침 유지, `시간 바꾸기`→`50분` 프리셋 저장 후 모드 버튼·타이머·탭 제목 `50:00` 반영, 하단 안내 문구·`로그인 안내` 모달, 라이트/다크 화면을 실제 조작으로 확인.
- **스크린샷**: `docs/screenshots/v1.6-after.png`(라이트), `docs/screenshots/v1.6-after-dark.png`(다크).

### 7차 후속 — v1.6.1 휴식 후 자동 시작 핫픽스 (이슈 #21 / PR #22 / `a9ed365`)
- **문제**: v1.6 배포 검증에서 `휴식 후 자동 시작`을 켜고 1분 짧은 휴식을 끝까지 돌리자, `뽀모도로` 모드로 바뀌기만 하고 `준비됨` 상태로 멈췄음.
- **원인**: `onExpire` 안에서 `restart(next, true)`를 호출해도 `react-timer-hook`이 콜백 직후 `isRunning`을 `false`로 되돌림. 이어서 설정 변경(`minutes`)을 감지한 effect가 `resetTo(mode, false)`를 실행해 자동 시작을 덮어썼음.
- **변경**: `onExpire` 다음 틱(`setTimeout 50ms`)에서 `setMode("pomodoro")`와 `resetTo("pomodoro", true)`를 함께 적용.
- **검증**: `bun x tsc --noEmit`·`bun run lint`·`bun run build` 통과, 배포 청크 `app/page-eafa1755f1f8ae96.js`. 배포본에서 `짧은 휴식 1분` + 자동 시작 켜기 → 휴식 종료 후 `집중하는 중` 상태와 탭 제목 `50:00 집중 중 · 뽀모도로 타이머` 확인.

### 8차 — v1.7 2회차 사용자 설문 피드백 반영 (이슈 #23~#27 / PR #28 / `799e15b`)
- **피드백 출처**: 구글 폼 사용자 설문 **2회차 응답 10건**.

| 항목 | 결과 |
| --- | --- |
| 평균 만족도 | **4.10 / 5.0** |
| 사용 기기 | PC 7명 · 모바일 2명 · 태블릿 1명 |
| 주요 개선 의견 | ① 설정 저장 후 Space 키/포커스 충돌(2명) ② 세션 사이클 `N / 4` 표시·하루 목표 세션 수(2명) ③ 알림음 종류 선택(1·2차 연속) ④ 주간 통계·기록 파일 백업(1·2차 연속) ⑤ 목표 완료 체크 시인성·여러 목표 관리 |

- **#23 설정 저장 후 Space 키/포커스 충돌** (`app/lib/focus.ts`, `SettingsModal.tsx`, `TimerApp.tsx`): 설정 모달을 저장·닫기하면 포커스가 `시간 바꾸기` 등 트리거 버튼에 남아, `Space`가 타이머 시작 대신 설정창을 다시 열었음. 모달이 닫힌 다음 프레임에 타이머 시작 버튼(`#timer-primary-action`)으로 포커스를 옮기도록 수정. `저장`·`기본값`·`X`·`Esc`·바깥 클릭 모두 같은 경로.
- **#24 세션 사이클 `N / 4`·하루 목표 세션 수** (`TimerApp.tsx`, `SettingsProvider.tsx`, `SettingsModal.tsx`): 상단에 `세션 N / 4`와 4개 점(현재 세션 강조 테두리)을 표시. 집중 중에는 진행할 세션 번호, 휴식 중에는 방금 끝낸 세션 번호이며 4세션을 채우면 `긴 휴식 차례예요` 안내. 설정에 `하루 목표 세션 수`(기본 4개·1~20개, 프리셋 4·6·8개)를 추가하고 `오늘 목표 N / M개`·진행률 막대·달성 문구를 표시.
- **#25 알림음 종류 선택·미리듣기** (`app/lib/alarm.ts`, `AlarmSettingsCard.tsx`, `SettingsProvider.tsx`): Web Audio 프리셋 4종 — **맑은 벨**(E6 배음 벨 2회, 기본값) · **잔잔한 차임**(C5→E5→G5) · **부드러운 우드톤**(낮은 사인+트라이앵글 노크 2회) · **기본 비프**(880Hz × 3회). `종료 알림` 카드에서 선택하고 `미리듣기`로 확인, 선택은 `localStorage`에 저장되어 세션 종료 때 같은 소리로 재생.
- **#26 최근 7일 주간 통계·JSON 내보내기** (`StatsProvider.tsx`, `WeeklyStatsCard.tsx`, `app/lib/backup.ts`, `page.tsx`): 통계 저장을 날짜별 누적(`pomodoro.stats.v2`)으로 바꾸고 기존 오늘 기록(`pomodoro.stats.v1`)을 자동 이전. 최근 7일 날짜별 완료 수를 막대그래프·숫자로 보여 주고 7일 합계·하루 평균을 표시. `JSON 내보내기` 버튼은 설정·기록·목표를 담은 `pomodoro-backup-YYYYMMDD.json` 파일을 내려받음.
- **#27 목표 완료 체크 시인성·여러 목표 관리** (`GoalCard.tsx`): 오늘의 목표를 **목록(최대 8개, 각 80자)** 으로 관리. 각 목표에 큰 초록색 `완료 체크` 버튼(아이콘+굵은 글자, 46px 높이)을 두고 완료 시 `완료 취소`로 전환. `이번 세션 목표`를 지정·전환(재생 아이콘)하고 완료 수 `완료 N / M` 표시. v1.6의 한 줄 목표는 첫 번째 목표로 자동 이전.
- **부가**: 하단 버전 `v1.7`, `TipsCard` 새 기능 안내, `AccountModal`에 JSON 내보내기 안내 추가.
- **검증**: `bun x tsc --noEmit` 통과, `bun run lint` 경고·오류 없음, `bun run build` 성공(정적 export 5개 라우트). Vercel 배포본에서 ① 설정 `저장`·`Esc` 닫기 직후 포커스가 시작 버튼(`#timer-primary-action`)으로 옮겨지고 `Space`로 `집중하는 중`/일시정지 전환 ② 하루 목표 6개 설정 → `오늘 목표 0 / 6개`(17%) → 1분 집중 세션 완료 후 `오늘 완료 1개`·`세션 2 / 4` ③ `잔잔한 차임` 선택·미리듣기 → 새로고침 후 선택 유지 및 내보낸 JSON의 `soundPreset: "chime"` 확인 ④ JSON 내보내기 → 설정·목표가 담긴 백업 JSON 생성 ⑤ 목표 2개 등록·`이번 세션 목표` 전환·`완료 체크` → `완료 취소`/취소선/`완료 1 / 2`를 새로고침 후에도 유지.
- **스크린샷**: `docs/screenshots/v1.7-after.png`.

### 8차 후속 — v1.7.1 다크 모드 대비 핫픽스 (이슈 #29 / PR #30 / `ef73456`)
- **문제**: v1.7 배포 검증 중 다크 모드에서 `이번 세션 목표`로 지정된 목표 행 배경(`bgcolor: "success.50"`)이 밝게 남아 밝은 글자색과 겹쳐 문장이 거의 보이지 않음. 내보내기 완료 안내(`success.600`)도 다크 배경에서 대비가 약했음.
- **원인**: Joy UI의 50 단계 색은 다크 모드에서도 밝은 값으로 남는다.
- **변경**: `GoalCard.tsx`에서 이번 세션 목표 행 배경색을 제거하고 초록 테두리 + `이번 세션 목표` 칩으로만 구분. `WeeklyStatsCard.tsx`의 완료 안내를 테마 대응 `Alert`(success·soft)로 변경.
- **검증**: `bun x tsc --noEmit`·`bun run lint`·`bun run build` 통과, 다크 모드 배포본에서 목표 행 글자가 또렷하게 표시되는 것 확인.

### 8차 후속 — v1.7.2 주간 통계 막대·세션 점 표시 수정 (이슈 #31 / PR #32 / `7564724`)
- **문제**: v1.7 배포 검증 중 `최근 7일 기록`의 막대그래프와 타이머 상단 세션 사이클 점이 보이지 않고 숫자·요일만 표시됨.
- **원인**: Joy UI `Box`의 `sx`에 CSS에 없는 축약 속성 `bg`를 써서 배경색이 적용되지 않았음(계산된 `backgroundColor`가 투명). 세션 점은 v1.4부터 같은 속성을 사용해 함께 드러남.
- **변경**: `WeeklyStatsCard.tsx`(막대)와 `TimerApp.tsx`(세션 점)의 `bg`를 `bgcolor`로 수정. 오늘 막대는 빨강, 다른 날은 파랑, 0개는 회색으로 표시.
- **검증**: `bun x tsc --noEmit`·`bun run lint`·`bun run build` 통과, 배포본에서 오늘 막대(`rgb(196,28,28)`, 92px)·0개 막대(회색 6px)·세션 점(채워진 칸 빨강, 나머지 회색) 배경색 적용 확인. 최종 배포 청크 `page-5d3a2f563f22c5b1.js`.

### 9차 — v1.8 3회차 사용자 설문 피드백 반영 (이슈 #33~#37 / PR #38 / `82a35a3`)
- **피드백 출처**: 구글 폼 사용자 설문 **3회차 응답 10건**.

| 항목 | 결과 |
| --- | --- |
| 평균 만족도 | **4.30 / 5.0** |
| 사용 기기 | PC 7명 · 모바일 2명 · 태블릿 1명 |
| 주요 개선 의견 | ① `세션 목표`/`오늘 할 일` 용어 분리 ② `JSON 가져오기`(백업 복원) ③ 완료 항목 숨기기·할 일 순서 변경 ④ 보조 카드 접기/펼치기 ⑤ 최근 30일 통계·세션 목표 달성 축하 효과 |

- **#33 `세션 목표`·`오늘 할 일` 용어 분리** (`TimerApp.tsx`, `GoalCard.tsx`, `SettingsModal.tsx`, `TipsCard.tsx`, `FooterFeedback.tsx`, `AccountModal.tsx`): 타이머의 `오늘 목표 N / M개`를 **`세션 목표 N / M개`**(달성 문구·진행률 `aria-label` 포함)로 바꾸고, 할 일 카드의 제목 `오늘의 목표`를 **`오늘 할 일`**, `이번 세션 목표`를 **`이번 세션 할 일`**로 통일. 버튼·입력·툴팁·스크린리더 라벨의 `목표`도 `할 일`로 정리(`할 일 완료 체크`/`할 일 완료 취소`, `할 일 추가`, `할 일 수정`·`할 일 삭제`). 설정 모달은 `세션 목표 수 (하루)`. 저장 키(`pomodoro.goals.v2` 등)와 기존 데이터는 그대로 둠.
- **#34 JSON 가져오기(백업 복원)** (`WeeklyStatsCard.tsx`, `app/lib/backup.ts`, `app/providers/SettingsProvider.tsx`, `StatsProvider.tsx`, `GoalCard.tsx`, `app/lib/events.ts`): 백업 영역을 `백업 · 복원`으로 정리하고 `JSON 내보내기` 옆에 **`JSON 가져오기`** 버튼(숨김 `.json` 파일 입력, 512KB 제한) 추가. `parseBackupFile()`이 `app: "pomodoro"`·`backupVersion: 1` 스키마와 `settings`(durations 1~180분·볼륨 0~1·알림음 프리셋·세션 목표 1~20 등), `stats`(YYYY-MM-DD 날짜 키·0 이상 정수, v1.7 이전 `{date, completed}` 형식 지원), `goal`(최대 8개·각 80자, v1.6 한 줄 형식 지원)을 검증해 하나라도 잘못되면 아무것도 바꾸지 않고 이유를 돌려줌. 통과한 값은 `applyRestore()`가 `localStorage`에 쓰고 `pomodoro:restore` 이벤트로 설정·통계·할 일 상태를 즉시 다시 읽게 함. 할 일은 백업의 날짜와 무관하게 **오늘 목록**으로 복원. 성공 시 `백업을 복원했어요 — 설정 · 기록 N일 · 할 일 N개` 안내, 실패 시 오류 `Alert`. 내보내기 `appVersion`을 `v1.8`로 갱신.
- **#35 완료 항목 숨기기·할 일 순서 변경** (`GoalCard.tsx`, `app/lib/goals.ts`): 헤더에 **`완료 숨기기`** 체크박스(상태 `pomodoro.goals.prefs.v1`에 저장)를 추가하고, 켜면 완료한 할 일을 숨기며 `완료한 할 일 N개를 숨겼어요` 안내를 표시. 각 할 일 왼쪽의 드래그 핸들(`DragIndicatorIcon`, HTML5 drag/drop)로 끌어다 놓으면 순서가 바뀌고(대상 행 점선 강조), 키보드·모바일용 **위로 이동 / 아래로 이동** 아이콘 버튼(`aria-label`, 맨 위·맨 아래 비활성화)을 추가. 순서와 `이번 세션 할 일` 지정은 저장되어 유지.
- **#36 보조 카드 접기/펼치기(아코디언)** (`app/lib/collapse.ts`, `CollapseHeader.tsx`, `WeeklyStatsCard.tsx`, `AlarmSettingsCard.tsx`, `TipsCard.tsx`): `useCollapsed(id)` 훅으로 접힘 상태를 `pomodoro.collapsed.v1`에 저장하고, `CollapseHeader`(헤더 전체가 `aria-expanded`/`aria-controls` 토글 버튼, 화살표 회전)로 `집중 기록`·`종료 알림`·`사용 팁` 카드를 접고 펼침. 접혀 있어도 제목과 요약(기간별 합계·알림음 종류·안내 개수)은 헤더에 남고 기본은 펼침.
- **#37 최근 30일 통계 탭·세션 목표 달성 축하 효과** (`StatsProvider.tsx`, `WeeklyStatsCard.tsx`, `TimerApp.tsx`, `app/globals.css`): `buildLastDays()`로 일반화한 `last30Days`를 추가하고 통계 카드에 **`최근 7일` / `최근 30일`** 전환 탭을 넣음. 30일은 30개 막대그래프·합계·하루 평균(30일 기준)을 보여 주고 모바일에서는 오늘 외 숫자/날짜 라벨을 숨겨 넘침을 막음(스크린리더 라벨 유지). 집중 세션 완료로 `completedToday`가 `dailyGoal`에 처음 도달한 순간에만 **축하 배지**(`🎉 세션 목표 달성! 오늘 N / M개 완료`)와 **컨페티 16조각**을 4.2초간 표시. `@media (prefers-reduced-motion: reduce)`에서는 컨페티를 숨기고 애니메이션을 끔(정적 배지만 표시).
- **부가**: 하단 버전 `v1.8`, `TipsCard` 새 기능 안내 갱신, `AccountModal`에 `JSON 내보내기 → 가져오기` 안내.
- **검증**: `bun x tsc --noEmit` 통과, `bun run lint` 경고·오류 없음, `bun run build` 성공(정적 export 5개 라우트). Vercel 배포본(청크 `page-91effb5ed50127c2.js`)에서 ① 용어 분리 — `세션 목표 1 / 6개`·`오늘 할 일`·`이번 세션 할 일`·`할 일 완료 체크` 표시 ② `JSON 내보내기` → `pomodoro-backup-YYYYMMDD.json`(`appVersion: v1.8`) → 내용을 고친 파일(세션 목표 3·알림음 `wood`·짧은 휴식 7분·기록 3일·할 일 3개·지난 날짜)을 `JSON 가져오기`로 복원 → 즉시 `세션 목표 1 / 3개`·`알림음 부드러운 우드톤 · 70%`·`짧은 휴식 7분`·7일 합계 5개·할 일 3개(오늘 목록, `이번 세션 할 일` 유지) 반영과 `백업을 복원했어요 — 설정 · 기록 3일 · 할 일 3개` 안내, 새로고침 후 유지 확인. 잘못된 파일 3종(문법 오류·`app` 불일치·`dailyGoal: 99`)은 각각 오류 문구를 표시하고 기존 데이터를 바꾸지 않음 ③ `완료 숨기기` 켜기 → 완료 항목 숨김·안내 표시·새로고침 후 유지, 해제 후 `위로 이동`/`아래로 이동`으로 순서 변경·새로고침 후 유지 ④ `집중 기록`·`종료 알림`·`사용 팁` 접기 → 헤더 요약만 남김, 새로고침 후 접힘 유지, 펼치기 정상 ⑤ `최근 30일` 탭 → 30개 막대·`최근 30일 합계 1개 · 하루 평균 0.0개` 표시. 하루 세션 목표를 2·3으로 두고 1분 집중 세션을 완료해 달성 순간 `🎉 세션 목표 달성! 오늘 N / M개 완료` 배지·컨페티 16조각(`goal-confetti-fall`·`goal-pop`, 4.2초 뒤 제거) 확인, `prefers-reduced-motion` 규칙이 배포 CSS에 포함된 것 확인 ⑥ 다크 모드에서 통계 탭·`백업 · 복원` 버튼·복원 성공 `Alert`(대비 12.42)·제목(15.62) 모두 판독 가능, 막대 배경색(`rgb(196,28,28)`·`rgb(205,215,225)`) 적용 확인 후 라이트 모드도 재확인.
- **스크린샷**: `docs/screenshots/v1.8-after.png`(라이트), `docs/screenshots/v1.8-after-dark.png`(다크).

---

## 3. 받은 피드백 기록 / Feedback received

이슈 목록: <https://github.com/ozzora9/pomodoro/issues?q=label%3Afeedback>

| # | 이슈 | 유형 | 요약 | 처리 버전 | PR | 상태 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | [전체 UI가 영어이고 모바일에서 버튼·여백이 좁아요](https://github.com/ozzora9/pomodoro/issues/1) | 개선 | 한국어화, `25:0` 표시, 버튼 4개 정리, 모바일 여백, 설정 미반영 | v1.1 | #2 | ✅ Closed |
| 3 | [오늘 공부 목표 한 줄 입력 + 완료 체크](https://github.com/ozzora9/pomodoro/issues/3) | 새 기능 | 목표 입력·체크·저장 | v1.2 | #4 | ✅ Closed |
| 5 | [종료음 미동작 · 데스크톱 알림 버튼 무반응](https://github.com/ozzora9/pomodoro/issues/5) | 버그 | Web Audio 비프음, 알림 권한/표시 | v1.3 | #6 | ✅ Closed |
| 7 | [안내된 단축키가 동작하지 않음](https://github.com/ozzora9/pomodoro/issues/7) | 버그 | Space/R/1·2·3 구현 | v1.4 | #9 | ✅ Closed |
| 8 | [완료 개수 표시 + 다크모드 시인성](https://github.com/ozzora9/pomodoro/issues/8) | 개선 | 세션 카운터, 다크모드 대비/토글 | v1.4 | #9 | ✅ Closed |
| 10 | [로그인 버튼 → /login 404](https://github.com/ozzora9/pomodoro/issues/10) | 버그 | 안내 모달로 교체 | v1.5 | #12 | ✅ Closed |
| 11 | [README·운영 로그 최종 반영](https://github.com/ozzora9/pomodoro/issues/11) | 문서 | 1~6차 이력·트러블슈팅 정리 | v1.5 | #12 | ✅ Closed |
| 13 | [라이트 모드 모드 버튼 글자 대비](https://github.com/ozzora9/pomodoro/issues/13) | 버그 | 선택된 모드 버튼 글자가 배경에 묻힘 | v1.5.1 | #14 | ✅ Closed |
| 15 | [오늘의 목표 완료 체크 버튼](https://github.com/ozzora9/pomodoro/issues/15) | 개선(설문) | 목표 옆 `완료 체크`/`완료 취소` 버튼 | v1.6 | #20 | ✅ Closed |
| 16 | [탭 제목에 남은 시간 표시](https://github.com/ozzora9/pomodoro/issues/16) | 개선(설문) | `mm:ss 상태 · 뽀모도로 타이머` | v1.6 | #20 | ✅ Closed |
| 17 | [집중·휴식 시간 프리셋과 직접 입력](https://github.com/ozzora9/pomodoro/issues/17) | 개선(설문) | 모드별 프리셋 + `시간 바꾸기` 진입점 | v1.6 | #20 | ✅ Closed |
| 18 | [하단 문구·로그인 버튼 용도·기록 소실 안내](https://github.com/ozzora9/pomodoro/issues/18) | 개선(설문) | 하단 문구 정리, `로그인 안내`, 데이터/캐시 삭제 안내 | v1.6 | #20 | ✅ Closed |
| 19 | [휴식 후 다음 뽀모도로 자동 시작 토글](https://github.com/ozzora9/pomodoro/issues/19) | 개선(설문 후속) | 자동 시작 토글(기본 꺼짐) | v1.6 | #20 | ✅ Closed |
| 21 | [휴식 후 자동 시작이 `준비됨`에서 멈춤](https://github.com/ozzora9/pomodoro/issues/21) | 버그 | `onExpire` 직후 `isRunning=false` 덮어쓰기 수정 | v1.6.1 | #22 | ✅ Closed |
| 23 | [설정 저장 후 Space 포커스 충돌](https://github.com/ozzora9/pomodoro/issues/23) | 버그(설문 2회차) | 저장·닫기 후 포커스를 시작 버튼으로 이동 | v1.7 | #28 | ✅ Closed |
| 24 | [세션 사이클 `N / 4`·하루 목표 세션 수](https://github.com/ozzora9/pomodoro/issues/24) | 개선(설문 2회차) | 사이클 표시·하루 목표/진행률 | v1.7 | #28 | ✅ Closed |
| 25 | [알림음 종류 선택·미리듣기](https://github.com/ozzora9/pomodoro/issues/25) | 기능(설문 1·2회차) | 프리셋 4종 + 미리듣기 | v1.7 | #28 | ✅ Closed |
| 26 | [최근 7일 주간 통계·JSON 내보내기](https://github.com/ozzora9/pomodoro/issues/26) | 기능(설문 1·2회차) | 날짜별 누적·막대그래프·백업 | v1.7 | #28 | ✅ Closed |
| 27 | [목표 완료 체크 시인성·여러 목표 관리](https://github.com/ozzora9/pomodoro/issues/27) | 개선(설문 2회차) | 목표 목록(최대 8)·이번 세션 목표·강조 버튼 | v1.7 | #28 | ✅ Closed |
| 29 | [다크 모드 이번 세션 목표 행 글자 묻힘](https://github.com/ozzora9/pomodoro/issues/29) | 버그 | 배경색 제거·테두리/칩 구분, 테마 대응 Alert | v1.7.1 | #30 | ✅ Closed |
| 31 | [주간 통계 막대·세션 점 미표시](https://github.com/ozzora9/pomodoro/issues/31) | 버그 | `sx bg` → `bgcolor` | v1.7.2 | #32 | ✅ Closed |
| 33 | [타이머 '세션 목표'와 할 일 카드 '오늘 할 일' 용어 분리](https://github.com/ozzora9/pomodoro/issues/33) | 개선(설문 3회차) | `세션 목표`·`오늘 할 일`·`할 일` 용어 통일 | v1.8 | #38 | ✅ Closed |
| 34 | [JSON 가져오기(백업 복원) 기능](https://github.com/ozzora9/pomodoro/issues/34) | 기능(설문 3회차) | 스키마·필드 검증, 설정·기록·할 일 복원, 오류 안내 | v1.8 | #38 | ✅ Closed |
| 35 | [할 일 완료 항목 숨기기·순서 변경](https://github.com/ozzora9/pomodoro/issues/35) | 개선(설문 3회차) | `완료 숨기기` 토글·드래그 앤 드롭·위/아래 이동 버튼 | v1.8 | #38 | ✅ Closed |
| 36 | [통계·종료 알림·사용 팁 카드 접기/펼치기](https://github.com/ozzora9/pomodoro/issues/36) | 개선(설문 3회차) | 아코디언 헤더·접힘 상태 `localStorage` 저장 | v1.8 | #38 | ✅ Closed |
| 37 | [최근 30일 통계 탭·세션 목표 달성 축하 효과](https://github.com/ozzora9/pomodoro/issues/37) | 기능(설문 3회차) | 7일/30일 탭·축하 배지/컨페티(reduced-motion 존중) | v1.8 | #38 | ✅ Closed |

### 피드백 수집 채널

| 채널 | 방법 | 링크 |
| --- | --- | --- |
| 앱 화면 하단 링크 | 타이머 화면 아래 "💬 피드백 남기기 (GitHub Issues)" | <https://github.com/ozzora9/pomodoro/issues/new?template=feedback.md> |
| 저장소 Issues 탭 | New issue → 💬 피드백 / Feedback 템플릿 | <https://github.com/ozzora9/pomodoro/issues/new/choose> |
| 직접 사용 점검 | 배포본을 데스크톱·휴대폰에서 직접 써 보고 발견한 결함을 이슈로 등록 | <https://pomodoro-ps5j.vercel.app> |
| 사용자 설문 | 구글 폼으로 만족도(5점)·사용 기기·유용했던 기능·개선 의견 수집(1회차 v1.6 · 2회차 v1.7 · 3회차 v1.8에서 각 10건 반영) | 앱 하단 피드백 링크 공유 |

### 피드백 1건을 처리하는 순서

1. 이슈 접수 확인 → `feedback` 라벨, 유형(버그/개선/기능/문서) 분류
2. 이슈에 **"다음 버전(v1.x)에서 반영 예정 / 이번엔 보류"** 댓글로 처리 계획 회신
3. 브랜치 `feat/v1.x-...` 에서 수정 → `bun run build` 로컬 검증 → PR 생성 (본문에 관련 이슈 번호)
4. `main` 머지 → Vercel 자동 재배포 → 배포 URL에서 실제 동작 확인
5. 이슈에 **반영 내용·PR·커밋·배포 링크** 댓글 + 이슈 close
6. 위 1번 표와 4번 배포 로그 갱신, 필요하면 스크린샷을 `docs/screenshots/`에 추가

---

## 4. 배포 로그 / Deploy log

| 차수 | 버전 | 커밋(머지) | 검증 방법 | 배포 확인 |
| --- | --- | --- | --- | --- |
| 1차 | v1.0 | `40ae2e8` `32dbc77` `6ff80fc` | `bun run build` | HTTP 200, 저장소·CI·피드백 링크 세팅 |
| 2차 | v1.1 | `954c7d7` | `bun run build` (5 라우트 정적 export) | 문서 제목 `뽀모도로 타이머` 반영, 타이머 동작 |
| 3차 | v1.2 | `6f30c4e` | `bun run build` | 목표 입력·유지·체크 동작 |
| 4차 | v1.3 | `efd613a` | `bun run build` | AudioContext 재생 경로, 알림 권한 문구 |
| 5차 | v1.4 | `c38903d` | `bun run build` | 카운터·단축키·테마 동작 |
| 6차 | v1.5 | `309fd89` | `bun run build` | `/login` 404 제거, 안내 모달 동작, 최종 화면 캡처 |
| 핫픽스 | v1.5.1 | `0ff78d6` | `bun run build` | 라이트/다크 모드 모드 버튼 대비 확인 |
| 7차 | v1.6 | `0bcb577` | `bun x tsc --noEmit` · `bun run lint` · `bun run build` | 탭 제목·목표 완료 버튼·50분 설정·하단 안내·라이트/다크 확인(청크 `page-5f12be07b59b36ca.js`) |
| 핫픽스 | v1.6.1 | `a9ed365` | `bun x tsc --noEmit` · `bun run lint` · `bun run build` | 1분 짧은 휴식 + 자동 시작 → `집중하는 중` 자동 전환 확인(청크 `page-eafa1755f1f8ae96.js`) |
| 8차 | v1.7 | `799e15b` | `bun x tsc --noEmit` · `bun run lint` · `bun run build` | 배포본 5기능 조작 검증 — 포커스 이동→`Space` 시작/일시정지, `세션 2 / 4`·`오늘 목표 1 / 6개`, `잔잔한 차임` 선택 유지·미리듣기, 백업 JSON 생성, `완료 체크`/`완료 취소` |
| 핫픽스 | v1.7.1 | `ef73456` | `bun x tsc --noEmit` · `bun run lint` · `bun run build` | 다크 모드 목표 행 테두리·칩 표시, 테마 대응 `Alert` 확인 |
| 핫픽스 | v1.7.2 | `7564724` | `bun x tsc --noEmit` · `bun run lint` · `bun run build` | 주간 막대·세션 점 `bgcolor` 적용 확인(최종 청크 `page-5d3a2f563f22c5b1.js`) |
| 9차 | v1.8 | `82a35a3` | `bun x tsc --noEmit` · `bun run lint` · `bun run build` | 배포본 5기능 조작 검증 — 용어 분리, JSON 내보내기→수정→가져오기 복원·잘못된 파일 3종 오류, `완료 숨기기`·순서 이동, 카드 3종 접기/펼치기 유지, `최근 30일` 탭·세션 목표 달성 축하(배지·컨페티 16조각), 다크/라이트 대비 확인(청크 `page-91effb5ed50127c2.js`) |

---

## 5. 트러블슈팅 기록 / Troubleshooting

### 5.1 GitHub Actions 워크플로우 파일을 올릴 수 없음 (CI 권한)
- `ci.yml`(bun 설치 → `bun run build` → 정적 export 확인)을 작성했지만, 연결된 자격증명에 **`workflow` 스코프가 없어** `.github/workflows/` 파일 push가 거부되었습니다. 앱 설정의 권한 제한도 있어 이 저장소에는 워크플로우를 올리지 않았습니다.
- 대응: 빌드 검증을 **로컬 `bun install --frozen-lockfile` + `bun run build`** 와 **Vercel 빌드 로그**로 대체하고, 이 사실을 README와 이 문서에 남김. README의 CI 배지는 워크플로우가 추가되면 동작합니다.
- 남은 과제: 저장소 Settings → Actions에서 워크플로우를 직접 추가하거나 `workflow` 권한이 있는 토큰으로 push.

### 5.2 Next.js CVE-2025-66478 대응
- 의존성 점검에서 해당 CVE 영향 범위에 포함된 Next.js 버전을 확인 → `15.5.29`로 패치(`32dbc77`), `eslint-config-next`도 같은 버전으로 맞춤.
- `bun.lock`을 함께 갱신하고 `bun install --frozen-lockfile` → `bun run build`로 재현성 확인.

### 5.3 `extendTheme()`을 서버 컴포넌트에서 호출해 빌드 실패
- `app/layout.tsx`(서버 컴포넌트)에서 `extendTheme()`을 호출하자 `Attempted to call extendTheme() from the server but extendTheme is on the client` 오류로 정적 export가 실패.
- 대응: 테마 생성과 `CssVarsProvider`를 `app/providers/AppTheme.tsx`(클라이언트 컴포넌트)로 옮기고, `layout.tsx`는 `AppTheme`으로 children만 감싸도록 변경.

### 5.4 Joy UI에 `ToggleButton` 모듈이 없음
- `@mui/joy/ToggleButton`을 import하자 `Module not found` — Joy UI(5.0.0-beta.52)는 `ToggleButtonGroup`만 제공하고, 자식으로 일반 `Button`에 `value`를 주는 방식입니다.
- 대응: `ToggleButtonGroup` + `Button` 조합으로 모드 선택 UI 구현.

### 5.5 오디오·알림은 사용자 제스처가 필요
- Web Audio는 사용자 클릭 없이 `AudioContext`를 만들면 `suspended` 상태로 시작하고, 브라우저 알림은 권한 허용이 필요합니다.
- 대응: 시작 버튼 클릭 시 `unlockAudio()`로 컨텍스트를 미리 열고, 알림은 명시적 "알림 허용" 버튼으로만 요청. 권한이 차단된 경우 주소창 자물쇠에서 허용하도록 안내.

### 5.5 휴식 후 자동 시작이 `준비됨`에서 멈춤(v1.6.1)
- `react-timer-hook`의 `onExpire` 콜백이 반환된 직후 훅 내부에서 `isRunning`을 `false`로 되돌립니다. 콜백 안에서 `restart(next, true)`를 호출해도 이 처리에 덮어써지고, 모드 변경으로 `minutes`가 바뀐 `useEffect`가 `resetTo(mode, false)`를 다시 실행해 준비 상태가 되었습니다.
- 대응: 다음 틱(`setTimeout 50ms`)에서 모드 전환과 자동 시작을 함께 적용하는 v1.6.1 핫픽스로 해결했습니다.

### 5.6 다크 모드에서 `success.50` 배경이 밝게 남음(v1.7.1)
- 이번 세션 목표 행에 `bgcolor: "success.50"`을 쓰자 다크 모드에서도 밝은 민트색 배경이 남아 밝은 글자와 겹쳤습니다.
- 대응: 배경색을 빼고 초록 테두리·칩으로 표시. 완료 안내 문구는 `color: "success.600"` 대신 테마 대응 `Alert`로 바꿨습니다.

### 5.7 Joy UI `sx`의 `bg` 속성은 적용되지 않음(v1.7.2)
- `Box`의 `sx`에 `bg: "danger.500"`처럼 CSS에 없는 축약 속성을 쓰면 Emotion이 그대로 버려 배경색이 투명이 됩니다. v1.4의 세션 점도 같은 문제로 보이지 않았습니다.
- 대응: 두 곳 모두 MUI 시스템 속성인 `bgcolor`로 수정하고, 배포본에서 계산된 `backgroundColor`까지 확인했습니다.

### 5.8 `strict: false` 설정에서 판별 유니온 좁히기·Joy `ToggleButtonGroup` 값 타입(v1.8)
- `tsconfig.json`의 `strict: false`에서는 `{ ok: true; value } | { ok: false; error }`를 `if (!parsed.ok)`로 좁혀도 `error` 속성 접근이 타입 오류로 잡혔습니다. `if ("error" in parsed)`로 확인해 해결했습니다.
- Joy UI `ToggleButtonGroup`의 `value`는 문자열 계열만 받아 숫자 `7`/`30`을 넘기면 타입 오류가 났습니다. 버튼 `value`를 `"7"`/`"30"` 문자열로 두고 상태(`range: 7 | 30`)로 변환했습니다.
- HTML5 드래그 앤 드롭은 터치 기기에서 동작하지 않으므로, 같은 순서 변경을 `위로 이동`/`아래로 이동` 버튼과 공유해 모바일·키보드에서도 쓸 수 있게 했습니다.

---

## 6. 다음 사이클 준비 메모 (v1.9+)

- ~~**알림음 선택**~~ → v1.7에서 반영 완료(맑은 벨·잔잔한 차임·부드러운 우드톤·기본 비프 + 미리듣기).
- ~~**주간 통계**~~ → v1.7에서 반영 완료(최근 7일 막대그래프·합계·평균 + JSON 내보내기).
- ~~**JSON 가져오기(복원)**~~ → v1.8에서 반영 완료(스키마·필드 검증, 설정·기록·오늘 할 일 복원, 성공/오류 안내).
- ~~**월간 통계·축하 효과·카드 접기·완료 숨기기/순서 변경**~~ → v1.8에서 반영 완료.
- **계정·동기화**: 기기를 바꿔도 할 일·기록이 이어지려면 로그인과 서버 저장이 필요. 도입 시 개인정보 처리 방침과 저장 범위를 먼저 정할 것. (현재는 `로그인 안내` 모달)
- **PWA**: iOS에서 알림을 받으려면 홈 화면 추가형 웹앱(매니페스트·서비스워커)이 필요.
- **CI 복구**: 위 5.1 과제 해결 후 PR마다 자동 빌드 검증.
- **접근성 점검**: 키보드만으로 모든 조작 가능한지, 스크린리더 라벨이 충분한지 주기적으로 확인. v1.8의 드래그 핸들은 포인터 전용이라 `위로/아래로 이동` 버튼을 키보드 대안으로 두었고, v1.7에서 설정 모달 닫기 후 포커스 이동은 보완함. 단축키 안내 문구의 키 목록(`R`·`1·2·3`)과 실제 동작(예: `2`=짧은 휴식, `3`=긴 휴식)의 일치 여부를 함께 점검할 것.
