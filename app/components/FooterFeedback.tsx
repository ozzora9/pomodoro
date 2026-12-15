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
        justifyContent: "center",
        alignItems: "center",
        pt: 1,
        pb: 2,
      }}
    >
      <Typography
        component="a"
        href={FEEDBACK_URL}
        target="_blank"
        rel="noopener noreferrer"
        level="body-sm"
        sx={{
          opacity: 0.7,
          fontSize: "0.8rem",
          textDecoration: "none",
          borderBottom: "1px dashed currentColor",
          "&:hover": { opacity: 1 },
        }}
      >
        💬 피드백 남기기 (GitHub Issues)
      </Typography>
    </Box>
  );
}
