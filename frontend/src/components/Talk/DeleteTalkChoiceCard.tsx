import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Button, IconButton, Popover, Typography } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

import { useTalks } from "../../contexts/TalksContext";
import { fetchJson } from "../../utils/api";
import { apiUrl } from "../../../../shared/constants";

interface DeleteTalkChoiceCardProps {
  accountName: string;
  talkTitle: string;
}
export default function DeleteTalkChoiceCard({
  accountName,
  talkTitle,
}: DeleteTalkChoiceCardProps) {
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const { talks, setTalks } = useTalks();
  const navigate = useNavigate();

  const currentAccountTalks = talks[accountName] ?? [];
  const isLastTalk = currentAccountTalks.length <= 1;

  const handleOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
  };

  const handleClose = (event?: React.MouseEvent) => {
    if (event) event.stopPropagation();
    setAnchorEl(null);
  };

  const handleExecuteDelete = async (event: React.MouseEvent) => {
    event.stopPropagation();
    if (isDeleting || isLastTalk) return;

    setIsDeleting(true);
    try {
      const activeTalk = (await fetchJson(
        `${apiUrl}/api/accounts/${accountName}/activeTalk`,
      )) as string;

      const updatedTalks = (await fetchJson(
        `${apiUrl}/api/talks/${accountName}/${talkTitle}`,
        { method: "DELETE" },
      )) as string[];

      setTalks({
        ...talks,
        [accountName]: updatedTalks,
      });
      handleClose();

      if (talkTitle === activeTalk && updatedTalks.length > 0) {
        const nextActiveTalk = updatedTalks[updatedTalks.length - 1];
        await fetch(`${apiUrl}/api/accounts/${accountName}/activeTalk`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ activeTalk: nextActiveTalk }),
        });
        navigate(`/${accountName}/${nextActiveTalk}`);
      }
    } catch (error) {
      console.error("トークの削除中にエラーが発生しました:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <IconButton
        edge="end"
        aria-label="delete"
        onClick={handleOpen}
        sx={{
          color: "#95a5a6",
          transition: "color 0.2s",
          "&:hover": { color: "#e74c3c" },
        }}
      >
        <DeleteIcon />
      </IconButton>
      <Popover
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={() => handleClose()}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Box sx={{ p: 2, width: 220 }}>
          <Typography
            variant="body2"
            sx={{
              mb: 1.5,
              fontWeight: "500",
              color: isLastTalk ? "#d32f2f" : "inherit",
            }}
          >
            {isLastTalk
              ? "最後のトークは削除できません。"
              : "本当に削除しますか？"}
          </Typography>

          <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1 }}>
            <Button
              size="small"
              onClick={handleClose}
              color="inherit"
              disabled={isDeleting}
            >
              {isLastTalk ? "閉じる" : "やめる"}
            </Button>

            <Button
              size="small"
              onClick={handleExecuteDelete}
              variant="contained"
              color="error"
              disabled={isLastTalk || isDeleting}
            >
              {isDeleting ? "削除中..." : "削除"}
            </Button>
          </Box>
        </Box>
      </Popover>
    </>
  );
}
