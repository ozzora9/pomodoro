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
- 포크 후 **6번의 운영 사이클(v1.0 → v1.5)** 을 돌며, 앱을 직접 써 보며 발견한 결함과 개선 요청을
  **GitHub Issue로 접수 → 브랜치에서 수정 → 빌드 검증 → PR → 머지 → Vercel 재배포 → 이슈에 결과 회신** 순서로 처리했습니다.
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
> Six operations cycles (v1.0 → v1.5) are recorded in [docs/ops-log.md](docs/ops-log.md).

---

## 기능 ✨ (v1.5 기준)

- **뽀모도로 / 짧은 휴식 / 긴 휴식** 3가지 모드와 남은 시간·진행 막대 표시
- **타이머 길이 설정**: 모드별 1~180분, 브라우저에 저장
- **오늘의 목표**: 한 줄 입력(최대 80자) + 완료 체크(취소선), 날짜가 바뀌면 새로 입력
- **종료 알림음**: Web Audio API 비프음, 켜고 끄기·볼륨 조절·소리 테스트
- **브라우저 알림**: 권한 요청과 상태 안내(허용/차단/미지원), 세션 종료 시 데스크톱 알림
- **키보드 단축키**: `Space` 시작·일시정지, `R` 초기화, `1`·`2`·`3` 모드 전환
- **오늘 완료한 뽀모도로 개수**와 4개 단위 진행 표시
- **다크 / 라이트 테마** 토글(툴팁·접근성 라벨 포함)
- **모바일 대응**: 좌우 여백, 48px 이상 터치 영역, 휴대폰에서 세로 배치
- **계정·서버 없음**: 목표·설정·기록은 모두 브라우저 `localStorage`에만 저장

---

## 운영 사이클 (1~6차) / Operations cycles

| 차수 | 버전 | 주요 변경 | 이슈 | PR | 커밋 | 배포 |
| --- | --- | --- | --- | --- | --- | --- |
| 1차 | v1.0 | 원본 포크 · MIT 표기 유지 · 피드백 이슈 템플릿 · 앱 하단 피드백 링크 · README/운영 로그 · Next.js 보안 패치(CVE-2025-66478) | – | – | `40ae2e8` `32dbc77` `6ff80fc` | ✅ |
| 2차 | v1.1 | 전체 UI 한국어화 · 남은 시간 표시(`25:0`→`25:00`) · 상태별 버튼 정리 · 모바일 여백/버튼 크기 · 설정 시간 실제 반영 | #1 | #2 | `954c7d7` | ✅ |
| 3차 | v1.2 | 오늘의 목표 한 줄 입력 + 완료 체크 · 날짜별 저장 | #3 | #4 | `6f30c4e` | ✅ |
| 4차 | v1.3 | 종료 알림음(Web Audio) ON/OFF·볼륨 · 브라우저 알림 권한/표시 · 권한 상태 안내 | #5 | #6 | `efd613a` | ✅ |
| 5차 | v1.4 | 키보드 단축키(Space/R/1·2·3) · 오늘 완료 세션 카운터 · 다크모드 대비·토글 정비 | #7 #8 | #9 | `c38903d` | ✅ |
| 6차 | v1.5 | `/login` 404 제거 → 로그인 없이 쓰는 앱 안내 모달 · README/운영 로그 최종 정리 · Before/After 스크린샷 | #10 #11 | #12 | `309fd89` | ✅ |
| 핫픽스 | v1.5.1 | 라이트 모드에서 선택된 모드 버튼 글자 대비 수정 · 안내 모달 문구 정리 | #13 | #14 | `0ff78d6` | ✅ |

> 각 차수의 처리 순서·원인 분석·검증 방법은 [docs/ops-log.md](docs/ops-log.md)에 정리되어 있습니다.

---

## 스크린샷 / Screenshots

| v1.0 (before) | v1.5.1 (after, 라이트) |
| --- | --- |
| ![v1.0](docs/screenshots/v1.0-before.png) | ![v1.5](docs/screenshots/v1.5-after.png) |

![v1.5.1 다크 모드](docs/screenshots/v1.5-after-dark.png)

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

1. 상단에서 **뽀모도로 / 짧은 휴식 / 긴 휴식** 중 하나를 고릅니다. (길이는 ⚙ 설정에서 변경)
2. **오늘의 목표**에 이번 세션에서 끝낼 일을 한 줄 적고 저장합니다.
3. **시작**(또는 `Space`)을 누르면 카운트다운이 시작됩니다. **일시정지·계속**으로 멈출 수 있습니다.
4. 세션이 끝나면 알림음·브라우저 알림으로 알려 줍니다. (알림은 "알림 허용" 버튼으로 권한 허용 필요)
5. 완료한 뽀모도로 개수는 타이머 위 `오늘 완료 N개`에 표시되고, 4개를 채우면 긴 휴식을 권합니다.
6. 의견은 화면 하단 **💬 피드백 남기기 (GitHub Issues)** 로 남겨 주세요.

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
