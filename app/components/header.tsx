"use client";

import * as React from "react";
import Box from "@mui/joy/Box";
import Button from "@mui/joy/Button";
import Stack from "@mui/joy/Stack";
import Typography from "@mui/joy/Typography";
import Link from "next/link";
import ColorSchemeToggle from "./ColorSchemeToggle";
import SettingsModal from "./SettingsModal";

export default function Header() {
  return (
    <Box
      component="header"
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 1,
        px: { xs: 2, sm: 3 },
        py: { xs: 1.5, sm: 2 },
      }}
    >
      <Typography
        level="title-lg"
        sx={{ fontWeight: 700, whiteSpace: "nowrap" }}
      >
        🍅 뽀모도로
      </Typography>

      <Stack direction="row" spacing={{ xs: 0.75, sm: 1.25 }} alignItems="center">
        <ColorSchemeToggle size="md" />
        <SettingsModal />
        <Button
          component={Link}
          href="/login"
          variant="solid"
          size="md"
          sx={{ minHeight: 40 }}
        >
          로그인
        </Button>
      </Stack>
    </Box>
  );
}
