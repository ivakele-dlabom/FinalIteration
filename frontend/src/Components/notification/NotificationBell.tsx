import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../../context/UserContext.tsx";
import "./NotificationBell.css";

type NotificationItem = {
    notificationId: number;
    description: string;
    type: string;
    dateToSend: string;
    timeToSend: string;
};

export default function NotificationBell() {
    const { user } = useUser();
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);
    const [notifications, setNotifications] = useState<NotificationItem[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isOpen && user?.email) {
            fetchNotifications();
        }
    }, [isOpen, user?.email]);

    async function fetchNotifications() {
        setLoading(true);
        try {
            const response = await fetch(`http://localhost:8089/api/notifications/${user!.email}`);
            if (!response.ok) throw new Error("Failed to load notifications");
            const data: NotificationItem[] = await response.json();
            setNotifications(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }

    async function handleClearAll() {
        if (!user?.email) return;
        try {
            await fetch(`http://localhost:8089/api/notifications/${user.email}/clear`, {
                method: "DELETE",
            });
            setNotifications([]);
        } catch (err) {
            console.error(err);
        }
    }

    function handleNotificationClick(n: NotificationItem) {
        setIsOpen(false);
        if (n.type === "ACTIVITY_INVITE") {
            navigate(`/activity-invite/${n.notificationId}`);
        }

    }

    return (
        <div className="notification-bell-container">
            <button
                type="button"
                className="notification-bell-button"
                onClick={() => setIsOpen((prev) => !prev)}
                aria-label="Notifications"
            >
                🔔
                {notifications.length > 0 && (
                    <span className="notification-badge">{notifications.length}</span>
                )}
            </button>

            {isOpen && (
                <div className="notification-dropdown">
                    <div className="notification-dropdown-header">
                        <span>Notifications</span>
                        {notifications.length > 0 && (
                            <button type="button" className="clear-all-btn" onClick={handleClearAll}>
                                Clear all
                            </button>
                        )}
                    </div>

                    {loading && <p className="notification-status">Loading...</p>}

                    {!loading && notifications.length === 0 && (
                        <p className="notification-status">No notifications yet</p>
                    )}

                    {!loading &&
                        notifications.map((n) => (
                            <div
                                key={n.notificationId}
                                className="notification-item"
                                onClick={() => handleNotificationClick(n)}
                            >
                                <span className="notification-desc">{n.description}</span>
                                <span className="notification-date">
                                    {n.dateToSend} · {n.timeToSend}
                                </span>
                            </div>
                        ))}
                </div>
            )}
        </div>
    );
}