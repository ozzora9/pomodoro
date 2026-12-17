# 🚀 운영 로그 / Operations Log

- 레포지토리: <https://github.com/ozzora9/pomodoro> (원본: <https://github.com/kamlendras/pomodoro>, MIT)
- 배포: <https://pomodoro-ps5j.vercel.app> — `main` push → Vercel 자동 배포
- 운영 목표: **6회 배포 사이클(v1.0 → v1.5)** 동안 앱을 직접 쓰며 찾은 결함·개선 요청을 근거로 개선하고, 매 사이클의 근거를 기록으로 남긴다.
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
| 핫픽스 | v1.5.1 | 라이트 모드에서 선택된 모드 버튼 글자 대비 수정 · 로그인 안내 모달 문구 정리 | #13 | #14 | `0ff78d6` | <https://pomodoro-ps5j.vercel.app> | ✅ |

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

### 피드백 수집 채널

| 채널 | 방법 | 링크 |
| --- | --- | --- |
| 앱 화면 하단 링크 | 타이머 화면 아래 "💬 피드백 남기기 (GitHub Issues)" | <https://github.com/ozzora9/pomodoro/issues/new?template=feedback.md> |
| 저장소 Issues 탭 | New issue → 💬 피드백 / Feedback 템플릿 | <https://github.com/ozzora9/pomodoro/issues/new/choose> |
| 직접 사용 점검 | 배포본을 데스크톱·휴대폰에서 직접 써 보고 발견한 결함을 이슈로 등록 | <https://pomodoro-ps5j.vercel.app> |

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

---

## 6. 다음 사이클 준비 메모 (v1.6+)

- **계정·동기화**: 기기를 바꿔도 목표·기록이 이어지려면 로그인과 서버 저장이 필요. 도입 시 개인정보 처리 방침과 저장 범위를 먼저 정할 것. (현재는 `/login` 대신 안내 모달)
- **PWA**: iOS에서 알림을 받으려면 홈 화면 추가형 웹앱(매니페스트·서비스워커)이 필요.
- **통계 화면**: 주간/월간 집중 시간 그래프.
- **CI 복구**: 위 5.1 과제 해결 후 PR마다 자동 빌드 검증.
- **접근성 점검**: 키보드만으로 모든 조작 가능한지, 스크린리더 라벨이 충분한지 주기적으로 확인.
- **알려진 제한(수정 예정)**: 페이지를 연 직후 저장된 설정이 적용되기 전(수십 ms)에 `시작`을 누르면, 설정 로딩 시점에 타이머가 저장된 길이로 한 번 리셋될 수 있음. v1.6에서 "이미 시작한 타이머는 설정 로딩으로 리셋하지 않도록" 수정 예정.
