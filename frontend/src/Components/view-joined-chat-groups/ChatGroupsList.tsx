import "./ViewJoinedChatGroups.css";

export interface ChatRoom {
    id: string;
    name: string;
    lastMessageSender: string;
    lastMessage: string;
    time: string;
    unreadCount?: number;
    avatarUrl?: string;
    avatarColor?: string;
}

export interface ChatGroupsListProps {
    title?: string;
    rooms: ChatRoom[];
    activeRoomId?: string;
    onSelectRoom?: (roomId: string) => void;
}

const ChatGroupsList: React.FC<ChatGroupsListProps> = ({
                                                         title = "Chat Rooms",
                                                         rooms,
                                                         activeRoomId,
                                                         onSelectRoom,
                                                     }) => {
    return (
        <div className="chat-rooms flex-1">
            <div className="chat-rooms__header">
                <h2 className="chat-rooms__title">{title}</h2>
            </div>

            <div className="chat-rooms__list">
                {rooms.map((room) => (
                    <button
                        key={room.id}
                        type="button"
                        className={`chat-rooms__item ${
                            room.id === activeRoomId ? "chat-rooms__item--active" : ""
                        }`}
                        onClick={() => onSelectRoom?.(room.id)}
                    >
                        <div
                            className="chat-rooms__avatar"
                            style={
                                room.avatarUrl
                                    ? { backgroundImage: `url(${room.avatarUrl})` }
                                    : { backgroundColor: room.avatarColor ?? "#c96a68" }
                            }
                        />

                        <div className="chat-rooms__info">
                            <span className="chat-rooms__name">{room.name}</span>
                            <span className="chat-rooms__preview">
                {room.lastMessageSender}: {room.lastMessage}
              </span>
                        </div>

                        <div className="chat-rooms__meta">
                            <span className="chat-rooms__time">{room.time}</span>
                            {room.unreadCount ? (
                                <span className="chat-rooms__unread">{room.unreadCount}</span>
                            ) : null}
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default ChatGroupsList;