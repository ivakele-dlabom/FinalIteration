import { useEffect, useState } from 'react'
import {useModal} from "@/context/ModalContext.tsx";
import ChatGroupInviteModal, {type InviteFriend} from "@/Components/send-group-invite/ChatGroupInviteModal.tsx";
import {useUser} from "@/context/UserContext.tsx";
import {fetchData} from "@/lib/utils.ts";
import {toast} from "@/Components/ui/toast.tsx";

interface FriendResponse {
    userId: number;
    username: string;
    email: string;
}

export const SendGroupInviteModal = () => {
    const {inviteFriends, setInviteFriends, groupChatInviteData} = useModal();
    const {user} = useUser();
    const [friends, setFriends] = useState<InviteFriend[]>([]);

    const initials = (name: string) =>
        name
            .split(" ")
            .map((part) => part.charAt(0))
            .join("")
            .slice(0, 2)
            .toUpperCase();

    const loadInvitableFriends = async () => {
        if (!user || !groupChatInviteData.roomId) return;
        try {
            const res = await fetchData(
                "GET",
                `/api/chat-group/${groupChatInviteData.roomId}/invitable-friends/${user.email}`
            );
            if (!res.ok) throw new Error(`Request failed: ${res.status}`);
            const data: FriendResponse[] = await res.json();

            const mapped: InviteFriend[] = data.map((f) => ({
                id: String(f.userId),
                name: f.username,
                initials: initials(f.username),
            }));
            setFriends(mapped);
        } catch (err) {
            console.error(err);
            toast.add({
                type: "error",
                description: "Could not load friends to invite.",
                priority: "high",
            });
        }
    };

    useEffect(() => {
        if (inviteFriends) {
            loadInvitableFriends();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [inviteFriends, groupChatInviteData.roomId, user]);

    const handleInvite = async (friendId: string) => {
        if (!groupChatInviteData.roomId) return;
        try {
            const res = await fetchData(
                "POST",
                `/api/chat-group/${groupChatInviteData.roomId}/invite/${friendId}`
            );
            if (!res.ok) {
                const errorData = await res.json().catch(() => null);
                throw new Error(errorData?.error || "Failed to send invite");
            }

            toast.add({ type: "success", description: "Invite sent." });
            // Remove the invited friend from the list so they can't be invited twice
            setFriends((prev) => prev.filter((f) => f.id !== friendId));
        } catch (err: any) {
            console.error(err);
            toast.add({
                type: "error",
                description: err.message || "Could not send invite. Please try again.",
                priority: "high",
            });
        }
    };

    return (
        <ChatGroupInviteModal
            isOpen={inviteFriends}
            friends={friends}
            onClose={() => setInviteFriends(false)}
            onInvite={handleInvite}
        />
    );
}
