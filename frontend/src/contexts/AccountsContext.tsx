import {
  useContext,
  createContext,
  useState,
  type ReactNode,
  useEffect,
} from "react";

import { fetchJson } from "../utils/api";
import { type Account } from "../../../shared/types";
import { apiUrl } from "../../../shared/constants";

interface AccountsContextType {
  accounts: Account[];
  setAccounts: React.Dispatch<React.SetStateAction<Account[]>>;
}
export const AccountsContext = createContext<AccountsContextType | undefined>(
  undefined,
);

export const AccountsProvider = ({ children }: { children: ReactNode }) => {
  const [accounts, setAccounts] = useState<Account[]>([]);

  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        const accounts = (await fetchJson(
          `${apiUrl}/api/accounts`,
        )) as Account[];
        setAccounts(accounts);
      } catch (error) {
        console.error("アカウントの取得中にエラーが発生しました:", error);
      }
    };
    fetchAccounts();
  }, []);

  return (
    <AccountsContext.Provider value={{ accounts, setAccounts }}>
      {children}
    </AccountsContext.Provider>
  );
};

export const useAccounts = () => {
  const context = useContext(AccountsContext);
  if (context === undefined) {
    throw new Error("useAccounts must be used within AccountsProvider");
  }
  return context;
};
