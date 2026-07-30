import {
  useContext,
  createContext,
  useState,
  useEffect,
  type ReactNode,
  useCallback,
} from "react";

import { fetchJson } from "../utils/api";
import { apiUrl } from "../../../shared/constants";
import type { Talks } from "../../../shared/types";

interface TalksContextType {
  talks: Talks;
  setTalks: React.Dispatch<React.SetStateAction<Talks>>;
  refetchTalks: () => Promise<void>;
}
export const TalksContext = createContext<TalksContextType | undefined>(
  undefined,
);

export const TalksProvider = ({ children }: { children: ReactNode }) => {
  const [talks, setTalks] = useState<Talks>({});

  const refetchTalks = useCallback(async () => {
    try {
      const fetchedTalks = (await fetchJson(`${apiUrl}/api/talks`)) as Talks;
      setTalks(fetchedTalks);
    } catch (error) {
      console.error("トークの取得中にエラーが発生しました:", error);
    }
  }, []);

  useEffect(() => {
    refetchTalks();
  }, [refetchTalks]);

  return (
    <TalksContext.Provider value={{ talks, setTalks, refetchTalks }}>
      {children}
    </TalksContext.Provider>
  );
};

export const useTalks = () => {
  const context = useContext(TalksContext);
  if (context === undefined) {
    throw new Error("useTalks must be used within TalksProvider");
  }
  return context;
};
