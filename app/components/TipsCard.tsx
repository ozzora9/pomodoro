import Box from "@mui/joy/Box";
import Card from "@mui/joy/Card";
import CardContent from "@mui/joy/CardContent";
import Grid from "@mui/joy/Grid";
import Typography from "@mui/joy/Typography";

const TIPS = [
  {
    title: "1. 목표와 모드 정하기",
    body: "‘오늘의 목표’에 이번 세션에서 끝낼 일을 한 줄 적고, 집중 25분·짧은 휴식 5분·긴 휴식 10분 중에서 고릅니다. 시간은 타이머 아래 ‘시간 바꾸기’에서 50분처럼 바꿀 수 있어요.",
  },
  {
    title: "2. 시작 누르기",
    body: "시작을 누르면 남은 시간이 줄어들고, 진행 막대로 얼마나 남았는지 보여요. 브라우저 탭 제목에도 남은 시간이 표시됩니다.",
  },
  {
    title: "3. 휴식으로 넘어가기",
    body: "한 세션이 끝나면 짧은 휴식으로 리듬을 이어가세요. 오늘 4개를 채우면 긴 휴식을 권합니다. 설정에서 ‘휴식 후 자동 시작’을 켜면 휴식이 끝난 뒤 뽀모도로가 바로 시작돼요.",
  },
  {
    title: "4. 키보드로 조작하기",
    body: "Space 시작·일시정지, R 초기화, 1·2·3 모드 전환. 목표를 입력하는 중에는 단축키가 동작하지 않습니다.",
  },
];

export default function TipsCard() {
  return (
    <Box sx={{ width: "100%", maxWidth: 960 }}>
      <Grid container spacing={{ xs: 1.5, sm: 2 }}>
        {TIPS.map((tip) => (
          <Grid key={tip.title} xs={12} sm={6}>
            <Card
              variant="soft"
              color="neutral"
              sx={{ height: "100%", p: { xs: 2, sm: 2.5 } }}
            >
              <CardContent>
                <Typography level="title-sm" sx={{ mb: 0.5 }}>
                  {tip.title}
                </Typography>
                <Typography level="body-sm" sx={{ color: "text.secondary" }}>
                  {tip.body}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      <Typography
        level="body-xs"
        sx={{ mt: 2, textAlign: "center", color: "text.tertiary" }}
      >
        설정과 기록은 이 브라우저에만 저장되며, 브라우저 데이터·캐시를 지우면 사라집니다.
        로그인 없이 바로 쓸 수 있어요.
      </Typography>
    </Box>
  );
}
