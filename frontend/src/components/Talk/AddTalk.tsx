import { useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";

import { useOpen } from "../../contexts/OpenContext";
import { useTalks } from "../../contexts/TalksContext";
import { fetchJson } from "../../utils/api";
import { apiUrl } from "../../../../shared/constants";

interface AddTalkProps {
  accountName: string;
}
export default function AddTalk({ accountName }: AddTalkProps) {
  const [newTalkTitle, setNewTalkTitle] = useState<string>("");
  const [newTalkTitleError, setNewTalkTitleError] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { open, setOpen } = useOpen();
  const { talks, setTalks } = useTalks();

  const handleClose = () => {
    setOpen(false);
    setNewTalkTitle("");
    setNewTalkTitleError("");
  };

  const handleSubmit = async () => {
    if (!newTalkTitle.trim() || isSubmitting) return;

    setNewTalkTitleError("");
    if (talks[accountName]?.some((talkTitle) => talkTitle === newTalkTitle)) {
      setNewTalkTitleError("同じ名前のトークが既に存在します。");
      return;
    }

    setIsSubmitting(true);
    try {
      const updatedTalks = (await fetchJson(
        `${apiUrl}/api/talks/${accountName}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ title: newTalkTitle }),
        },
      )) as string[];

      setTalks({
        ...talks,
        [accountName]: updatedTalks,
      });
      handleClose();
    } catch (error) {
      console.error("トークの作成中にエラーが発生しました:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onClose={handleClose}>
      <DialogTitle>新規トーク追加</DialogTitle>
      <DialogContent>
        <TextField
          autoFocus
          margin="dense"
          label="トーク名"
          type="text"
          fullWidth
          variant="standard"
          value={newTalkTitle}
          onChange={(e) => setNewTalkTitle(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && newTalkTitle.trim()) {
              handleSubmit();
            }
          }}
          error={!!newTalkTitleError}
          helperText={newTalkTitleError}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} color="inherit" disabled={isSubmitting}>
          キャンセル
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={!newTalkTitle.trim() || isSubmitting}
        >
          {isSubmitting ? "作成中..." : "作成"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
