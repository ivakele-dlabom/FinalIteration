import React, { useCallback, useEffect, useState } from "react";
import ManageChatGroup from "./ManageChatGroup.tsx";
import { useModal } from "@/context/ModalContext.tsx";
import { useUser } from "@/context/UserContext.tsx";
import { fetchData } from "@/lib/utils.ts";
import { toast } from "@/Components/ui/toast.tsx";
import { useAuthImage } from "@/lib/useAuthImage.ts";
import { BASE_URL } from "@/lib/constants.ts";
import {ViewGroupInfo} from "@/Components/manage-chat-group/ViewGroupInfo.tsx";

interface ManageChatGroupWrapperProps {
    roomId?: string;
    onGroupLeft?: () => void;
    onGroupUpdated?: () => void;
}

interface GroupDetails {
    roomId: number;
    groupName: string;
    publicStatus: string;
    groupInfo: string | null;
    descr: string | null;
    memberCount: number;
    createdDate: string | null;
    adminUsername: string | null;
    adminUserId: number | null;
    hasIcon: boolean;
}

const ManageChatGroupWrapper: React.FC<ManageChatGroupWrapperProps> = ({
    roomId,
    onGroupLeft,
    onGroupUpdated,
}) => {
    const { setManageChatGroup } = useModal();
    const { user } = useUser();
    const [isLeaving, setIsLeaving] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [details, setDetails] = useState<GroupDetails | null>(null);
    const {manageChatGroup, viewChatGroupInfo} = useModal();

    // Icon is only fetched (and re-fetched) when the group actually has one
    const iconPath = roomId && details?.hasIcon ? `/api/chat-group/${roomId}/icon` : null;
    const iconUrl = useAuthImage(iconPath);

    const loadDetails = useCallback(async () => {
        if (!roomId) return;
        try {
            const res = await fetchData("GET", `/api/chat-group/${roomId}/details`);
            if (!res.ok) throw new Error(`Request failed: ${res.status}`);
            const data: GroupDetails = await res.json();
            setDetails(data);
        } catch (err) {
            console.error(err);
            toast.add({
                type: "error",
                description: "Could not load group details.",
                priority: "high",
            });
        }
    }, [roomId]);

    useEffect(() => {
        loadDetails();
    }, [loadDetails]);

    const canEdit = !!user && !!details?.adminUserId && String(details.adminUserId) === String(user.userId);

    const handleSave = async ({ name, about, photo }: { name: string; about: string; photo: File | null }) => {
        if (!roomId || !canEdit) return;
        setIsSaving(true);

        try {
            const formData = new FormData();
            formData.append("name", name);
            formData.append("description", about);
            if (photo) {
                formData.append("photo", photo);
            }

            const token = localStorage.getItem("token");
            const res = await fetch(`${BASE_URL}/api/chat-group/${roomId}`, {
                method: "PUT",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body: formData,
            });

            if (!res.ok) {
                const errorData = await res.json().catch(() => null);
                throw new Error(errorData?.error || "Failed to update group");
            }

            toast.add({ type: "success", description: "Group updated." });
            await loadDetails();
            onGroupUpdated?.();
        } catch (err: any) {
            console.error(err);
            toast.add({
                type: "error",
                description: err.message || "Could not update the group. Please try again.",
                priority: "high",
            });
        } finally {
            setIsSaving(false);
        }
    };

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

    return (<>
            { manageChatGroup &&
        <ManageChatGroup
            groupName={details?.groupName ?? "Chat Group"}
            memberCount={details?.memberCount ?? 0}
            avatarUrl={iconUrl ?? undefined}
            aboutText={details?.descr ?? details?.groupInfo ?? ""}
            createdBy={details?.adminUsername ?? "Unknown"}
            createdOn={details?.createdDate ?? ""}
            groupLink={roomId ? `madibazwild/chat/group/${roomId}/invite` : ""}
            canEdit={canEdit}
            isSaving={isSaving}
            onClose={() => setManageChatGroup(false)}
            onSave={handleSave}
            onLeaveGroup={handleLeaveGroup}
            isLeaving={isLeaving}
        />}
        { viewChatGroupInfo &&
            <ViewGroupInfo    groupName={details?.groupName ?? "Chat Group"}
            memberCount={details?.memberCount ?? 0}
            avatarUrl={iconUrl ?? undefined}
            aboutText={details?.descr ?? details?.groupInfo ?? ""}
            createdBy={details?.adminUsername ?? "Unknown"}
            createdOn={details?.createdDate ?? ""}
            groupLink={roomId ? `madibazwild/chat/group/${roomId}/invite` : ""}
            onLeaveGroup={handleLeaveGroup}
            isLeaving={isLeaving}/>
        }
        </>
    );
};

export default ManageChatGroupWrapper;
