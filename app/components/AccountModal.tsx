"use client";

import * as React from "react";
import Button from "@mui/joy/Button";
import Link from "@mui/joy/Link";
import Modal from "@mui/joy/Modal";
import ModalClose from "@mui/joy/ModalClose";
import ModalDialog from "@mui/joy/ModalDialog";
import Stack from "@mui/joy/Stack";
import Typography from "@mui/joy/Typography";

const FEEDBACK_URL =
  "https://github.com/ozzora9/pomodoro/issues/new?template=feedback.md";

export default function AccountModal() {
  const [open, setOpen] = React.useState(false);

  return (
    <React.Fragment>
      <Button
        variant="solid"
        size="md"
        sx={{ minHeight: 40 }}
        onClick={() => setOpen(true)}
      >
        로그인
      </Button>

      <Modal open={open} onClose={() => setOpen(false)}>
        <ModalDialog sx={{ width: "100%", maxWidth: 420 }}>
          <ModalClose />
          <Typography level="title-lg">로그인 없이 쓰는 앱이에요</Typography>
          <Typography level="body-sm" sx={{ color: "text.secondary" }}>
            계정 기능이 아직 없습니다. 오늘의 목표, 타이머 설정, 완료 기록은
            모두 <strong>이 브라우저에만</strong> 저장돼요.
          </Typography>

          <Stack spacing={1} sx={{ mt: 1 }}>
            <Typography level="body-sm">
              · 브라우저 기록을 지우거나 시크릿 모드로 열면 목표·기록이 사라집니다.
            </Typography>
            <Typography level="body-sm">
              · 다른 기기와 기록을 함께 보려면 지금은 화면을 보고 옮겨 적어야 합니다.
            </Typography>
            <Typography level="body-sm">
              · 계정·서버 동기화가 준비되면 이 자리에서 로그인할 수 있게 됩니다.
            </Typography>
          </Stack>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ mt: 2 }}>
            <Button
              component="a"
              href={FEEDBACK_URL}
              target="_blank"
              rel="noopener noreferrer"
              variant="outlined"
              color="neutral"
              size="lg"
              sx={{ flex: 1, minHeight: 48 }}
            >
              필요한 기능 알려주기
            </Button>
            <Button
              size="lg"
              onClick={() => setOpen(false)}
              sx={{ minHeight: 48, minWidth: { sm: 96 } }}
            >
              확인
            </Button>
          </Stack>

          <Typography level="body-xs" sx={{ mt: 1, color: "text.tertiary" }}>
            운영 기록:{" "}
            <Link href="https://github.com/ozzora9/pomodoro" target="_blank" rel="noopener noreferrer">
              ozzora9/pomodoro
            </Link>
          </Typography>
        </ModalDialog>
      </Modal>
    </React.Fragment>
  );
}
