import React, {useEffect, useRef, useState} from "react";
import { MoreVertical, Pencil } from "lucide-react";
import "./ViewJoinedChatGroups.css";
import type {ChatMessage} from "@/Components/view-joined-chat-groups/ViewJoinedChatGroupWrapper.tsx";
import { useNavigate} from "react-router-dom";
import {fetchData} from "@/lib/utils.ts";
import {toast} from "@/Components/ui/toast.tsx";
import GroupMenu from "@/Components/view-joined-chat-groups/GroupMenu.tsx";
import { useAuthImage } from "@/lib/useAuthImage.ts";



export interface ViewChatProps {
    roomName: string;
    roomSubtitle?: string;
    roomHasIcon?: boolean;
    roomAvatarColor?: string;
    messages: ChatMessage[];
    onCompose?: () => void;
    onDeleteMessage?: (messageId:string)=>void;
    isAdmin: boolean
    roomId?: string,
}

const ViewChat: React.FC<ViewChatProps> = ({roomId, isAdmin, roomName, roomSubtitle = "Group info", roomHasIcon, roomAvatarColor = "#c96a68", messages, onCompose, onDeleteMessage,

                                           }) => {
    const navigate = useNavigate();
    const [userEmails, setUserEmails] = useState<string[]>([]);
    const [openGroupMenu, setOpenGroupMenu] = useState<boolean>(false);
    const messagesRef=useRef<HTMLDivElement>(null);
    const stickToBottomRef=useRef(true);

    useEffect(() => {
        stickToBottomRef.current=true;
    }, [roomId]);

    useEffect(() => {
        const el=messagesRef.current;
        if (el && stickToBottomRef.current){
            el.scrollTop=el.scrollHeight;
        }
    }, [messages]);

    // The group icon lives behind a JWT-protected byte endpoint, so fetch it
    // with useAuthImage (same approach as view-profile) rather than a raw src.
    const roomAvatarUrl = useAuthImage(roomHasIcon && roomId ? `/api/chat-group/${roomId}/icon` : null);

    const handleClickedUsername = (index: number) => {
        const email = userEmails[index];
        if (!email) {

            toast.add({type: "error", description: "Unable to go to user profile", priority: "low"})
            return;
        }
        if (email.length == 0) {
            toast.add({type: "error", description: "Unable to go to user profile", priority: "low"})
        } else {
            navigate(`/view/users/${email}`);
        }
    }
    // we need to get the emails for each user
    // so when the user clicks their username they can see their account
    useEffect(() => {
        const getUserEmails = async () => {
            const emails = await Promise.all(
                messages.map(async (message) => {
                    try {
                        const response = await fetchData("GET", `/api/users/${message.senderUserId}/email`);
                        if (!response.ok) return "";
                        const data: { email: string } = await response.json();
                        return data.email;
                    } catch {
                        return "";
                    }
                })
            );
            setUserEmails(emails);
        };

        getUserEmails();
    }, [messages]);
    // console.log("from Viewchat", roomAvatarUrl)
    return (
        <div className="view-chat">
            <div className="view-chat__header">
                {roomAvatarUrl ? (
                    <img
                        src={roomAvatarUrl}
                        alt={`${roomName} icon`}
                        className="view-chat__room-avatar"
                    />
                ) : (
                    <div
                        className="view-chat__room-avatar"
                        style={{ backgroundColor: roomAvatarColor }}
                    />
                )}
                <div className="view-chat__room-info">
                    <span className="view-chat__room-name font-bold">{roomName}</span>
                    <span className="view-chat__room-subtitle">{roomSubtitle}</span>
                </div>
                <button
                    type="button"
                    className="view-chat__menu-btn"
                    onClick={() => {setOpenGroupMenu(true)}}
                    aria-label="Open chat menu"
                >
                    <MoreVertical size={20} />
                    <GroupMenu isAdmin={isAdmin} roomId={roomId} openGroupMenu={openGroupMenu} setOpenGroupMenu={setOpenGroupMenu}/>
                </button>
            </div>

            <div className="view-chat__messages" ref={messagesRef} onScroll={(e)=>{
                const el=e.currentTarget;
                stickToBottomRef.current=el.scrollHeight-el.scrollTop-el.clientHeight<80;
            }}>
                {messages.map((message, index) => (
                    <div
                        key={message.id}
                        className={`view-chat__message-row ${
                            message.isOwn ? "view-chat__message-row--own" : ""
                        }`}
                    >
                        {!message.isOwn && (
                            <button
                                type="button"
                                onClick={() => handleClickedUsername(index)}
                                className="view-chat__message-avatar hover:cursor-pointer"
                                style={
                                    message.senderAvatarUrl
                                        ? { backgroundImage: `url(${message.senderAvatarUrl})` }
                                        : { backgroundColor: message.senderColor ?? "#5c6b6e" }
                                }
                            >
                                {!message.senderAvatarUrl && message.senderInitial}
                            </button>
                        )}

                        <div className="view-chat__bubble">
                            {!message.isOwn && (
                                <span className="view-chat__bubble-sender">
                  <button className={"hover:cursor-pointer"} onClick={() => handleClickedUsername(index)}>{message.senderName}</button>
                </span>
                            )}
                            <p className="view-chat__bubble-text">{message.text}</p>
                            {message.isOwn &&(
                                <button type="button" className="view-chat__delete-btn" onClick={()=> onDeleteMessage?.(message.id)}>
                                    Delete message
                                </button>
                            )}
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