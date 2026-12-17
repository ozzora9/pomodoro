"use client";

import * as React from "react";
import Box from "@mui/joy/Box";
import Stack from "@mui/joy/Stack";
import Typography from "@mui/joy/Typography";
import Link from "next/link";
import ColorSchemeToggle from "./ColorSchemeToggle";
import SettingsModal from "./SettingsModal";
import AccountModal from "./AccountModal";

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
        component={Link}
        href="/"
        level="title-lg"
        sx={{
          fontWeight: 700,
          whiteSpace: "nowrap",
          textDecoration: "none",
          color: "inherit",
        }}
      >
        🍅 뽀모도로
      </Typography>

      <Stack direction="row" spacing={{ xs: 0.75, sm: 1.25 }} alignItems="center">
        <ColorSchemeToggle />
        <SettingsModal />
        <AccountModal />
      </Stack>
    </Box>
  );
}
