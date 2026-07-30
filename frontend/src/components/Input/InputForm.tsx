import { useState } from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import SendIcon from "@mui/icons-material/Send";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import CircularProgress from "@mui/material/CircularProgress";

import { useInputText } from "../../contexts/InputTextContext";
import useChat from "../../hooks/useChat";
import { isSentByEnter, myBlue } from "../../../../shared/constants";

interface InputFormProps {
  accountName: string;
}
export default function InputForm({ accountName }: InputFormProps) {
  const { inputText, setInputText } = useInputText();
  const [isLoading, setIsLoading] = useState(false);
  const [isComposing, setIsComposing] = useState(false);

  const { handleSendText } = useChat({ isLoading, setIsLoading, accountName });
  const placeHolderByEnter: string = isSentByEnter ? "送信" : "改行";

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (isComposing || event.nativeEvent.isComposing || event.keyCode === 229) {
      return;
    }
    if (event.key !== "Enter") return;

    const hasModifier = event.shiftKey || event.altKey;
    if (isSentByEnter !== hasModifier) {
      event.preventDefault();
      handleSendText();
    }
  };

  return (
    <Box
      sx={{
        p: 2,
        borderTop: "1px solid #e0e0e0",
        bgcolor: myBlue,
      }}
    >
      <Box sx={{ maxWidth: "800px", mx: "auto" }}>
        <TextField
          fullWidth
          multiline
          maxRows={4}
          placeholder={
            isLoading
              ? "AIが考え中..."
              : `メッセージを入力... (Enterで${placeHolderByEnter})`
          }
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={handleKeyDown}
          onCompositionStart={() => setIsComposing(true)}
          onCompositionEnd={() => setIsComposing(false)}
          disabled={isLoading}
          sx={{
            bgcolor: "white",
            borderRadius: 1,
          }}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={handleSendText}
                  disabled={!inputText.trim() || isLoading}
                  color="primary"
                >
                  {isLoading ? <CircularProgress size={24} /> : <SendIcon />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
      </Box>
    </Box>
  );
}
