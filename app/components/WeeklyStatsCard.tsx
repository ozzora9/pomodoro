"use client";

import * as React from "react";
import Alert from "@mui/joy/Alert";
import Box from "@mui/joy/Box";
import Button from "@mui/joy/Button";
import Card from "@mui/joy/Card";
import Stack from "@mui/joy/Stack";
import Typography from "@mui/joy/Typography";
import DownloadIcon from "@mui/icons-material/Download";
import { useStats } from "../providers/StatsProvider";
import { downloadBackup } from "../lib/backup";

export default function WeeklyStatsCard() {
  const { last7Days } = useStats();
  const [exportedFile, setExportedFile] = React.useState<string | null>(null);

  const total = React.useMemo(
    () => last7Days.reduce((sum, day) => sum + day.completed, 0),
    [last7Days],
  );
  const max = React.useMemo(
    () => last7Days.reduce((peak, day) => Math.max(peak, day.completed), 0),
    [last7Days],
  );
  const average = last7Days.length > 0 ? total / last7Days.length : 0;

  const handleExport = () => {
    try {
      const fileName = downloadBackup();
      setExportedFile(fileName);
    } catch {
      setExportedFile(null);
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
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1,
          flexWrap: "wrap",
        }}
      >
        <Typography level="title-md">최근 7일 기록</Typography>
        <Typography level="body-sm" sx={{ color: "text.tertiary" }}>
          7일 합계 {total}개 · 하루 평균 {average.toFixed(1)}개
        </Typography>
      </Box>

      <Box
        sx={{
          mt: 1.5,
          display: "grid",
          gridTemplateColumns: "repeat(7, minmax(0, 1fr))",
          gap: { xs: 0.5, sm: 1 },
          alignItems: "end",
        }}
      >
        {last7Days.map((day) => {
          const heightPx =
            max > 0 && day.completed > 0
              ? Math.max(10, Math.round((day.completed / max) * 92))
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
                gap: 0.5,
                minWidth: 0,
              }}
            >
              <Typography
                level="body-xs"
                sx={{
                  fontVariantNumeric: "tabular-nums",
                  fontWeight: day.isToday ? 700 : 400,
                  color: day.completed > 0 ? "text.primary" : "text.tertiary",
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
                    width: "68%",
                    height: heightPx,
                    borderRadius: "6px 6px 2px 2px",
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
              <Typography
                level="body-xs"
                sx={{
                  fontWeight: day.isToday ? 700 : 400,
                  color: day.isToday ? "text.primary" : "text.tertiary",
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
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1,
          flexWrap: "wrap",
        }}
      >
        <Box sx={{ minWidth: 0 }}>
          <Typography level="body-sm">기록 파일 백업</Typography>
          <Typography level="body-xs" sx={{ color: "text.tertiary" }}>
            설정·최근 기록·오늘의 목표를 JSON 파일 하나로 내보내요.
          </Typography>
        </Box>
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
      </Box>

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
    </Card>
  );
}
