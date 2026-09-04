import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ViewGroupInvite from "./ViewGroupInvite.tsx";

type GroupInvite = {
    notificationId: number;
    roomId: number;
    groupName: string;
    senderUsername: string;
    createdDate: string;
    publicStatus: "public" | "private";
};

export default function ViewGroupInviteWrapper() {
    const { notificationId } = useParams();
    const navigate = useNavigate();
    const [invite, setInvite] = useState<GroupInvite | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!notificationId || isNaN(Number(notificationId))) {
            setError("Invalid invite.");
            setLoading(false);
            return;
        }
        async function fetchInvite() {
            try {
                const token = localStorage.getItem("token");
                const response = await fetch(`http://localhost:8089/api/chat-group/invites/${notificationId}`, {
                    headers: { Authorization: `Bearer ${token}` },
                });

                if (!response.ok) {
                    setError("Could not load this invite.");
                    return;
                }

                const data: GroupInvite = await response.json();
                setInvite(data);
            } catch (err) {
                setError("Could not connect to the server.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        }

        fetchInvite();
    }, [notificationId]);

   async function handleAccept() {
       const token = localStorage.getItem("token");
       const response = await fetch(`http://localhost:8089/api/chat-group/invites/${notificationId}/accept`, {
           method: "POST",
           headers: { Authorization: `Bearer ${token}` },
       });
       if (!response.ok) {
           const errData = await response.json().catch(() => null);
           throw new Error(errData?.error ?? "Failed to accept invite");
       }
   }

   async function handleDecline() {
       const token = localStorage.getItem("token");
       const response = await fetch(`http://localhost:8089/api/chat-group/invites/${notificationId}/decline`, {
           method: "POST",
           headers: { Authorization: `Bearer ${token}` },
       });
       if (!response.ok) {
           const errData = await response.json().catch(() => null);
           throw new Error(errData?.error ?? "Failed to decline invite");
       }
   }

    if (loading) return <p>Loading invite...</p>;
    if (error || !invite) return <p>{error || "Invite not found."}</p>;

    return (
        <ViewGroupInvite
            invite={invite}
            onAccept={handleAccept}
            onDecline={handleDecline}
            onDone={() => navigate("/home")}
        />
    );
}