import { useNavigate } from "react-router-dom";
import {
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import ChatBubbleIcon from "@mui/icons-material/ChatBubble";

import DeleteTalkChoiceCard from "./DeleteTalkChoiceCard";
import { useOpen } from "../../contexts/OpenContext";
import { fetchJson } from "../../utils/api";
import { apiUrl } from "../../../../shared/constants";

interface TalkChoiceCardProps {
  talkTitle: string;
  accountName: string;
}
export default function TalkChoiceCard({
  talkTitle,
  accountName,
}: TalkChoiceCardProps) {
  const navigate = useNavigate();
  const { setOpen } = useOpen();
  const isNew: boolean = talkTitle === "__new";

  const handleClick = async () => {
    if (isNew) {
      setOpen(true);
      return;
    }
    try {
      await fetchJson(`${apiUrl}/api/accounts/${accountName}/activeTalk`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          activeTalk: talkTitle,
        }),
      });
      navigate(`/${accountName}/${talkTitle}`);
    } catch (error) {
      console.error("active talkの更新中にエラーが発生しました:", error);
    }
  };

  return (
    <ListItem
      key={`${accountName}-${talkTitle}`}
      disablePadding
      secondaryAction={
        !isNew && (
          <DeleteTalkChoiceCard
            accountName={accountName}
            talkTitle={talkTitle}
          />
        )
      }
      sx={{
        borderRadius: 1.5,
        mb: 0.5,
        overflow: "hidden",
      }}
    >
      <ListItemButton
        onClick={handleClick}
        sx={{
          py: 1.2,
          pr: isNew ? 2 : 6,
          borderRadius: 1.5,
          transition: "background-color 0.2s",
          "&:hover": {
            bgcolor: "rgba(0, 0, 0, 0.04)",
          },
        }}
      >
        <ListItemIcon
          sx={{ minWidth: 40, color: isNew ? "#1976d2" : "#5c6ac4" }}
        >
          {isNew ? <AddCircleIcon /> : <ChatBubbleIcon />}
        </ListItemIcon>
        <ListItemText
          primary={isNew ? "New Talk" : talkTitle}
          primaryTypographyProps={{
            noWrap: true,
            fontSize: "0.95rem",
            fontWeight: isNew ? 600 : 500,
            color: isNew ? "#1976d2" : "#2c3e50",
            lineHeight: 1.4,
          }}
        />
      </ListItemButton>
    </ListItem>
  );
}
