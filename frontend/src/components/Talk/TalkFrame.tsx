import { useParams } from "react-router-dom";
import Box from "@mui/material/Box";

import Header from "../Header";
import ChatLogs from "../Chat/ChatLogs";
import InputForm from "../Input/InputForm";
import TalkChoice from "./TalkChoice";
import AddTalk from "./AddTalk";
import { InputTextProvider } from "../../contexts/InputTextContext";
import { TalkLogProvider } from "../../contexts/TalkLogContext";

export default function TalkFrame() {
  const { accountName, talk } = useParams<{
    accountName: string;
    talk: string;
  }>();
  if (!accountName || !talk) {
    return null;
  }

  return (
    <TalkLogProvider accountName={accountName} talk={talk}>
      <InputTextProvider>
        <Box
          sx={{ display: "flex", flexDirection: "column", height: "100dvh" }}
        >
          <Box sx={{ flexShrink: 0 }}>
            <Header accountName={accountName} talk={talk} />
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              flexGrow: 1,
              overflow: "hidden",
              minHeight: 0,
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexGrow: 1,
                overflow: "hidden",
                minHeight: 0,
              }}
            >
              <TalkChoice accountName={accountName} />
              <ChatLogs />
            </Box>

            <Box sx={{ flexShrink: 0 }}>
              <InputForm accountName={accountName} />
            </Box>
          </Box>
        </Box>
        <AddTalk accountName={accountName} />
      </InputTextProvider>
    </TalkLogProvider>
  );
}
