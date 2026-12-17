"use client";

import * as React from "react";
import CssBaseline from "@mui/joy/CssBaseline";
import { CssVarsProvider, extendTheme } from "@mui/joy/styles";

// 영문 폰트(Inter)는 한글 글리프가 없어, 한글이 자연스러운 시스템 폰트 스택을 먼저 쓴다.
const FONT_STACK =
  "'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', 'Malgun Gothic', 'Noto Sans KR', 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif";

// extendTheme은 클라이언트에서만 호출할 수 있어 테마 생성도 클라이언트 컴포넌트에서 한다.
// 다크/라이트 각각의 배경과 카드 표면 색을 지정해 카드 경계 대비를 확보한다.
const theme = extendTheme({
  fontFamily: {
    body: FONT_STACK,
    display: FONT_STACK,
  },
  colorSchemes: {
    light: {
      palette: {
        background: {
          body: "#f6f7f9",
          surface: "#ffffff",
        },
      },
    },
    dark: {
      palette: {
        background: {
          body: "#0b0d12",
          surface: "#161b24",
        },
      },
    },
  },
});

export default function AppTheme({ children }: { children: React.ReactNode }) {
  return (
    <CssVarsProvider theme={theme} disableTransitionOnChange defaultMode="light">
      <CssBaseline />
      {children}
    </CssVarsProvider>
  );
}
