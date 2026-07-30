import { useRef, useEffect } from "react";
import Box from "@mui/material/Box";
import ChatFrame from "./ChatFrame";
import { useTalkLog } from "../../contexts/TalkLogContext";

export default function ChatLogs() {
  const { talkLogs } = useTalkLog();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: containerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [talkLogs]);

  return (
    <Box
      ref={containerRef}
      sx={{
        flexGrow: 1,
        minWidth: 0,
        overflowY: "auto",
        bgcolor: "#f5f5f5",
        height: "100%",
      }}
    >
      <Box
        sx={{
          p: 3,
          display: "flex",
          flexDirection: "column",
          gap: 2,
          wordBreak: "break-word",
        }}
      >
        {talkLogs.map((log, index) => {
          const isUser = log.role === "user";
          return (
            <Box
              key={`chat-log-${index}-${log.role}`}
              sx={{
                p: 2,
                borderRadius: 2,
                boxShadow: 1,
                maxWidth: "70%",
                alignSelf: isUser ? "flex-end" : "flex-start",
                bgcolor: isUser ? "white" : "#e3f2fd",
                "& p": { m: 0 },
                "& ul, & ol": { pl: 2, m: 0 },
                "& pre": { m: 0, borderRadius: 1, overflow: "hidden" },
              }}
            >
              <ChatFrame isUser={isUser} log={log} />
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
