"use client";

import * as React from "react";
import Button from "@mui/joy/Button";
import FormControl from "@mui/joy/FormControl";
import FormLabel from "@mui/joy/FormLabel";
import FormHelperText from "@mui/joy/FormHelperText";
import IconButton from "@mui/joy/IconButton";
import Input from "@mui/joy/Input";
import Modal from "@mui/joy/Modal";
import ModalClose from "@mui/joy/ModalClose";
import ModalDialog from "@mui/joy/ModalDialog";
import Stack from "@mui/joy/Stack";
import Typography from "@mui/joy/Typography";
import SettingsIcon from "@mui/icons-material/Settings";
import { ModeKey, useSettings } from "../providers/SettingsProvider";

const FIELDS: { key: ModeKey; label: string; hint: string }[] = [
  { key: "pomodoro", label: "집중 시간", hint: "기본 25분" },
  { key: "short", label: "짧은 휴식", hint: "기본 5분" },
  { key: "long", label: "긴 휴식", hint: "기본 10분" },
];

export default function SettingsModal() {
  const { settings, setDuration, resetSettings } = useSettings();
  const [open, setOpen] = React.useState(false);
  const [draft, setDraft] = React.useState<Record<ModeKey, string>>({
    pomodoro: String(settings.durations.pomodoro),
    short: String(settings.durations.short),
    long: String(settings.durations.long),
  });

  const openModal = () => {
    setDraft({
      pomodoro: String(settings.durations.pomodoro),
      short: String(settings.durations.short),
      long: String(settings.durations.long),
    });
    setOpen(true);
  };

  const save = () => {
    FIELDS.forEach(({ key }) => {
      const value = Number(draft[key]);
      if (Number.isFinite(value)) {
        setDuration(key, value);
      }
    });
    setOpen(false);
  };

  return (
    <React.Fragment>
      <IconButton
        size="md"
        variant="soft"
        color="neutral"
        aria-label="설정 열기"
        onClick={openModal}
      >
        <SettingsIcon />
      </IconButton>

      <Modal open={open} onClose={() => setOpen(false)}>
        <ModalDialog sx={{ width: "100%", maxWidth: 400 }}>
          <ModalClose />
          <Typography level="title-lg">설정</Typography>
          <Typography level="body-sm" sx={{ color: "text.secondary" }}>
            타이머 길이를 바꾸면 바로 적용되고, 이 브라우저에 저장돼요. (1~180분)
          </Typography>

          <Stack spacing={2} sx={{ mt: 1 }}>
            {FIELDS.map(({ key, label, hint }) => (
              <FormControl key={key}>
                <FormLabel>{label}</FormLabel>
                <Input
                  type="number"
                  slotProps={{
                    input: { min: 1, max: 180, inputMode: "numeric" },
                  }}
                  value={draft[key]}
                  onChange={(event) =>
                    setDraft((prev) => ({ ...prev, [key]: event.target.value }))
                  }
                  endDecorator="분"
                  size="lg"
                />
                <FormHelperText>{hint}</FormHelperText>
              </FormControl>
            ))}
          </Stack>

          <Stack direction="row" spacing={1.5} sx={{ mt: 2 }}>
            <Button onClick={save} size="lg" sx={{ flex: 1, minHeight: 48 }}>
              저장
            </Button>
            <Button
              onClick={() => {
                resetSettings();
                setOpen(false);
              }}
              size="lg"
              variant="outlined"
              color="neutral"
              sx={{ minHeight: 48 }}
            >
              기본값
            </Button>
          </Stack>
        </ModalDialog>
      </Modal>
    </React.Fragment>
  );
}
