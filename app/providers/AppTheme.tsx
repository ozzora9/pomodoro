"use client";

import * as React from "react";
import CssBaseline from "@mui/joy/CssBaseline";
import { CssVarsProvider, extendTheme } from "@mui/joy/styles";

// 영문 폰트(Inter)는 한글 글리프가 없어, 한글이 자연스러운 시스템 폰트 스택을 먼저 쓴다.
const FONT_STACK =
  "'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', 'Malgun Gothic', 'Noto Sans KR', 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif";

// extendTheme은 클라이언트에서만 호출할 수 있어 테마 생성도 클라이언트 컴포넌트에서 한다.
const theme = extendTheme({
  fontFamily: {
    body: FONT_STACK,
    display: FONT_STACK,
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
