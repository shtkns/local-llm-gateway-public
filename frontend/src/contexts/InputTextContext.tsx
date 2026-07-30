import { useContext, createContext, useState, type ReactNode } from "react";

interface InputTextContextType {
  inputText: string;
  setInputText: React.Dispatch<React.SetStateAction<string>>;
}
export const InputTextContext = createContext<InputTextContextType | undefined>(
  undefined,
);

export const InputTextProvider = ({ children }: { children: ReactNode }) => {
  const [inputText, setInputText] = useState<string>("");

  return (
    <InputTextContext.Provider value={{ inputText, setInputText }}>
      {children}
    </InputTextContext.Provider>
  );
};

export const useInputText = () => {
  const context = useContext(InputTextContext);
  if (context === undefined) {
    throw new Error("useInputText must be used within InputTextProvider");
  }
  return context;
};
