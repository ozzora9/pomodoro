"use client";

import Box from "@mui/joy/Box";
import TimerApp from "./components/TimerApp";
import GoalCard from "./components/GoalCard";
import WeeklyStatsCard from "./components/WeeklyStatsCard";
import AlarmSettingsCard from "./components/AlarmSettingsCard";
import TipsCard from "./components/TipsCard";
import { useFocusMode } from "./lib/focus-mode";

export default function Home() {
  const { focusMode } = useFocusMode();

  return (
    <Box
      component="main"
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: focusMode ? { xs: 2, sm: 3 } : { xs: 2.5, sm: 4 },
        px: { xs: 2, sm: 3 },
        pt: { xs: 1, sm: 2 },
        pb: { xs: 6, sm: 8 },
      }}
    >
      <TimerApp />
      {!focusMode ? (
        <>
          <GoalCard />
          <WeeklyStatsCard />
          <AlarmSettingsCard />
          <TipsCard />
        </>
      ) : null}
    </Box>
  );
}
