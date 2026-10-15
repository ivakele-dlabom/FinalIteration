import "./ViewJoinedChatGroups.css";
import { useAuthImage } from "@/lib/useAuthImage.ts";

export interface ChatRoom {
    id: string;
    name: string;
    time: string;
    unreadCount?: number;
    hasIcon?: boolean;
    avatarColor?: string;
    chatAdmin: {
        userId: string;
    };
}


export interface ChatGroupsListProps {
    title?: string;
    rooms: ChatRoom[];
    activeRoomId?: string;
    onSelectRoom?: (roomId: string) => void;
}

interface ChatRoomItemProps {
    room: ChatRoom;
    isActive: boolean;
    onSelectRoom?: (roomId: string) => void;
}

// Each row resolves its own icon. The icon lives behind a JWT-protected byte
// endpoint, so we fetch it with useAuthImage (same approach as view-profile)
// instead of pointing <img src> straight at the backend.
const ChatRoomItem: React.FC<ChatRoomItemProps> = ({ room, isActive, onSelectRoom }) => {
    const iconUrl = useAuthImage(room.hasIcon ? `/api/chat-group/${room.id}/icon` : null);

    return (
        <button
            type="button"
            className={`chat-rooms__item font-agrandir ${isActive ? "chat-rooms__item--active" : ""}`}
            onClick={() => onSelectRoom?.(room.id)}
        >
            {iconUrl ? (
                <img
                    src={iconUrl}
                    alt={`${room.name} icon`}
                    className="chat-rooms__avatar"
                />
            ) : (
                <div
                    className="chat-rooms__avatar"
                    style={{ backgroundColor: room.avatarColor ?? "#c96a68" }}
                />
            )}

            <div className="chat-rooms__info">
                <span className="chat-rooms__name font-agrandir">{room.name}</span>
            </div>

            <div className="chat-rooms__meta">
                <span className="chat-rooms__time">{room.time}</span>
                {room.unreadCount ? (
                    <span className="chat-rooms__unread">{room.unreadCount}</span>
                ) : null}
            </div>
        </button>
    );
};

const ChatGroupsList: React.FC<ChatGroupsListProps> = ({
                                                         title = "Chat Rooms",
                                                         rooms,
                                                         activeRoomId,
                                                         onSelectRoom,
                                                     }) => {
    return (
        <div className="chat-rooms h-dvh w-[40%]">
            <div className="chat-rooms__header">
                <h2 className="chat-rooms__title font-agrandir">{title}</h2>
            </div>

            <div className="chat-rooms__list">
                {rooms.map((room) => (
                    <ChatRoomItem
                        key={room.id}
                        room={room}
                        isActive={room.id === activeRoomId}
                        onSelectRoom={onSelectRoom}
                    />
                ))}
            </div>
        </div>
    );
};

export default ChatGroupsList;
