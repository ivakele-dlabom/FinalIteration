import {useState} from "react";
import SendFriendRequestModal from "./SendFriendRequestModal";
import {useUser} from "../../context/UserContext.tsx";

interface SendFriendRequestWrapperProps {
    isOpen: boolean;
    recipientName: string;
    recipientEmail: string;
    onClose: () => void;
    onRequestSent?: () => void;
}

const SendFriendRequestModalWrapper = ({
    isOpen,
    recipientName,
    recipientEmail,
    onClose,
    onRequestSent,
}: SendFriendRequestWrapperProps) => {
    const {user} = useUser();
    const [sending, setSending] = useState(false);

    const handleSendRequest = async () => {
        if (!user) return;
        setSending(true);
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('http://localhost:8089/api/friends/request', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify({
                    senderEmail: user.email,
                    receiverEmail: recipientEmail,
                }),
            });

            if (response.ok) {
                onRequestSent?.();
                onClose();
            } else {
                console.error("Failed to send friend request");
            }
        } catch (error) {
            console.error("Error sending friend request:", error);
        } finally {
            setSending(false);
        }
    };

    return (
        <SendFriendRequestModal
            isOpen={isOpen}
            recipientName={recipientName}
            onClose={onClose}
            onCancel={onClose}
            onSendRequest={handleSendRequest}
        />
    );
};

export default SendFriendRequestModalWrapper;
