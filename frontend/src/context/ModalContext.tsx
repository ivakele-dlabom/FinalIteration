import { createContext, useContext, useState, type ReactNode } from "react";

export interface ModalContextType {
  editProfile: () => void;
  setEditProfile: (value: boolean) => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export const ModalProvider = ({ children }: { children: ReactNode }) => {
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);

  const editProfile = () => {
    setIsEditProfileOpen((prev) => !prev);
  };

  const setEditProfile = (value: boolean) => {
    setIsEditProfileOpen(value);
  };

  const value: ModalContextType = {
    editProfile,
    setEditProfile,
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
