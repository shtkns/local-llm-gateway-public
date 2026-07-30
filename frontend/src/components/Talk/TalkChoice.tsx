import { useState, useRef, useEffect } from "react";
import { Box, IconButton, List, Divider } from "@mui/material";
import DehazeIcon from "@mui/icons-material/Dehaze";

import TalkChoiceCard from "./TalkChoiceCard.tsx";
import { useTalks } from "../../contexts/TalksContext.tsx";
import {
  isTalkOpenInitially,
  ratioOfTalkChoiceOpen,
  ratioOfTalkChoiceFolded,
} from "../../../../shared/constants.ts";

interface TalkChoiceProps {
  accountName: string;
}
export default function TalkChoice({ accountName }: TalkChoiceProps) {
  const [ratioOfTalkChoice, setRatioOfTalkChoice] = useState<number>(
    isTalkOpenInitially ? ratioOfTalkChoiceOpen : ratioOfTalkChoiceFolded,
  );
  const [showContent, setShowContent] = useState<boolean>(isTalkOpenInitially);
  const { talks } = useTalks();
  const SHOW_MILLISECOND: number = 180;
  const isOpen: boolean = ratioOfTalkChoice === ratioOfTalkChoiceOpen;
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleClick = () => {
    if (timerRef.current) clearTimeout(timerRef.current);

    if (isOpen) {
      setShowContent(false);
      setRatioOfTalkChoice(ratioOfTalkChoiceFolded);
    } else {
      setRatioOfTalkChoice(ratioOfTalkChoiceOpen);
      timerRef.current = setTimeout(() => {
        setShowContent(true);
      }, SHOW_MILLISECOND);
    }
  };

  return (
    <Box
      sx={{
        width: ratioOfTalkChoice * 100 + "%",
        flexShrink: 0,
        height: "100%",
        overflowX: "hidden",
        overflowY: "auto",
        bgcolor: "#f5f7fa",
        borderRight: "1px solid #e0e0e0",
        transition: "width 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
      }}
    >
      <Box sx={{ p: 1, display: "flex", justifyContent: "flex-start" }}>
        <IconButton color="inherit" onClick={handleClick}>
          <DehazeIcon fontSize="small" key="dehazeIcon" />
        </IconButton>
      </Box>
      {showContent && (
        <List
          sx={{
            opacity: showContent ? 1 : 0,
            transition: "opacity 0.15s ease-in-out",
          }}
        >
          <TalkChoiceCard
            key={`talkChoice-${accountName}-__new`}
            talkTitle="__new"
            accountName={accountName}
          />
          <Divider sx={{ my: 1 }} />
          {(talks[accountName]?.toReversed() ?? []).map((talk) => (
            <TalkChoiceCard
              key={`talkChoice-${accountName}-${talk}`}
              talkTitle={talk}
              accountName={accountName}
            />
          ))}
        </List>
      )}
    </Box>
  );
}
