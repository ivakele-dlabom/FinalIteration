import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bell } from "lucide-react";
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

    async function fetchNotifications(silent=false) {
        // setLoading(true);
        if (!silent)setLoading(true);
        try {
            const token = localStorage.getItem("token");
            const response = await fetch(`http://localhost:8089/api/notifications/${user!.email}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            if (!response.ok) throw new Error("Failed to load notifications");
            const data: NotificationItem[] = await response.json();
            setNotifications(data);
        } catch (err) {
            console.error(err);
        } finally {
            if (!silent) setLoading(false);
        }
    }
    useEffect(() => {
        if (!user?.email) return;
        fetchNotifications(true);
        const id = setInterval(() => fetchNotifications(true), 60000);
        return () => clearInterval(id);
    }, [user?.email]);

    async function handleClearAll() {
        if (!user?.email) return;
        try {
            const token = localStorage.getItem("token");
            await fetch(`http://localhost:8089/api/notifications/${user.email}/clear`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` },
            });
            setNotifications([]);
        } catch (err) {
            console.error(err);
        }
    }
    async function handleDeleteOne(notificationId: number) {
        if (!user?.email) return;
        try {
            const token = localStorage.getItem("token");
            await fetch(`http://localhost:8089/api/notifications/${user.email}/${notificationId}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` },
            });
            setNotifications((prev) => prev.filter((n) => n.notificationId !== notificationId));
        } catch (err) {
            console.error(err);
        }
    }

    function handleStartQuiz() {
        setIsOpen(false);
        navigate("/quiz/CHALLENGE");
    }

    function handleNotificationClick(n: NotificationItem) {
        setIsOpen(false);
        if (n.type === "ACTIVITY_INVITE") {
            navigate(`/activity-invite/${n.notificationId}`);
        } else if (n.type === "GROUP_INVITE") {
            navigate(`/group-invite/${n.notificationId}`);
        }
    }

    function formatTimeAgo(dateToSend: string, timeToSend: string): string {
        const sentAt = new Date(`${dateToSend}T${timeToSend}`);
        const diffMs = Date.now() - sentAt.getTime();
        const diffMins = Math.floor(diffMs / 60000);
        if (diffMins < 60) return `${diffMins}m ago`;
        const diffHours = Math.floor(diffMins / 60);
        if (diffHours < 24) return `${diffHours}h ago`;
        const diffDays = Math.floor(diffHours / 24);
        return `${diffDays}d ago`;
    }

    return (
        <div className="notif-bell-container">
            <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                aria-label="Notifications"
                className="notif-bell-button"
            >
                <Bell className="notif-bell-icon" />
                {notifications.length > 0 && (
                    <span className="notif-bell-badge">{notifications.length}</span>
                )}
            </button>

            {isOpen && (
                <div className="notif-dropdown">
                    <h2 className="notif-dropdown-title">Notifications</h2>

                    {loading && <p className="notif-status">Loading...</p>}

                    {!loading && notifications.length === 0 && (
                        <p className="notif-status">No notifications yet</p>
                    )}

                    {!loading && notifications.length > 0 && (
                        <div className="notif-list">
                            {notifications.map((n) => (
                                <div
                                    key={n.notificationId}
                                    onClick={() => handleNotificationClick(n)}
                                    className="notif-card"
                                >
                                    <div className="notif-card-header">
                                        <span className="notif-card-desc">{n.description}</span>
                                        <span className="notif-card-time">
                                            {formatTimeAgo(n.dateToSend, n.timeToSend)}
                                        </span>
                                    </div>

                                    {n.type === "QUIZ_OPENING" && (
                                        <p className="notif-card-detail">Opens at {n.timeToSend}</p>
                                    )}
                                    {n.type === "QUIZ_CLOSING" && (
                                        <p className="notif-card-detail">Closes at {n.timeToSend}</p>
                                    )}

                                    <div className="notif-card-actions" onClick={(e) => e.stopPropagation()}>
                                        {n.type === "QUIZ_OPENING" && (
                                            <button
                                                type="button"
                                                onClick={handleStartQuiz}
                                                className="notif-btn notif-btn-start"
                                            >
                                                Start quiz
                                            </button>
                                        )}
                                        <button
                                            type="button"
                                            onClick={() => handleDeleteOne(n.notificationId)}
                                            className="notif-btn notif-btn-delete"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {notifications.length > 0 && (
                        <button type="button" onClick={handleClearAll} className="notif-clear-all">
                            Clear all
                        </button>
                    )}
                </div>
            )}
        </div>
    );
}