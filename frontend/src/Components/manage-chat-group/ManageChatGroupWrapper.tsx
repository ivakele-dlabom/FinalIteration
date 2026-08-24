import React, { useState } from "react";
import ManageChatGroup from "./ManageChatGroup.tsx";
import { useModal } from "@/context/ModalContext.tsx";
import { useUser } from "@/context/UserContext.tsx";
import { fetchData } from "@/lib/utils.ts";
import { toast } from "@/Components/ui/toast.tsx";

interface ManageChatGroupWrapperProps {
    roomId?: string;
    groupName?: string;
    groupInfo?: string;
    onGroupLeft?: () => void;
}

const ManageChatGroupWrapper: React.FC<ManageChatGroupWrapperProps> = ({
    roomId,
    groupName = "Chat Group",
    groupInfo = "",
    onGroupLeft,
}) => {
    const { setManageChatGroup } = useModal();
    const { user } = useUser();
    const [isLeaving, setIsLeaving] = useState(false);

    const handleLeaveGroup = async () => {
        if (!user || !roomId) return;
        setIsLeaving(true);

        try {
            const res = await fetchData("DELETE", `/api/chat-group/leave`, {
                email: user.email,
                roomId: Number(roomId),
            });

            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.error || "Failed to leave group");
            }

            toast.add({ type: "success", description: "You have left the group." });
            setManageChatGroup(false);
            onGroupLeft?.();
        } catch (err: any) {
            console.error(err);
            toast.add({
                type: "error",
                description: err.message || "Could not leave the group. Please try again.",
                priority: "high",
            });
        } finally {
            setIsLeaving(false);
        }
    };

    return (
        <ManageChatGroup
            groupName={groupName}
            memberCount={45}
            aboutText={groupInfo || "A welcoming space for bird experts of all levels to share knowledge inspiration, get guidance and help you ace your weekly quizzes"}
            createdBy="Ivakele Dlabom"
            createdOn="31 Jan 2026"
            groupLink="madibazwild/chat/group/birdwatcher/invite"
            onClose={() => setManageChatGroup(false)}
            onEditName={() => console.log("edit name")}
            onEditAbout={() => console.log("edit about")}
            onChangeAvatar={() => console.log("change avatar")}
            onCopyLink={() => console.log("link copied")}
            onLeaveGroup={handleLeaveGroup}
            isLeaving={isLeaving}
        />
    );
};

export default ManageChatGroupWrapper;
