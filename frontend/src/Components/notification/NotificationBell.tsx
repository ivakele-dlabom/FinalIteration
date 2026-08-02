import { useState } from "react";
import { useNotifications } from "./useNotification";
import PopUpMessage from "./PopUpMessage";
import "./NotificationBell.css";

export default function NotificationBell() {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const {
        notifications,
        activePopup,
        dismissPopup,
        markAsRead,
        deleteNotification,
        unreadCount,
    } = useNotifications();

    function handleToggleDropdown() {
        setIsOpen(!isOpen);
    }

    function handleViewNotification(id: string) {
        markAsRead(id);
    }

    function handleDeleteNotification(id: string) {
        deleteNotification(id);
    }

    return (
        <div className="notification-bell-container">
            <button
                type="button"
                className="notification-bell-button"
                onClick={handleToggleDropdown}
                aria-label="Notifications"
            >
                🔔
                {unreadCount > 0 && (
                    <span className="notification-badge">{unreadCount}</span>
                )}
            </button>
            {isOpen && (
                <div className="notification-dropdown">
                    {notifications.length === 0 && (
                        <p className="notification-empty">No notifications yet</p>
                    )}

                    {notifications.map((item) => (
                        <div
                            key={item.id}
                            className={`notification-item ${item.read ? "" : "notification-item--unread"}`}
                            onClick={() => handleViewNotification(item.id)}
                        >
                            <span className="notification-message">{item.message}</span>
                            <button
                                type="button"
                                className="notification-delete-button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleDeleteNotification(item.id);
                                }}
                            >
                                ✕
                            </button>
                        </div>
                    ))}
                </div>
            )}
            {activePopup && (
            <PopUpMessage message={activePopup.message} onClose={dismissPopup} />
            )}
        </div>
    );
}