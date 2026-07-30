import { useState } from "react";
import { IconButton, Box, Button, Popover, Typography } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

import { useAccounts } from "../../contexts/AccountsContext";
import { fetchJson } from "../../utils/api";
import { apiUrl } from "../../../../shared/constants";
import type { Account } from "../../../../shared/types";

interface DeleteAccountProps {
  accountName: string;
}
export default function DeleteAccount({ accountName }: DeleteAccountProps) {
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);
  const { setAccounts } = useAccounts();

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
    if (isDeleting) return;

    setIsDeleting(true);
    try {
      const updatedAccounts = await fetchJson(
        `${apiUrl}/api/accounts/${accountName}`,
        { method: "DELETE" },
      );
      setAccounts(updatedAccounts as Account[]);
      handleClose();
    } catch (error) {
      console.error("アカウント削除エラー:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <IconButton
        aria-label="delete"
        onClick={handleOpen}
        sx={{
          position: "absolute",
          right: 16,
          top: "50%",
          transform: "translateY(-50%)",
          color: "#95a5a6",
          "&:hover": { color: "#e74c3c" },
          zIndex: 2,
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
          <Typography variant="body2" sx={{ mb: 1.5, fontWeight: "500" }}>
            本当に削除しますか？
          </Typography>
          <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1 }}>
            <Button
              size="small"
              onClick={handleClose}
              color="inherit"
              disabled={isDeleting}
            >
              やめる
            </Button>
            <Button
              size="small"
              onClick={handleExecuteDelete}
              variant="contained"
              color="error"
              disabled={isDeleting}
            >
              {isDeleting ? "削除中..." : "削除"}
            </Button>
          </Box>
        </Box>
      </Popover>
    </>
  );
}
