import { createContext, useContext, useState, type ReactNode } from "react";

export interface ModalContextType {
  sendGroupInvite: boolean,
  setSendGroupInvite: (value: boolean) => void
  joinChatGroup: boolean,
  setJoinChatGroup: (value: boolean) => void
  joinChatGroupId: string,
  setJoinChatGroupId: (value: string) => void
  friendRequest: boolean,
  setFriendRequest: (value: boolean) => void
  deleteProfile: boolean,
  setDeleteProfile: (value: boolean) => void
  manageChatGroup: boolean,
  setManageChatGroup: (value: boolean) => void,
  viewChatGroupInfo: boolean,
  setViewChatGroupInfo: (value: boolean) => void,

  groupChatInviteData: {
    roomId: string,
    userId: string,
  },
  setGroupChatInviteData: (value: {
    roomId: string,
    userId: string,
  }) => void,
  inviteFriends: boolean,
  setInviteFriends: (value: boolean) => void,
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export const ModalProvider = ({ children }: { children: ReactNode }) => {
  const [sendGroupInvite, setSendGroupInvite] = useState(false);
  const [joinChatGroup, setJoinChatGroup] = useState(true);
  const [joinChatGroupId, setJoinChatGroupId] = useState("1");
  const [friendRequest, setFriendRequest] = useState(false);
  const [deleteProfile, setDeleteProfile] = useState(false);
  const [manageChatGroup, setManageChatGroup] = useState(false);
  const [inviteFriends, setInviteFriends] = useState(false);
  const [viewChatGroupInfo, setViewChatGroupInfo] = useState(false);
  const [groupChatInviteData, setGroupChatInviteData] = useState<{
    roomId: string,
    userId: string,
  }>({
    roomId: "", userId: "",
  });

  const value: ModalContextType = {
    sendGroupInvite,
    setSendGroupInvite,
    joinChatGroup,
    setJoinChatGroup,
    joinChatGroupId,
    setJoinChatGroupId,
    friendRequest,
    setFriendRequest,
    deleteProfile,
    setDeleteProfile,
    manageChatGroup,
    setManageChatGroup,
    groupChatInviteData,
    setGroupChatInviteData,
    inviteFriends,
    setInviteFriends,
    viewChatGroupInfo,
    setViewChatGroupInfo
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
