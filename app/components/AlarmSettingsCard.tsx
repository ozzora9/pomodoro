"use client";

import * as React from "react";
import Alert from "@mui/joy/Alert";
import Box from "@mui/joy/Box";
import Button from "@mui/joy/Button";
import Card from "@mui/joy/Card";
import Stack from "@mui/joy/Stack";
import Switch from "@mui/joy/Switch";
import Slider from "@mui/joy/Slider";
import Typography from "@mui/joy/Typography";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import {
  getNotificationPermission,
  playAlarmTone,
  requestNotificationPermission,
} from "../lib/alarm";
import { useSettings } from "../providers/SettingsProvider";

type PermissionState = ReturnType<typeof getNotificationPermission>;

const PERMISSION_TEXT: Record<PermissionState, string> = {
  unsupported:
    "이 브라우저는 데스크톱 알림을 지원하지 않습니다. (iOS는 홈 화면에 추가한 웹앱에서만 알림이 동작해요)",
  default: "아직 알림을 허용하지 않았습니다. 버튼을 눌러 허용해 주세요.",
  granted: "알림이 허용되어 있어요. 세션이 끝나면 데스크톱 알림이 뜹니다.",
  denied:
    "알림이 차단되어 있습니다. 주소창 왼쪽 자물쇠(사이트 설정)에서 알림을 허용해 주세요.",
};

export default function AlarmSettingsCard() {
  const { settings, setSoundOn, setVolume, setNotifyOn } = useSettings();
  const [permission, setPermission] = React.useState<PermissionState>("default");

  React.useEffect(() => {
    setPermission(getNotificationPermission());
  }, []);

  const askPermission = async () => {
    const next = await requestNotificationPermission();
    setPermission(next);
    if (next === "granted") setNotifyOn(true);
  };

  return (
    <Card
      variant="outlined"
      sx={{
        width: "100%",
        maxWidth: 560,
        mx: "auto",
        p: { xs: 2, sm: 2.5 },
        borderRadius: { xs: "16px", sm: "20px" },
      }}
    >
      <Typography level="title-md" sx={{ mb: 1 }}>
        종료 알림
      </Typography>

      <Stack spacing={1.5}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 1,
          }}
        >
          <Stack direction="row" spacing={1} alignItems="center">
            <VolumeUpIcon fontSize="small" />
            <Typography level="body-md">종료 알림음</Typography>
          </Stack>
          <Switch
            checked={settings.soundOn}
            onChange={(event) => setSoundOn(event.target.checked)}
            slotProps={{ input: { "aria-label": "종료 알림음 켜기" } }}
          />
        </Box>

        {settings.soundOn ? (
          <Box sx={{ px: 0.5 }}>
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Typography level="body-sm" sx={{ minWidth: 44 }}>
                볼륨 {Math.round(settings.volume * 100)}%
              </Typography>
              <Slider
                value={Math.round(settings.volume * 100)}
                onChange={(_event, value) => setVolume((value as number) / 100)}
                min={0}
                max={100}
                step={10}
                aria-label="종료 알림음 볼륨"
                sx={{ flex: 1 }}
              />
              <Button
                size="sm"
                variant="soft"
                color="neutral"
                onClick={() => void playAlarmTone(settings.volume)}
              >
                소리 테스트
              </Button>
            </Stack>
          </Box>
        ) : null}

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 1,
            pt: 1,
            borderTop: "1px solid",
            borderColor: "divider",
          }}
        >
          <Stack direction="row" spacing={1} alignItems="center">
            <NotificationsActiveIcon fontSize="small" />
            <Typography level="body-md">브라우저 알림</Typography>
          </Stack>
          {permission === "granted" ? (
            <Switch
              checked={settings.notifyOn}
              onChange={(event) => setNotifyOn(event.target.checked)}
              slotProps={{ input: { "aria-label": "브라우저 알림 켜기" } }}
            />
          ) : (
            <Button
              size="sm"
              onClick={askPermission}
              disabled={permission === "unsupported"}
            >
              알림 허용
            </Button>
          )}
        </Box>

        {permission === "denied" ? (
          <Alert color="warning" size="sm">
            {PERMISSION_TEXT.denied}
          </Alert>
        ) : (
          <Typography level="body-xs" sx={{ color: "text.tertiary" }}>
            {PERMISSION_TEXT[permission]}
          </Typography>
        )}
      </Stack>
    </Card>
  );
}
