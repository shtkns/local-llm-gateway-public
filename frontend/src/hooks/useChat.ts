import { useTalkLog } from "../contexts/TalkLogContext";
import { useInputText } from "../contexts/InputTextContext";

import { fetchJson } from "../utils/api";
import type { Message } from "../../../shared/types.ts";
import { apiUrl } from "../../../shared/constants";

interface useChatProps {
  isLoading: boolean;
  setIsLoading: React.Dispatch<React.SetStateAction<boolean>>;
  accountName: string;
}
export default function useChat({
  isLoading,
  setIsLoading,
  accountName,
}: useChatProps) {
  const { talkLogs, setTalkLogs } = useTalkLog();
  const { inputText, setInputText } = useInputText();

  const handleSendText = async () => {
    if (!inputText.trim() || isLoading) return;

    const newUserMessage = {
      role: "user" as const,
      content: inputText,
      accountName: accountName,
    };
    const updatedLogs = [...talkLogs, newUserMessage];

    setTalkLogs(updatedLogs);
    setInputText("");
    setIsLoading(true);

    try {
      const aiResponse = (await fetchJson(`${apiUrl}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: updatedLogs,
        }),
      })) as Message;
      setTalkLogs([...updatedLogs, aiResponse]);
    } catch (error) {
      console.error("通信に失敗しました:", error);
      setTalkLogs([
        ...updatedLogs,
        {
          role: "assistant",
          content: "エラーが発生したため、返答を取得できませんでした。",
          accountName: accountName,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return { handleSendText };
}
