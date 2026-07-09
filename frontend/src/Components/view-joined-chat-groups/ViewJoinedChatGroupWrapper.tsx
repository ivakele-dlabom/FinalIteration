import React, {useState} from 'react'
import ChatGroupsList, {type ChatRoom} from "./ChatGroupsList.tsx";
import ViewChat, {type ChatMessage} from "./ViewChat.tsx";
import "./ViewJoinedChatGroups.css";

const rooms: ChatRoom[] = [
    {
        id: "1",
        name: "Bird watchers",
        lastMessageSender: "Ivakele",
        lastMessage: "Let's go watching",
        time: "13:05",
        unreadCount: 5,
    },
    {
        id: "2",
        name: "Bird watchers",
        lastMessageSender: "Ivakele",
        lastMessage: "Let's go watching",
        time: "13:05",
        unreadCount: 5,
    },
    {
        id: "3",
        name: "Bird watchers",
        lastMessageSender: "Ivakele",
        lastMessage: "Let's go watching",
        time: "13:05",
        unreadCount: 5,
    },
    {
        id: "4",
        name: "Bird watchers",
        lastMessageSender: "Ivakele",
        lastMessage: "Let's go watching",
        time: "13:05",
        unreadCount: 5,
    },
];

export const ViewJoinedChatGroupWrapper = () => {
    const [activeRoomId, setActiveRoomId] = useState("1");
    const messages: ChatMessage[] = [
        {
            id: "1",
            senderName: "Ivakele",
            senderInitial: "I",
            text: "Let us watch",
        },
    ];

    return (
        <div className={"view-joined-chat-group-wrapper_div"}>
            <ChatGroupsList

                rooms={rooms}
                activeRoomId={activeRoomId}
                onSelectRoom={setActiveRoomId}
            />
            <ViewChat
                roomName="Bird watchers"
                roomSubtitle="Group info"
                messages={messages}
                onOpenMenu={() => console.log("open menu")}
                onCompose={() => console.log("compose message")}
            />
        </div>
    )
}
