import { Link as RouterLink } from "react-router-dom";
import { Box, Button, Container, Typography } from "@mui/material";
import {
  ErrorOutlined as ErrorOutlineIcon,
  Home as HomeIcon,
} from "@mui/icons-material";

import Header from "./Header";
import { myBlue } from "../../../shared/constants.ts";

export default function NotFound() {
  return (
    <>
      <Header accountName="" talk="" />

      <Box
        sx={{
          bgcolor: "#f5f7fa",
          minHeight: "calc(100vh - 64px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
        }}
      >
        <Container maxWidth="md">
          <ErrorOutlineIcon
            sx={{
              fontSize: 100,
              color: "#ff9800",
              mb: 2,
            }}
          />

          <Typography
            variant="h2"
            component="h1"
            sx={{ fontWeight: "bold", color: "#2c3e50", mb: 1 }}
          >
            404
          </Typography>

          <Typography
            variant="h5"
            component="h2"
            sx={{ color: "#34495e", mb: 2, fontWeight: "500" }}
          >
            ページが見つかりませんでした
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: "#7f8c8d",
              mb: 4,
              maxWidth: "500px",
              mx: "auto",
              wordBreak: "keep-all",
            }}
          >
            お探しのページは削除されたか、URLが間違っている可能性があります。
            上のヘッダーか、下のボタンからホーム画面に戻ってください。
          </Typography>

          <Button
            component={RouterLink}
            to="/"
            variant="contained"
            size="large"
            startIcon={<HomeIcon />}
            sx={{
              bgcolor: myBlue,
              px: 4,
              py: 1.5,
              borderRadius: 2,
              textTransform: "none",
              fontWeight: "bold",
              boxShadow: 2,
              "&:hover": {
                bgcolor: "#0066CC",
              },
            }}
          >
            ホーム画面に戻る
          </Button>
        </Container>
      </Box>
    </>
  );
}
