"use client";

import * as React from "react";
import Box from "@mui/joy/Box";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

// 보조 카드(통계·종료 알림·사용 팁)의 헤더 전체를 누르면 접히고 펼쳐지는 버튼.
export default function CollapseHeader({
  controlId,
  title,
  open,
  onToggle,
  children,
}: {
  controlId: string;
  title: string;
  open: boolean;
  onToggle: () => void;
  children?: React.ReactNode;
}) {
  return (
    <Box
      component="button"
      type="button"
      id={`${controlId}-toggle`}
      aria-expanded={open}
      aria-controls={controlId}
      aria-label={open ? `${title} 접기` : `${title} 펼치기`}
      onClick={onToggle}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 1,
        width: "100%",
        p: 0,
        m: 0,
        border: 0,
        background: "none",
        color: "inherit",
        font: "inherit",
        textAlign: "left",
        cursor: "pointer",
        borderRadius: "8px",
        "&:focus-visible": {
          outline: "2px solid",
          outlineColor: "primary.500",
          outlineOffset: 2,
        },
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1,
          flexWrap: "wrap",
          flex: 1,
          minWidth: 0,
        }}
      >
        {children}
      </Box>
      <Box
        component="span"
        sx={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          width: 32,
          height: 32,
          borderRadius: "50%",
          color: "text.tertiary",
        }}
      >
        <ExpandMoreIcon
          fontSize="small"
          className="collapse-chevron"
          sx={{
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 200ms ease",
          }}
        />
      </Box>
    </Box>
  );
}
