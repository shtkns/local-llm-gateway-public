import { Box, Container, Typography, Stack } from "@mui/material";

import Header from "./Header";
import AccountCard from "./Account/AccountCard";
import MakeAccount from "./Account/MakeAccount";
import { useAccounts } from "../contexts/AccountsContext";

export default function Home() {
  const { accounts } = useAccounts();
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
          py: 4,
        }}
      >
        <Container maxWidth="sm">
          <Typography
            variant="h5"
            component="h1"
            align="center"
            gutterBottom
            sx={{ fontWeight: "bold", color: "#333", mb: 4 }}
          >
            アカウントを選択してください
          </Typography>

          <Stack spacing={2}>
            {accounts.map((account) => (
              <AccountCard
                accountName={account.name}
                key={`accountCard-${account.name}`}
              />
            ))}
            <AccountCard accountName="__add" key="Home-add" />
          </Stack>
        </Container>
      </Box>

      <MakeAccount />
    </>
  );
}
