import React, { useState } from "react";
import SendFriendRequestModal from "./SendFriendRequestModal";

const SendFriendRequestModalWrapper: React.FC = () => {
    const [isOpen, setIsOpen] = useState(true);

    return (
        <SendFriendRequestModal
            isOpen={isOpen}
            recipientName="Ivakele Dlabom"
            onClose={() => setIsOpen(false)}
            onCancel={() => setIsOpen(false)}
            onSendRequest={() => {
                console.log("friend request sent");
                setIsOpen(false);
            }}
        />
    );
};

export default SendFriendRequestModalWrapper;