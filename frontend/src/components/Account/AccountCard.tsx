import { useNavigate } from "react-router-dom";
import {
  Typography,
  Card,
  CardActionArea,
  CardContent,
  Avatar,
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import AddIcon from "@mui/icons-material/Add";

import DeleteAccount from "./DeleteAccount";
import { useOpen } from "../../contexts/OpenContext";
import { fetchJson } from "../../utils/api";
import { apiUrl, myBlue } from "../../../../shared/constants";

interface AccountCardProps {
  accountName: string;
}
export default function AccountCard({ accountName }: AccountCardProps) {
  const { setOpen } = useOpen();
  const navigate = useNavigate();

  const handleAccountClick = async () => {
    if (accountName === "__add") {
      setOpen(true);
      return;
    }
    try {
      const activeTalk = await fetchJson(
        `${apiUrl}/api/accounts/${accountName}/activeTalk`,
      );
      navigate(`/${accountName}/${activeTalk}`);
    } catch (error) {
      console.error("アカウントの切り替え中にエラーが発生しました:", error);
    }
  };

  return (
    <Card
      elevation={2}
      sx={{
        borderRadius: 2,
        position: "relative",
        transition: "transform 0.2s, box-shadow 0.2s",
        "&:hover": { transform: "translateY(-2px)", boxShadow: 4 },
      }}
    >
      <CardActionArea onClick={handleAccountClick}>
        <CardContent
          sx={{ display: "flex", alignItems: "center", p: 3, pr: 8 }}
        >
          <Avatar sx={{ bgcolor: myBlue, mr: 3, width: 48, height: 48 }}>
            {accountName === "__add" ? <AddIcon /> : <PersonIcon />}
          </Avatar>
          <Typography
            variant="h6"
            component="div"
            sx={{ fontWeight: "500", color: "#2c3e50" }}
          >
            {accountName === "__add" ? "アカウントを追加" : accountName}
          </Typography>
        </CardContent>
      </CardActionArea>

      {accountName !== "__add" && <DeleteAccount accountName={accountName} />}
    </Card>
  );
}
