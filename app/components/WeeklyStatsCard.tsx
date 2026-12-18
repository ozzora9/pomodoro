"use client";

import * as React from "react";
import Alert from "@mui/joy/Alert";
import Box from "@mui/joy/Box";
import Button from "@mui/joy/Button";
import Card from "@mui/joy/Card";
import Stack from "@mui/joy/Stack";
import ToggleButtonGroup from "@mui/joy/ToggleButtonGroup";
import Typography from "@mui/joy/Typography";
import DownloadIcon from "@mui/icons-material/Download";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import { useStats } from "../providers/StatsProvider";
import {
  applyRestore,
  describeRestore,
  downloadBackup,
  parseBackupFile,
} from "../lib/backup";
import { useCollapsed } from "../lib/collapse";
import CollapseHeader from "./CollapseHeader";

type Range = 7 | 30;

type Notice = {
  color: "success" | "danger";
  message: string;
};

const MAX_IMPORT_BYTES = 512 * 1024;

export default function WeeklyStatsCard() {
  const { last7Days, last30Days } = useStats();
  const { collapsed, toggle } = useCollapsed("stats");
  const [range, setRange] = React.useState<Range>(7);
  const [exportedFile, setExportedFile] = React.useState<string | null>(null);
  const [restoreNotice, setRestoreNotice] = React.useState<Notice | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);

  const isMonthly = range === 30;
  const days = isMonthly ? last30Days : last7Days;

  const total = React.useMemo(
    () => days.reduce((sum, day) => sum + day.completed, 0),
    [days],
  );
  const max = React.useMemo(
    () => days.reduce((peak, day) => Math.max(peak, day.completed), 0),
    [days],
  );
  const average = days.length > 0 ? total / days.length : 0;

  const handleExport = () => {
    try {
      const fileName = downloadBackup();
      setExportedFile(fileName);
      setRestoreNotice(null);
    } catch {
      setExportedFile(null);
    }
  };

  const openFilePicker = () => {
    setRestoreNotice(null);
    fileInputRef.current?.click();
  };

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const input = event.currentTarget;
    const file = input.files?.[0];
    // 같은 파일을 다시 골라도 change 이벤트가 오도록 비워 둔다.
    input.value = "";
    if (!file) return;
    setExportedFile(null);
    setRestoreNotice(null);

    if (file.size > MAX_IMPORT_BYTES) {
      setRestoreNotice({
        color: "danger",
        message: `백업 파일이 너무 커요. 뽀모도로에서 내보낸 JSON 파일(${Math.round(MAX_IMPORT_BYTES / 1024)}KB 이하)을 올려 주세요.`,
      });
      return;
    }

    try {
      const text = await file.text();
      const parsed = parseBackupFile(text);
      if ("error" in parsed) {
        setRestoreNotice({ color: "danger", message: parsed.error });
        return;
      }
      const summary = applyRestore(parsed.data);
      setRestoreNotice({ color: "success", message: describeRestore(summary) });
    } catch {
      setRestoreNotice({
        color: "danger",
        message: "파일을 읽거나 복원하는 중 문제가 생겼어요. 다시 시도해 주세요.",
      });
    }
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
        controlId="stats-panel"
        title="집중 기록"
        open={!collapsed}
        onToggle={toggle}
      >
        <Typography level="title-md">집중 기록</Typography>
        <Typography level="body-sm" sx={{ color: "text.tertiary" }}>
          최근 {range}일 합계 {total}개 · 하루 평균 {average.toFixed(1)}개
        </Typography>
      </CollapseHeader>

      {!collapsed ? (
        <Box id="stats-panel">
          <Box
            sx={{
              mt: 1.5,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 1,
              flexWrap: "wrap",
            }}
          >
            <ToggleButtonGroup
              value={String(range)}
              onChange={(_event, value) => {
                if (value === "7") setRange(7);
                if (value === "30") setRange(30);
              }}
              size="sm"
              spacing={0.75}
              aria-label="통계 기간 선택"
            >
              <Button value="7" sx={{ minHeight: 36 }}>
                최근 7일
              </Button>
              <Button value="30" sx={{ minHeight: 36 }}>
                최근 30일
              </Button>
            </ToggleButtonGroup>
            <Typography level="body-xs" sx={{ color: "text.tertiary" }}>
              {isMonthly ? "최근 30일 기준" : "최근 7일 기준"}
            </Typography>
          </Box>

          <Box
            sx={{
              mt: 1.5,
              display: "grid",
              gridTemplateColumns: `repeat(${days.length}, minmax(0, 1fr))`,
              gap: isMonthly ? { xs: 0.125, sm: 0.375 } : { xs: 0.5, sm: 1 },
              alignItems: "end",
            }}
          >
            {days.map((day) => {
              const heightPx =
                max > 0 && day.completed > 0
                  ? Math.max(
                      isMonthly ? 8 : 10,
                      Math.round((day.completed / max) * 92),
                    )
                  : 6;
              return (
                <Box
                  key={day.date}
                  role="img"
                  aria-label={`${day.date} ${day.weekday}요일 완료 ${day.completed}개`}
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: isMonthly ? 0.25 : 0.5,
                    minWidth: 0,
                  }}
                >
                  <Typography
                    level="body-xs"
                    sx={{
                      fontVariantNumeric: "tabular-nums",
                      fontWeight: day.isToday ? 700 : 400,
                      lineHeight: 1.2,
                      ...(isMonthly
                        ? {
                            fontSize: "0.6rem",
                            display: {
                              xs: day.isToday ? "block" : "none",
                              sm: "block",
                            },
                          }
                        : {}),
                      color:
                        day.completed > 0 ? "text.primary" : "text.tertiary",
                    }}
                  >
                    {day.completed}
                  </Typography>
                  <Box
                    sx={{
                      width: "100%",
                      maxWidth: 34,
                      height: 96,
                      display: "flex",
                      alignItems: "flex-end",
                      justifyContent: "center",
                    }}
                  >
                    <Box
                      sx={{
                        width: isMonthly ? "74%" : "68%",
                        height: heightPx,
                        borderRadius: isMonthly
                          ? "3px 3px 1px 1px"
                          : "6px 6px 2px 2px",
                        bgcolor:
                          day.isToday && day.completed > 0
                            ? "danger.500"
                            : day.completed > 0
                              ? "primary.400"
                              : "neutral.300",
                        opacity: day.completed > 0 ? 1 : 0.55,
                        transition: "height 200ms ease",
                      }}
                    />
                  </Box>
                  {isMonthly ? (
                    <Typography
                      level="body-xs"
                      sx={{
                        fontSize: "0.6rem",
                        lineHeight: 1.2,
                        whiteSpace: "nowrap",
                        fontWeight: day.isToday ? 700 : 400,
                        color: day.isToday ? "text.primary" : "text.tertiary",
                        display: {
                          xs: day.isToday ? "block" : "none",
                          sm: "block",
                        },
                      }}
                    >
                      {day.isToday
                        ? "오늘"
                        : String(Number(day.date.slice(8, 10)))}
                    </Typography>
                  ) : (
                    <>
                      <Typography
                        level="body-xs"
                        sx={{
                          fontWeight: day.isToday ? 700 : 400,
                          color: day.isToday
                            ? "text.primary"
                            : "text.tertiary",
                        }}
                      >
                        {day.isToday ? "오늘" : day.weekday}
                      </Typography>
                      <Typography
                        level="body-xs"
                        sx={{
                          display: { xs: "none", sm: "block" },
                          fontSize: "0.65rem",
                          color: "text.tertiary",
                          opacity: 0.8,
                        }}
                      >
                        {day.date.slice(5).replace("-", "/")}
                      </Typography>
                    </>
                  )}
                </Box>
              );
            })}
          </Box>

          <Box
            sx={{
              mt: 1.5,
              pt: 1.5,
              borderTop: "1px solid",
              borderColor: "divider",
              display: "flex",
              alignItems: { xs: "stretch", sm: "center" },
              flexDirection: { xs: "column", sm: "row" },
              justifyContent: "space-between",
              gap: 1,
              flexWrap: "wrap",
            }}
          >
            <Box sx={{ minWidth: 0 }}>
              <Typography level="body-sm">백업 · 복원</Typography>
              <Typography level="body-xs" sx={{ color: "text.tertiary" }}>
                설정·최근 기록·오늘 할 일을 JSON 파일로 내보내거나, 내보낸
                파일을 불러와 복원해요.
              </Typography>
            </Box>
            <Stack
              direction="row"
              spacing={1}
              sx={{ flexWrap: "wrap", rowGap: 1 }}
            >
              <Button
                size="sm"
                variant="soft"
                color="neutral"
                onClick={handleExport}
                startDecorator={<DownloadIcon fontSize="small" />}
                sx={{ minHeight: 40, whiteSpace: "nowrap" }}
              >
                JSON 내보내기
              </Button>
              <Button
                size="sm"
                variant="outlined"
                color="neutral"
                onClick={openFilePicker}
                startDecorator={<UploadFileIcon fontSize="small" />}
                sx={{ minHeight: 40, whiteSpace: "nowrap" }}
              >
                JSON 가져오기
              </Button>
            </Stack>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleFileChange}
              style={{ display: "none" }}
              aria-hidden
              tabIndex={-1}
            />
          </Box>

          <Typography
            level="body-xs"
            sx={{ mt: 0.75, color: "text.tertiary" }}
          >
            가져오면 이 브라우저의 설정·기록·오늘 할 일이 백업 파일 내용으로
            바뀌어요.
          </Typography>

          {exportedFile ? (
            <Alert
              size="sm"
              color="success"
              variant="soft"
              role="status"
              sx={{ mt: 1, fontSize: "0.78rem" }}
            >
              {exportedFile} 파일을 내보냈어요. 다운로드 폴더를 확인해 주세요.
            </Alert>
          ) : null}

          {restoreNotice ? (
            <Alert
              size="sm"
              color={restoreNotice.color}
              variant="soft"
              role={restoreNotice.color === "danger" ? "alert" : "status"}
              sx={{ mt: 1, fontSize: "0.78rem" }}
            >
              {restoreNotice.message}
            </Alert>
          ) : null}
        </Box>
      ) : null}
    </Card>
  );
}
