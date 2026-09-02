import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bell } from "lucide-react";
import { useUser } from "../../context/UserContext.tsx";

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
            setLoading(false);
        }
    }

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

    function handleNotificationClick(n: NotificationItem) {
        setIsOpen(false);
        if (n.type === "ACTIVITY_INVITE") {
            navigate(`/activity-invite/${n.notificationId}`);
        }
    }

    return (
        <div className="relative">
            <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                aria-label="Notifications"
                className="relative hover:text-neutral-950"
            >
                <Bell className="h-6 w-6" fill="currentColor" />
                {notifications.length > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                        {notifications.length}
                    </span>
                )}
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-lg bg-green-900 text-white shadow-lg z-50">
                    <div className="flex items-center justify-between border-b border-green-700 px-4 py-3">
                        <span className="font-semibold">Notifications</span>
                        {notifications.length > 0 && (
                            <button
                                type="button"
                                onClick={handleClearAll}
                                className="text-xs rounded bg-green-700 px-2 py-1 hover:bg-green-600"
                            >
                                Clear all
                            </button>
                        )}
                    </div>

                    {loading && <p className="px-4 py-3 text-sm text-green-100">Loading...</p>}

                    {!loading && notifications.length === 0 && (
                        <p className="px-4 py-3 text-sm text-green-100">No notifications yet</p>
                    )}

                    {!loading &&
                        notifications.map((n) => (
                            <div
                                key={n.notificationId}
                                onClick={() => handleNotificationClick(n)}
                                className="cursor-pointer border-b border-green-800 px-4 py-3 last:border-0 hover:bg-green-800"
                            >
                                <p className="text-sm">{n.description}</p>
                                <p className="mt-1 text-xs text-green-200">
                                    {n.dateToSend} · {n.timeToSend}
                                </p>
                            </div>
                        ))}
                </div>
            )}
        </div>
    );
}