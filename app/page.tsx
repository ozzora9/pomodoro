import Box from "@mui/joy/Box";
import TimerApp from "./components/TimerApp";
import GoalCard from "./components/GoalCard";
import WeeklyStatsCard from "./components/WeeklyStatsCard";
import AlarmSettingsCard from "./components/AlarmSettingsCard";
import TipsCard from "./components/TipsCard";

export default function Home() {
  return (
    <Box
      component="main"
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: { xs: 2.5, sm: 4 },
        px: { xs: 2, sm: 3 },
        pt: { xs: 1, sm: 2 },
        pb: { xs: 6, sm: 8 },
      }}
    >
      <TimerApp />
      <GoalCard />
      <WeeklyStatsCard />
      <AlarmSettingsCard />
      <TipsCard />
    </Box>
  );
}
