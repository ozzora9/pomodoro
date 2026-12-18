# 🍅 뽀모도로 타이머 (Pomodoro Timer)

**25분 집중 · 5분 휴식**으로 공부 리듬을 만드는 웹 뽀모도로 타이머입니다.
[Joy UI](https://mui.com/joy-ui/getting-started/), [react-timer-hook](https://github.com/amrlabib/react-timer-hook), Next.js 15(App Router, 정적 export)로 만들었고 **Vercel**에 배포되어 있습니다.

[![Live](https://img.shields.io/badge/Live-pomodoro--ps5j.vercel.app-brightgreen)](https://pomodoro-ps5j.vercel.app)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

- 배포 주소: <https://pomodoro-ps5j.vercel.app>
- 저장소: <https://github.com/ozzora9/pomodoro>
- 원본: <https://github.com/kamlendras/pomodoro>

---

## 🍅 이 레포지토리에 대하여 / About this fork

**`ozzora9/pomodoro`** 는 [**kamlendras/pomodoro**](https://github.com/kamlendras/pomodoro)를
**DevOps · 오픈소스 운영 실습(2026학년도 2학기 DevOps기반오픈소스SW 과제)** 목적으로 포크한 레포지토리입니다.

- 원작자의 **MIT 라이선스와 저작권 표시는 그대로 유지**합니다. ([LICENSE](LICENSE), © 2025 Kamlendra Singh)
- 포크 후 **10번의 운영 사이클(v1.0 → v1.9)** 을 돌며, 앱을 직접 써 보며 발견한 결함과 개선 요청을
  **GitHub Issue로 접수 → 브랜치에서 수정 → 빌드 검증 → PR → 머지 → Vercel 재배포 → 이슈에 결과 회신** 순서로 처리했습니다.
- v1.6에서는 **구글 폼 사용자 설문 1회차(10건)**, v1.7에서는 **2회차 설문(10건)**, v1.8에서는 **3회차 설문(10건)**, v1.9에서는 **4회차 설문(10건)** 의 정량·정성 피드백을 반영했습니다.
- 모든 사이클의 근거(이슈 번호 · PR 번호 · 커밋 해시 · 배포 URL)는 [docs/ops-log.md](docs/ops-log.md)에 남아 있습니다.
- 피드백은 GitHub Issues로 받습니다 → **[💬 피드백 남기기](https://github.com/ozzora9/pomodoro/issues/new?template=feedback.md)** (앱 화면 하단에도 링크가 있습니다)

| 항목 / Item | 내용 / Value |
| --- | --- |
| 배포 주소 / Live URL | <https://pomodoro-ps5j.vercel.app> |
| 저장소 / Repository | <https://github.com/ozzora9/pomodoro> |
| 원본 / Upstream | <https://github.com/kamlendras/pomodoro> |
| 라이선스 / License | MIT (원본과 동일 / same as upstream) |
| 피드백 / Feedback | [Issues · feedback 템플릿](https://github.com/ozzora9/pomodoro/issues/new?template=feedback.md) |
| 배포 / Deploy | Vercel · `main` push 시 자동 배포 (Next.js 정적 export) |
| 빌드 검증 / Build check | `bun install --frozen-lockfile` → `bun run build` |

> This repository is a fork of [kamlendras/pomodoro](https://github.com/kamlendras/pomodoro), kept for an
> open-source operations practice project. The original **MIT license and copyright notice are preserved**.
> Ten operations cycles (v1.0 → v1.9, including four user survey rounds with 10 responses each) are recorded in [docs/ops-log.md](docs/ops-log.md).

---

## 기능 ✨ (v1.9 기준)

- **뽀모도로 / 짧은 휴식 / 긴 휴식** 3가지 모드와 남은 시간·진행 막대 표시
- **타이머 길이 설정**: 모드별 1~180분, 자주 쓰는 **프리셋**(집중 25·45·50·90분 등), 타이머의 `시간 바꾸기` 진입점, 브라우저에 저장
- **세션 사이클·세션 목표**: 상단에 `세션 N / 4`와 4개 점(현재 세션 강조), 세션 목표 수(기본 4개·1~20개) 설정과 **`오늘 완료 · 세션 목표 N / M개` 단일 라벨**·진행률 막대. 하루 세션 목표를 채운 순간 가벼운 **축하 배지·컨페티** 표시(`prefers-reduced-motion` 존중)
- **오늘 할 일 목록**: 최대 8개까지 등록(각 80자), 할 일마다 큰 `완료 체크`/`완료 취소` 버튼, `이번 세션 할 일` 지정·전환(취소선), **`완료 숨기기`** 토글, **드래그 앤 드롭(40×40px 손잡이)·위/아래 이동 버튼**으로 순서 변경, 8개가 가득 차면 입력창 비활성화와 안내 문구 표시, 날짜가 바뀌면 새로 시작
- **브라우저 탭 제목**: 남은 시간(`mm:ss`)과 집중/휴식/일시정지 상태 표시
- **휴식 후 자동 시작**: 토글(기본 꺼짐)을 켜면 휴식 종료 후 다음 뽀모도로를 자동 시작
- **종료 알림음**: Web Audio 프리셋 4종(맑은 벨·잔잔한 차임·부드러운 우드톤·기본 비프), 켜고 끄기·볼륨 조절·`미리듣기`(접힌 `종료 알림` 카드 헤더에서도 바로 미리듣기)
- **브라우저 알림**: 권한 요청과 상태 안내(허용/차단/미지원), 세션 종료 시 데스크톱 알림
- **집중 기록(통계)**: `최근 7일` / `최근 30일` / **`주별(4주)`** 전환 탭, 날짜별·주별 완료 세션 수 막대그래프·합계·평균(30일 날짜 눈금은 첫날·5일 간격·오늘만 표시), `JSON 내보내기`·**`JSON 가져오기`**(스키마·필드 검증 후 설정·기록·오늘 할 일 복원, 잘못된 파일은 오류 안내)
- **보조 카드 접기/펼치기**: `집중 기록`·`종료 알림`·`사용 팁` 카드를 헤더 클릭으로 접고 펼침(상태 자동 저장·유지, 툴팁·`사용 팁` 안내), 접힌 상태에서도 동일한 `Card` 테두리·너비·패딩 유지
- **키보드 단축키**: `Space` 시작·일시정지, `R` 초기화, `1`·`2`·`3` 모드 전환 — 설정 모달을 닫으면 포커스가 시작 버튼으로 이동
- **오늘 완료한 뽀모도로 개수**와 4개 단위 진행 표시
- **다크 / 라이트 테마** 토글(툴팁·접근성 라벨 포함)
- **모바일 대응**: 좌우 여백, 48px 이상 터치 영역, 휴대폰에서 세로 배치
- **계정·서버 없음**: 할 일·설정·기록은 모두 브라우저 `localStorage`에만 저장. 하단에 `브라우저 데이터·캐시를 지우면 사라져요` 안내와 `로그인 안내` 버튼(계정 기능이 없는 이유 설명) 표시

---

## 운영 사이클 (1~10차 + 핫픽스) / Operations cycles

| 차수 | 버전 | 주요 변경 | 이슈 | PR | 커밋 | 배포 |
| --- | --- | --- | --- | --- | --- | --- |
| 1차 | v1.0 | 원본 포크 · MIT 표기 유지 · 피드백 이슈 템플릿 · 앱 하단 피드백 링크 · README/운영 로그 · Next.js 보안 패치(CVE-2025-66478) | – | – | `40ae2e8` `32dbc77` `6ff80fc` | ✅ |
| 2차 | v1.1 | 전체 UI 한국어화 · 남은 시간 표시(`25:0`→`25:00`) · 상태별 버튼 정리 · 모바일 여백/버튼 크기 · 설정 시간 실제 반영 | #1 | #2 | `954c7d7` | ✅ |
| 3차 | v1.2 | 오늘의 목표 한 줄 입력 + 완료 체크 · 날짜별 저장 | #3 | #4 | `6f30c4e` | ✅ |
| 4차 | v1.3 | 종료 알림음(Web Audio) ON/OFF·볼륨 · 브라우저 알림 권한/표시 · 권한 상태 안내 | #5 | #6 | `efd613a` | ✅ |
| 5차 | v1.4 | 키보드 단축키(Space/R/1·2·3) · 오늘 완료 세션 카운터 · 다크모드 대비·토글 정비 | #7 #8 | #9 | `c38903d` | ✅ |
| 6차 | v1.5 | `/login` 404 제거 → 로그인 없이 쓰는 앱 안내 모달 · README/운영 로그 최종 정리 · Before/After 스크린샷 | #10 #11 | #12 | `309fd89` | ✅ |
| 핫픽스 | v1.5.1 | 라이트 모드에서 선택된 모드 버튼 글자 대비 수정 · 안내 모달 문구 정리 | #13 | #14 | `0ff78d6` | ✅ |
| 7차 | v1.6 | 설문 10건 반영 — `완료 체크` 버튼 · 탭 제목 남은 시간 · 시간 프리셋/`시간 바꾸기` · 하단·`로그인 안내`·기록 소실 안내 · 휴식 후 자동 시작 | #15~#19 | #20 | `0bcb577` | ✅ |
| 핫픽스 | v1.6.1 | 휴식 후 자동 시작이 `준비됨`에서 멈추던 문제 수정 | #21 | #22 | `a9ed365` | ✅ |
| 8차 | v1.7 | 2회차 설문 응답 10건 반영 — 설정 후 Space 포커스 수정 · `세션 N / 4`·하루 목표 세션 수/진행률 · 알림음 프리셋 4종/미리듣기 · 최근 7일 통계/JSON 내보내기 · 목표 목록/완료 체크 강조 | #23~#27 | #28 | `799e15b` | ✅ |
| 핫픽스 | v1.7.1 | 다크 모드 `이번 세션 목표` 행 배경·내보내기 안내 대비 수정 | #29 | #30 | `ef73456` | ✅ |
| 핫픽스 | v1.7.2 | 주간 통계 막대·세션 사이클 점 미표시(`sx bg` → `bgcolor`) 수정 | #31 | #32 | `7564724` | ✅ |
| 9차 | v1.8 | 3회차 설문 응답 10건 반영 — `세션 목표`/`오늘 할 일` 용어 분리 · JSON 가져오기(복원) · 완료 숨기기/할 일 순서 변경 · 보조 카드 접기/펼치기 · 최근 30일 통계/달성 축하 | #33~#37 | #38 | `82a35a3` | ✅ |
| 10차 | v1.9 | 4회차 설문 응답 10건 반영 — `사용 팁` 카드 접힘 수정 · `오늘 완료 · 세션 목표` 단일 라벨 · 주별(4주) 통계/30일 눈금 · 접힌 알림 `미리듣기`·접힘 유지 안내 · 할 일 핸들 확대/8개 제한 안내 | #39~#43 | #44 | `bca8a20` | ✅ |

> 각 차수의 처리 순서·원인 분석·검증 방법은 [docs/ops-log.md](docs/ops-log.md)에 정리되어 있습니다.

---

## 사용자 설문 피드백 (1회차 10건 · 2회차 10건 · 3회차 10건 · 4회차 10건) / Survey

### 4회차 설문 (v1.9 반영)

| 항목 | 결과 |
| --- | --- |
| 평균 만족도 | **4.20 / 5.0** |
| 사용 기기 | PC 7명 · 모바일 2명 · 태블릿 1명 |
| 반영한 개선 의견 | ① `사용 팁` 카드 접힘 레이아웃 수정 ② 상단 `오늘 완료`·`세션 목표` 중복 표시 통합 ③ 30일 통계 `주별(4주)` 보기·날짜 눈금 간격 ④ 접힌 `종료 알림` 헤더의 `미리듣기`·접힘 상태 유지 안내 ⑤ 할 일 드래그 손잡이 확대·최대 8개 제한 안내 → **v1.9 (#39~#43)** |

### 3회차 설문 (v1.8 반영)

| 항목 | 결과 |
| --- | --- |
| 평균 만족도 | **4.30 / 5.0** |
| 사용 기기 | PC 7명 · 모바일 2명 · 태블릿 1명 |
| 반영한 개선 의견 | ① `세션 목표`/`오늘 할 일` 용어 분리 ② `JSON 가져오기`(백업 복원) ③ 완료 항목 숨기기·할 일 순서 변경 ④ 보조 카드 접기/펼치기 ⑤ 최근 30일 통계·세션 목표 달성 축하 효과 → **v1.8 (#33~#37)** |

### 2회차 설문 (v1.7 반영)

| 항목 | 결과 |
| --- | --- |
| 평균 만족도 | **4.10 / 5.0** |
| 사용 기기 | PC 7명 · 모바일 2명 · 태블릿 1명 |
| 반영한 개선 의견 | ① 설정 저장 후 Space 키/포커스 충돌 ② 세션 사이클 `N / 4`·하루 목표 세션 수 ③ 알림음 종류 선택·미리듣기 ④ 최근 7일 주간 통계·JSON 내보내기 ⑤ 목표 완료 체크 시인성·여러 목표 관리 → **v1.7 (#23~#27)** |

### 1회차 설문 (v1.6 반영)

| 항목 | 결과 |
| --- | --- |
| 평균 만족도 | **4.1 / 5.0** (5점 3명, 4점 5명, 3점 2명) |
| 사용 기기 | PC/노트북 6명(60%) · 모바일 3명(30%) · 태블릿 1명(10%) |
| 유용했던 기능 | 한국어 UI·간편한 버튼, 키보드 단축키(Space/R/1·2·3), 다크/라이트 모드, 오늘 완료 카운터, 종료 알림음/브라우저 알림, 오늘의 목표 입력/체크 |
| 반영한 개선 의견 | ① 목표 완료 체크 버튼 ② 탭 제목에 남은 시간 ③ 집중/휴식 시간 커스텀 설정 ④ 하단 문구·로그인 버튼 용도·브라우저 데이터 삭제 시 기록 소실 안내 ⑤ (후속) 휴식 후 자동 시작 → **v1.6 (#15~#19)** |
| 후속 반영 | 알림음 선택, 주간 통계 → **v1.7 (#25, #26)** |

---

## 스크린샷 / Screenshots

| v1.0 (before) | v1.9 (after, 라이트) |
| --- | --- |
| ![v1.0](docs/screenshots/v1.0-before.png) | ![v1.9](docs/screenshots/v1.9-after.png) |

![v1.9 다크 모드](docs/screenshots/v1.9-after-dark.png)

![v1.9 접힌 카드와 헤더 미리듣기](docs/screenshots/v1.9-after-collapsed.png)

v1.5.1·v1.6·v1.7·v1.8 스크린샷은 [docs/screenshots](docs/screenshots)에 함께 보관되어 있습니다.

---

## 설치와 실행 🛠️

```bash
# 1. 저장소 복제
git clone https://github.com/ozzora9/pomodoro.git
cd pomodoro

# 2. 의존성 설치 (이 레포는 bun.lock을 사용합니다)
bun install

# 3. 개발 서버
bun run dev

# 4. 프로덕션 빌드 (정적 export까지 확인)
bun run build
```

> npm/yarn으로 설치하면 `bun.lock`과 의존성 버전이 달라질 수 있습니다. CI·배포 검증은 `bun install --frozen-lockfile` 기준입니다.

## 사용법 🎮

1. 상단에서 **뽀모도로 / 짧은 휴식 / 긴 휴식** 중 하나를 고릅니다. (길이는 타이머 아래 **시간 바꾸기** 또는 ⚙ 설정에서 프리셋·직접 입력으로 변경)
2. **오늘 할 일**에 이번 세션에서 끝낼 일을 한 줄 적고 저장합니다. 다 마치면 **완료 체크** 버튼을 누르고, 필요하면 **완료 숨기기**로 완료한 할 일을 접거나 끌어서(또는 ↑↓ 버튼으로) 순서를 바꿉니다.
3. **시작**(또는 `Space`)을 누르면 카운트다운이 시작됩니다. 브라우저 탭 제목에서도 남은 시간을 볼 수 있습니다.
4. 세션이 끝나면 알림음·브라우저 알림으로 알려 줍니다. (알림은 "알림 허용" 버튼으로 권한 허용 필요)
5. 완료한 뽀모도로 개수는 타이머 위 **`오늘 완료 · 세션 목표 N / M개`** 단일 라벨에 표시되고, 4개를 채우면 긴 휴식을 권합니다. 설정에서 **휴식 후 자동 시작**을 켜면 휴식이 끝난 뒤 바로 다음 뽀모도로가 시작됩니다.
6. **집중 기록** 카드에서 최근 7일·30일·**주별(4주)** 통계를 확인하고, `JSON 내보내기`·`JSON 가져오기`로 설정·기록·오늘 할 일을 백업하거나 다른 기기에서 복원합니다. 통계·종료 알림·사용 팁 카드는 헤더를 눌러 접을 수 있고, 접은 상태는 브라우저에 자동 저장되며 접힌 `종료 알림` 카드에서도 헤더의 `미리듣기`를 누를 수 있습니다.
7. 할 일·설정·기록은 이 브라우저에만 저장되며, **브라우저 데이터·캐시를 지우면 사라집니다.**
8. 의견은 화면 하단 **💬 피드백 남기기 (GitHub Issues)** 로 남겨 주세요.

## 빌드·배포 🚀

| 항목 | 내용 |
| --- | --- |
| 배포 | Vercel · `main` 브랜치 push 시 자동 배포 (프로덕션: <https://pomodoro-ps5j.vercel.app>) |
| 빌드 | `bun run build` (Next.js `output: "export"` 정적 export) |
| 로컬 검증 | 사이클마다 PR 전에 `bun install --frozen-lockfile` + `bun run build` 통과 확인 |
| GitHub Actions CI | `.github/workflows/ci.yml`을 준비했지만 **저장소에 올리지 못했습니다**(연결 토큰에 `workflow` 권한이 없어 push가 거부됨). 워크플로우 파일을 테스트하려면 저장소 Settings → Actions에서 직접 추가하거나 `workflow` 권한이 있는 토큰으로 push해야 합니다. 그 전까지 빌드 검증은 **로컬 `bun run build` + Vercel 빌드 로그**로 수행합니다. |

## Built With 🧰

- ⚛️ Next.js 15 (App Router, static export)
- 🎨 Joy UI (MUI) 컴포넌트
- ⏱️ react-timer-hook 타이머 로직
- 🔔 Web Audio API · Notification API
- 🔋 TypeScript
- 🚀 Vercel

## Contributing 🤝

1. 이슈로 먼저 알려 주세요(버그·개선·기능). [피드백 템플릿](https://github.com/ozzora9/pomodoro/issues/new?template=feedback.md)
2. 브랜치를 만들고(`feat/v1.x-...`) 수정합니다.
3. `bun run build`로 검증한 뒤 PR을 올립니다. (PR 본문에 관련 이슈 번호)
4. 머지되면 Vercel이 자동 배포하고, 이슈에 배포 링크와 함께 결과를 남깁니다.

## License 📄

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.
(원본 저작권 표시 유지 / original copyright notice kept: © 2025 Kamlendra Singh)

## Acknowledgments 🙌

- [kamlendras/pomodoro](https://github.com/kamlendras/pomodoro) — 이 포크의 원본 프로젝트
- [react-timer-hook](https://github.com/amrlabib/react-timer-hook) — 타이머 로직
- [Joy UI](https://mui.com/joy-ui/getting-started/) — UI 컴포넌트
