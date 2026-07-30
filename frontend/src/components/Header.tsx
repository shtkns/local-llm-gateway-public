import { Link as RouterLink } from "react-router-dom";
import { Box, Typography } from "@mui/material";
import { myBlue } from "../../../shared/constants.ts";

interface HeaderProps {
  accountName: string;
  talk: string;
}
export default function Header({ accountName, talk }: HeaderProps) {
  return (
    <Box
      sx={{
        p: 2,
        bgcolor: myBlue,
        color: "white",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <Typography
        component={RouterLink}
        to="/"
        variant="h6"
        sx={{
          color: "inherit",
          textDecoration: "none",
          fontWeight: "bold",
          whiteSpace: "nowrap",
          "&:hover": {
            opacity: 0.85,
            textDecoration: "underline",
          },
        }}
      >
        Local LLM Gateway for Shuto Family
      </Typography>

      <Typography variant="body1" sx={{ fontWeight: 500 }}>
        {accountName && `Account: ${accountName}`}
        {accountName && talk && " | "}
        {talk && `Talk: ${talk}`}
      </Typography>
    </Box>
  );
}
