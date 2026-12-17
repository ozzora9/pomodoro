"use client";

import * as React from "react";
import Box from "@mui/joy/Box";
import Typography from "@mui/joy/Typography";

const FEEDBACK_URL =
  "https://github.com/ozzora9/pomodoro/issues/new?template=feedback.md";

export default function FooterFeedback() {
  return (
    <Box
      component="footer"
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 0.5,
        px: 2,
        pt: 1,
        pb: { xs: 3, sm: 2 },
      }}
    >
      <Typography
        component="a"
        href={FEEDBACK_URL}
        target="_blank"
        rel="noopener noreferrer"
        level="body-sm"
        sx={{
          py: 0.5,
          px: 1,
          opacity: 0.75,
          textDecoration: "none",
          borderBottom: "1px dashed currentColor",
          "&:hover": { opacity: 1 },
        }}
      >
        💬 피드백 남기기 (GitHub Issues)
      </Typography>
      <Typography level="body-xs" sx={{ color: "text.tertiary" }}>
        v1.1 · 오픈소스 운영 과제 배포본
      </Typography>
    </Box>
  );
}
