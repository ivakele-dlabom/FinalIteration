import React, { useState } from "react";
import { Users, Send } from "lucide-react";
import GroupInviteModal, {type GroupFeature } from "./GroupInviteModal.tsx";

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
  const [isOpen, setIsOpen] = useState(true);

  return (
    <GroupInviteModal
      isOpen={isOpen}
      groupName="Bird Watchers"
      isPublic
      description="A welcoming space for bird experts of all levels to share knowledge inspiration, get guidance and help you ace your weekly quizzes"
      memberCount="1.2K"
      messagesPerDay="200"
      createdOn="31 Jan 2026"
      features={features}
      onClose={() => setIsOpen(false)}
      onCancel={() => setIsOpen(false)}
      onJoin={() => {
        console.log("joined group");
        setIsOpen(false);
      }}
    />
  );
};

export default GroupInviteModalWrapper;
