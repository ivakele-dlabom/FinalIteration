import React from "react";
import { MoreVertical, Pencil } from "lucide-react";
import "./ViewJoinedChatGroups.css";
import type {ChatMessage} from "@/Components/view-joined-chat-groups/ViewJoinedChatGroupWrapper.tsx";
import {useNavigate} from "react-router-dom";



export interface ViewChatProps {
    roomName: string;
    roomSubtitle?: string;
    roomAvatarUrl?: string;
    roomAvatarColor?: string;
    messages: ChatMessage[];
    onOpenMenu?: () => void;
    onCompose?: () => void;
}

const ViewChat: React.FC<ViewChatProps> = ({
                                               roomName,
                                               roomSubtitle = "Group info",
                                               roomAvatarUrl,
                                               roomAvatarColor = "#c96a68",
                                               messages,
                                               onOpenMenu,
                                               onCompose,
                                           }) => {
    const navigate = useNavigate();
    return (
        <div className="view-chat">
            <div className="view-chat__header">
                <div
                    className="view-chat__room-avatar"
                    style={
                        roomAvatarUrl
                            ? { backgroundImage: `url(${roomAvatarUrl})` }
                            : { backgroundColor: roomAvatarColor }
                    }
                />
                <div className="view-chat__room-info">
                    <span className="view-chat__room-name">{roomName}</span>
                    <span className="view-chat__room-subtitle">{roomSubtitle}</span>
                </div>
                <button
                    type="button"
                    className="view-chat__menu-btn"
                    onClick={onOpenMenu}
                    aria-label="Open chat menu"
                >
                    <MoreVertical size={20} />
                </button>
            </div>

            <div className="view-chat__messages">
                {messages.map((message) => (
                    <div
                        key={message.id}
                        className={`view-chat__message-row ${
                            message.isOwn ? "view-chat__message-row--own" : ""
                        }`}
                    >
                        {!message.isOwn && (
                            <div
                                className="view-chat__message-avatar"
                                style={
                                    message.senderAvatarUrl
                                        ? { backgroundImage: `url(${message.senderAvatarUrl})` }
                                        : { backgroundColor: message.senderColor ?? "#5c6b6e" }
                                }
                            >
                                {!message.senderAvatarUrl && message.senderInitial}
                            </div>
                        )}

                        <div className="view-chat__bubble">
                            {!message.isOwn && (
                                <span className="view-chat__bubble-sender">
                  <button className={"hover:cursor-pointer"} onClick={() => navigate("/view/users/iva@gmail.com")}>{message.senderName}</button>
                </span>
                            )}
                            <p className="view-chat__bubble-text">{message.text}</p>
                        </div>
                    </div>
                ))}
            </div>

            <button
                type="button"
                className="view-chat__compose-btn"
                onClick={onCompose}
                aria-label="Compose message"
            >
                <Pencil size={20} />
            </button>
        </div>
    );
};

export default ViewChat;