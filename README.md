# 🍅 Promodoro ⏲️

A simple and elegant Pomodoro Timer built with **Joy UI**, **react-timer-hook**, and **Next.js 15** to boost your productivity.  
[![Live Preview](https://img.shields.io/badge/Preview-Live-green)](https://simple-tomato-timer.vercel.app/)
[![CI](https://github.com/ozzora9/pomodoro/actions/workflows/ci.yml/badge.svg)](https://github.com/ozzora9/pomodoro/actions/workflows/ci.yml)

![Promodoro Preview](/preview1.png)
![Promodoro Preview](/preview2.png)

---

## 🍅 이 레포지토리에 대하여 / About this fork

**`ozzora9/pomodoro`**는 [**kamlendras/pomodoro**](https://github.com/kamlendras/pomodoro)를
**DevOps · 오픈소스 운영 실습(2026학년도 2학기 DevOps기반오픈소스SW 과제)** 목적으로 포크한 레포지토리입니다.

- 원작자의 **MIT 라이선스와 저작권 표시는 그대로 유지**합니다. ([LICENSE](LICENSE), © 2025 Kamlendra Singh)
- 원본 앱 체험: <https://simple-tomato-timer.vercel.app/>
- 앱을 써보고 남기는 **피드백은 GitHub Issues로 접수**합니다 → **[💬 피드백 남기기](https://github.com/ozzora9/pomodoro/issues/new?template=feedback.md)** (앱 화면 하단에도 링크가 있습니다)
- 개선 사이클과 배포 기록: [docs/ops-log.md](docs/ops-log.md)

> This repository is a fork of [kamlendras/pomodoro](https://github.com/kamlendras/pomodoro), kept for an
> open-source operations practice project. The original **MIT license and copyright notice are preserved**.
> Feedback is collected through **GitHub Issues** (Korean or English), and every release cycle is logged in
> [docs/ops-log.md](docs/ops-log.md).

| 항목 / Item | 내용 / Value |
| --- | --- |
| 배포 주소 / Live URL | <https://pomodoro-ps5j.vercel.app> |
| 저장소 / Repository | <https://github.com/ozzora9/pomodoro> |
| 원본 / Upstream | <https://github.com/kamlendras/pomodoro> |
| 라이선스 / License | MIT (원본과 동일 / same as upstream) |
| 피드백 / Feedback | [Issues · feedback 템플릿](https://github.com/ozzora9/pomodoro/issues/new?template=feedback.md) |
| 빌드 / CI | `bun install --frozen-lockfile` → `bun run build` (GitHub Actions) |

---

## Features ✨

- **Pomodoro Technique**: 25-minute work sessions followed by 5-minute breaks.
- **Customizable Durations**: Adjust work/break times in settings.
- **Responsive Design**: Works seamlessly on desktop and mobile.
- **Sound Notifications**: Gentle alerts when a session ends.
- **Pause/Resume**: Full control over your timer.
- **Progress Indicator**: Visual feedback for time remaining.

## Installation 🛠️

1. Clone the repository:
   ```bash
   git clone https://github.com/ozzora9/pomodoro.git
   cd pomodoro
   ```
2. Install dependencies (이 레포는 `bun.lock`을 사용합니다 / this repo uses bun):
   ```bash
   bun install
   ```
3. Run the development server:
   ```bash
   bun run dev
   ```
4. Production build (CI와 동일한 검증 / same check as CI):
   ```bash
   bun run build
   ```

> npm/yarn으로 설치하면 `bun.lock`과 의존성 버전이 달라질 수 있습니다. CI는 `bun install --frozen-lockfile`로 고정 검증합니다.

## Usage 🎮

1. **Set durations**: Click the settings icon to adjust work/break times.
2. **Start timer**: Click "Start" to begin your focus session.
3. **Take breaks**: The timer automatically switches between work and break modes.
4. **Reset**: Click "Reset" to return to default settings.
5. **피드백**: 화면 하단의 **💬 피드백 남기기 (GitHub Issues)** 링크로 의견을 남겨 주세요.

## Built With 🧰

- ⚛️ Next.js 15 (App Router)
- 🎨 Joy UI for sleek and modern components
- ⏱️ react-timer-hook for timer logic
- 🔋 TypeScript
- 🚀 Deployed on Vercel

## Contributing 🤝
Contributions are welcome!

1. Fork the project.
2. Create a feature branch (git checkout -b feat/amazing-feature).
3. Commit changes (git commit -m 'Add amazing feature').
4. Push to the branch (git push origin feat/amazing-feature).
5. Open a Pull Request.

버그·개선·기능 요청은 [피드백 이슈 템플릿](https://github.com/ozzora9/pomodoro/issues/new?template=feedback.md)으로도 받습니다.

## 🚀 배포·운영 로그 / Operations Log

각 사이클마다 **피드백 접수 → 수정 → CI 빌드 통과 → 자동 재배포 → 기록** 순서로 운영합니다.
자세한 내용은 [docs/ops-log.md](docs/ops-log.md)에 남기고, 아래 표는 요약입니다.

| 차수 | 날짜 | 버전 | 주요 변경 | 배포 | 받은 피드백 |
| --- | --- | --- | --- | --- | --- |
| 1차 | 2026-12-15 | v1.0 | 원본 포크 · 피드백 이슈 템플릿 · GitHub Actions CI · 앱 하단 피드백 링크 | [pomodoro-ps5j.vercel.app](https://pomodoro-ps5j.vercel.app) | – |
| 2차 | | v1.1 | | | |
| 3차 | | v1.2 | | | |
| 4차 | | v1.3 | | | |
| 5차 | | v1.4 | | | |
| 6차 | | v1.5 | | | |

### CI 상태 / Build status

- 워크플로우: [`.github/workflows/ci.yml`](.github/workflows/ci.yml)
- 트리거: `main` 브랜치 `push` · `pull_request` · 수동 실행(`workflow_dispatch`)
- 검증 명령: `bun install --frozen-lockfile` → `bun run build` (Next.js 정적 export까지 확인)

## License 📄

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.
(원본 저작권 표시 유지 / original copyright notice kept: © 2025 Kamlendra Singh)

## Acknowledgments 🙌

- [react-timer-hook](https://github.com/amrlabib/react-timer-hook) for robust timer logic  
- [Joy UI](https://mui.com/joy-ui/getting-started/) for beautiful React components  
- [kamlendras/pomodoro](https://github.com/kamlendras/pomodoro) — 이 포크의 원본 프로젝트 / original project

🌍 **Live Preview**: [https://simple-tomato-timer.vercel.app/](https://simple-tomato-timer.vercel.app/)

⭐ Star this repo if you found it useful!
