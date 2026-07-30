import { useContext, createContext, useState, type ReactNode } from "react";

interface OpenContextType {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}
export const OpenContext = createContext<OpenContextType | undefined>(
  undefined,
);

export const OpenProvider = ({ children }: { children: ReactNode }) => {
  const [open, setOpen] = useState<boolean>(false);
  return (
    <OpenContext.Provider value={{ open, setOpen }}>
      {children}
    </OpenContext.Provider>
  );
};

export const useOpen = () => {
  const context = useContext(OpenContext);
  if (context === undefined) {
    throw new Error("useOpen must be used within OpenProvider");
  }
  return context;
};
