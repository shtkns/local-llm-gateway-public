import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
} from "@mui/material";

import { useAccounts } from "../../contexts/AccountsContext";
import { useOpen } from "../../contexts/OpenContext";
import { apiUrl } from "../../../../shared/constants";
import { fetchJson } from "../../utils/api";
import type { Account } from "../../../../shared/types";
import { useTalks } from "../../contexts/TalksContext";

export default function MakeAccount() {
  const [accountName, setAccountName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { setAccounts } = useAccounts();
  const { open, setOpen } = useOpen();
  const { refetchTalks } = useTalks();

  const handleClose = () => {
    setOpen(false);
    setAccountName("");
  };

  const handleSubmit = async () => {
    if (!accountName.trim() || isSubmitting) return;

    setIsSubmitting(true);
    try {
      const updatedAccounts = await fetchJson(`${apiUrl}/api/accounts`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: accountName,
          password: "",
          talks: ["First chat"],
          activeTalk: "First chat",
        }),
      });
      setAccounts(updatedAccounts as Account[]);
      await refetchTalks();
      handleClose();
    } catch (error) {
      console.error("アカウント作成エラー:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onClose={handleClose}>
      <DialogTitle>新規アカウント追加</DialogTitle>
      <DialogContent>
        <TextField
          autoFocus
          margin="dense"
          label="アカウント名"
          type="text"
          fullWidth
          variant="standard"
          value={accountName}
          onChange={(e) => setAccountName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && accountName.trim()) {
              handleSubmit();
            }
          }}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} color="inherit" disabled={isSubmitting}>
          キャンセル
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={!accountName.trim() || isSubmitting}
        >
          {isSubmitting ? "作成中..." : "作成"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
