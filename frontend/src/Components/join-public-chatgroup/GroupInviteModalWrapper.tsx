import React, { useState } from "react";
import { Users, Send } from "lucide-react";
import GroupInviteModal, { type GroupFeature } from "./GroupInviteModal.tsx";
import { useModal } from "@/context/ModalContext.tsx";
import { useUser } from "@/context/UserContext.tsx";
import { toast } from "@/Components/ui/toast.tsx";

const features: GroupFeature[] = [
  {
    id: "1",
    icon: <Users size={24} />,
    title: "Anyone can join and participate",
    description: "This is a public chat room. No approval needed",
  },
  {
    id: "2",
    icon: <Send size={24} />,
    title: "Share info, learn and have fun.",
    description: "Share your insight, ask, questions and connect.",
  },
];

const GroupInviteModalWrapper: React.FC = () => {
  const { joinChatGroup, setJoinChatGroup, joinChatGroupId } = useModal();
  const { user } = useUser();
  const [isJoining, setIsJoining] = useState(false);

  if (!user) {
    toast.add({ title: "Error", description: "You must be logged in to join a chat group" });
    setJoinChatGroup(false);
    return null;
  }

  const onJoin = async () => {
    if (isJoining) return;
    setIsJoining(true);

    try {
      const token = localStorage.getItem("token");
      const response = await fetch("http://localhost:8089/api/chat-group/join", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          email: user.email,
          roomId: Number(joinChatGroupId),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        toast.add({ title: "Error", description: "Failed to join chat group" });
      }

      toast.add({ title: "Success", description: "You have successfully joined the group!" });
      setJoinChatGroup(false);
    } catch (error: any) {
      toast.add({ title: "Error", description: error.message || "Failed to join chat group" });
    } finally {
      setIsJoining(false);
    }
  };
  const onCancel = () => {
    setJoinChatGroup(false);
    set
  };
  return (
    <GroupInviteModal
      isOpen={joinChatGroup}
      groupName="Bird Watchers"
      isPublic
      description="A welcoming space for bird experts of all levels to share knowledge inspiration, get guidance and help you ace your weekly quizzes"
      memberCount="1.2K"
      messagesPerDay="200"
      createdOn="31 Jan 2026"
      features={features}
      onClose={() => setJoinChatGroup(false)}
      onCancel={() => setJoinChatGroup(false)}
      onJoin={onJoin}
    />
  );
};

export default GroupInviteModalWrapper;
