import { createContext, useContext, useState, type ReactNode } from "react";

export interface ModalContextType {
  sendGroupInvite: boolean,
  setSendGroupInvite: (value: boolean) => void
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export const ModalProvider = ({ children }: { children: ReactNode }) => {
  const [sendGroupInvite, setSendGroupInvite] = useState(false);



  const value: ModalContextType = {
    sendGroupInvite,
    setSendGroupInvite
  };

  return (
    <ModalContext.Provider value={value}>{children}</ModalContext.Provider>
  );
};

export const useModal = (): ModalContextType => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("useModal must be used within a ModalProvider");
  }
  return context;
};
