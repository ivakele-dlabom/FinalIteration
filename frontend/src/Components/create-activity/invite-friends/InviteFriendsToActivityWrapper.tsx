import { useEffect, useState } from "react";
import { useUser } from "../../../context/UserContext.tsx";
import InviteFriendsToActivity, { type Friend } from "./InviteFriendsToActivity.tsx";

type FriendUserResponse = {
    userId: number;
    username: string;
    email: string;
};

type Props = {
    selectedIds: Set<string>;
    onToggle: (friendId: string) => void;
    onClose: () => void;
};

export default function InviteFriendsToActivityWrapper({ selectedIds, onToggle, onClose }: Props) {
    const { user } = useUser();
    const [friends, setFriends] = useState<Friend[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!user?.email) return;

        const fetchFriends = async () => {
            try {
                const token = localStorage.getItem("token");
                const response = await fetch(`http://localhost:8089/api/friends/${user.email}/users`, {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                if (!response.ok) {
                    setError("Could not load your friends list.");
                    return;
                }

                const data: FriendUserResponse[] = await response.json();
                const mapped: Friend[] = data.map((f) => ({
                    id: String(f.userId),
                    name: f.username,
                    avatarInitial: f.username.charAt(0).toUpperCase(),
                }));
                setFriends(mapped);
            } catch (err) {
                setError("Could not connect to the server.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchFriends();
    }, [user?.email]);

    return (
        <InviteFriendsToActivity
            friends={friends}
            selectedIds={selectedIds}
            onToggle={onToggle}
            onClose={onClose}
            loading={loading}
            error={error}
        />
    );
}