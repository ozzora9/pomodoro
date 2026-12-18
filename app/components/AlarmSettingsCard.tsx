"use client";

import * as React from "react";
import Alert from "@mui/joy/Alert";
import Box from "@mui/joy/Box";
import Button from "@mui/joy/Button";
import Card from "@mui/joy/Card";
import Stack from "@mui/joy/Stack";
import Switch from "@mui/joy/Switch";
import Slider from "@mui/joy/Slider";
import ToggleButtonGroup from "@mui/joy/ToggleButtonGroup";
import Typography from "@mui/joy/Typography";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import {
  SOUND_PRESETS,
  SoundPreset,
  getNotificationPermission,
  playAlarmTone,
  requestNotificationPermission,
} from "../lib/alarm";
import { useSettings } from "../providers/SettingsProvider";
import { useCollapsed } from "../lib/collapse";
import CollapseHeader from "./CollapseHeader";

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
  const { settings, setSoundOn, setVolume, setNotifyOn, setSoundPreset } =
    useSettings();
  const { collapsed, toggle } = useCollapsed("alarm");
  const [permission, setPermission] = React.useState<PermissionState>("default");

  React.useEffect(() => {
    setPermission(getNotificationPermission());
  }, []);

  const askPermission = async () => {
    const next = await requestNotificationPermission();
    setPermission(next);
    if (next === "granted") setNotifyOn(true);
  };

  const selectedPreset =
    SOUND_PRESETS.find((preset) => preset.id === settings.soundPreset) ??
    SOUND_PRESETS[0];

  const selectPreset = (value: SoundPreset | null) => {
    if (!value) return;
    setSoundPreset(value);
    // 고른 소리를 바로 들려 미리듣기 역할도 겸한다.
    void playAlarmTone(settings.volume, value);
  };

  const preview = () => {
    void playAlarmTone(settings.volume, settings.soundPreset);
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
      <CollapseHeader
        controlId="alarm-panel"
        title="종료 알림"
        open={!collapsed}
        onToggle={toggle}
        action={
          collapsed ? (
            <Button
              size="sm"
              variant="soft"
              color="neutral"
              onClick={(event) => {
                // 헤더 토글 버튼으로 이벤트가 번지지 않게 해 카드가 열리지 않는다.
                event.stopPropagation();
                preview();
              }}
              startDecorator={<PlayArrowIcon fontSize="small" />}
              aria-label={`${selectedPreset.label} 미리듣기`}
              sx={{
                minHeight: 44,
                minWidth: 96,
                px: 1.75,
                fontSize: "0.875rem",
                fontWeight: 600,
                whiteSpace: "nowrap",
              }}
            >
              미리듣기
            </Button>
          ) : undefined
        }
      >
        <Typography level="title-md">종료 알림</Typography>
        <Typography level="body-sm" sx={{ color: "text.tertiary" }}>
          {settings.soundOn
            ? `알림음 ${selectedPreset.label} · ${Math.round(settings.volume * 100)}%`
            : "알림음 꺼짐"}
        </Typography>
      </CollapseHeader>

      {!collapsed ? (
        <Box id="alarm-panel" sx={{ mt: 1 }}>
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

        <Box
          sx={{
            pt: 1,
            borderTop: "1px solid",
            borderColor: "divider",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 1,
              mb: 0.75,
            }}
          >
            <Typography level="body-sm" sx={{ fontWeight: 600 }}>
              알림음 종류
            </Typography>
            <Button
              size="sm"
              variant="soft"
              color="neutral"
              onClick={preview}
              startDecorator={<PlayArrowIcon fontSize="small" />}
              aria-label={`${selectedPreset.label} 미리듣기`}
              sx={{
                minHeight: 44,
                minWidth: 96,
                px: 1.75,
                fontSize: "0.875rem",
                fontWeight: 600,
                whiteSpace: "nowrap",
              }}
            >
              미리듣기
            </Button>
          </Box>
          <ToggleButtonGroup
            value={settings.soundPreset}
            onChange={(_event, value) => selectPreset(value as SoundPreset | null)}
            size="sm"
            spacing={0.75}
            aria-label="알림음 종류 선택"
            sx={{ width: "100%", flexWrap: "wrap", rowGap: 0.75 }}
          >
            {SOUND_PRESETS.map((preset) => {
              const selected = settings.soundPreset === preset.id;
              return (
                <Button
                  key={preset.id}
                  value={preset.id}
                  variant={selected ? "solid" : "outlined"}
                  color={selected ? "primary" : "neutral"}
                  sx={{ flex: "1 1 calc(50% - 0.4rem)", minHeight: 40 }}
                >
                  {preset.label}
                </Button>
              );
            })}
          </ToggleButtonGroup>
          <Typography
            level="body-xs"
            sx={{ mt: 0.75, color: "text.tertiary" }}
          >
            {selectedPreset.label} — {selectedPreset.description}
          </Typography>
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
        </Box>
      ) : null}
    </Card>
  );
}
