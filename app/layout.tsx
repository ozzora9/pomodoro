import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "./components/header";
import FooterFeedback from "./components/FooterFeedback";
import AppTheme from "./providers/AppTheme";
import { SettingsProvider } from "./providers/SettingsProvider";
import { StatsProvider } from "./providers/StatsProvider";

export const metadata: Metadata = {
  title: "뽀모도로 타이머",
  description:
    "25분 집중과 5분 휴식으로 공부 리듬을 만드는 뽀모도로 타이머. 타이머 길이와 기록은 브라우저에만 저장됩니다.",
  applicationName: "뽀모도로 타이머",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0d12" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body>
        <AppTheme>
          <SettingsProvider>
            <StatsProvider>
              <Header />
              {children}
              <FooterFeedback />
            </StatsProvider>
          </SettingsProvider>
        </AppTheme>
      </body>
    </html>
  );
}
