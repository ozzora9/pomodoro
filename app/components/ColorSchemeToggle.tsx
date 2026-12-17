"use client";

import * as React from "react";
import { useColorScheme } from "@mui/joy/styles";
import IconButton, { IconButtonProps } from "@mui/joy/IconButton";
import Tooltip from "@mui/joy/Tooltip";
import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";
import LightModeIcon from "@mui/icons-material/LightMode";

export default function ColorSchemeToggle(props: IconButtonProps) {
  const { onClick, sx, ...other } = props;
  const { mode, setMode } = useColorScheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <IconButton
        size="md"
        variant="soft"
        color="neutral"
        aria-label="테마 바꾸기"
        disabled
      />
    );
  }

  const label = mode === "dark" ? "라이트 모드로 바꾸기" : "다크 모드로 바꾸기";

  return (
    <Tooltip title={label} placement="bottom" arrow>
      <IconButton
        id="toggle-mode"
        size="md"
        variant="soft"
        color="neutral"
        aria-label={label}
        {...other}
        onClick={(event) => {
          setMode(mode === "light" ? "dark" : "light");
          onClick?.(event);
        }}
        sx={[
          {
            "& > *:first-of-type": {
              display: mode === "dark" ? "none" : "initial",
            },
            "& > *:last-of-type": {
              display: mode === "light" ? "none" : "initial",
            },
          },
          ...(Array.isArray(sx) ? sx : [sx]),
        ]}
      >
        <DarkModeRoundedIcon />
        <LightModeIcon />
      </IconButton>
    </Tooltip>
  );
}
