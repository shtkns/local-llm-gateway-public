import {
  useContext,
  createContext,
  useState,
  type ReactNode,
  useCallback,
  useEffect,
} from "react";

import { type Message } from "../../../shared/types";

interface TalkLogContextType {
  talkLogs: Message[];
  setTalkLogs: React.Dispatch<React.SetStateAction<Message[]>>;
  refetchTalkLogs: () => Promise<void>;
}
export const TalkLogContext = createContext<TalkLogContextType | undefined>(
  undefined,
);

interface TalkLogProviderProps {
  children: ReactNode;
  accountName: string;
  talk: string;
}
export const TalkLogProvider = ({
  children,
  accountName,
  talk,
}: TalkLogProviderProps) => {
  const [talkLogs, setTalkLogs] = useState<Message[]>([]);

  const refetchTalkLogs = useCallback(async () => {
    try {
      // あとでfetchにする
      const fetchedTalkLogs = [
        {
          role: "assistant",
          content:
            `こんにちは！${accountName}さん。ここはトークルーム"${talk}"です。\n` +
            "私はあなたのAIアシスタントです。どんなことでもお気軽にお尋ねください。",
          accountName: accountName,
        },
      ] as Message[];
      setTalkLogs(fetchedTalkLogs);
    } catch (error) {
      console.error("トークの取得中にエラーが発生しました:", error);
    }
  }, [accountName, talk]);

  useEffect(() => {
    refetchTalkLogs();
  }, [refetchTalkLogs]);

  return (
    <TalkLogContext.Provider value={{ talkLogs, setTalkLogs, refetchTalkLogs }}>
      {children}
    </TalkLogContext.Provider>
  );
};

export const useTalkLog = () => {
  const context = useContext(TalkLogContext);
  if (context === undefined) {
    throw new Error("useTalkLog must be used within TalkLogProvider");
  }
  return context;
};
