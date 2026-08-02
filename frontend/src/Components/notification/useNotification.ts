import { useState, useEffect } from "react";

type Notifications = {
    id: string;
    message: string;
    type: string;
    createdAt: string;
    read: boolean;
};

export function useNotifications(){
    const [notifications, setNotifications] = useState<Notifications[]>([]);
    const [activePopup, setActivePopup] = useState<Notifications | null>(null);

    useEffect(() => {
        checkNotification();

        const interval= setInterval(checkNotification,15000);

        return()=>clearInterval(interval);
    }, []);

    async function checkNotification(){
        try{
            //replace with real backend url
            const response = await fetch("/api/notifications/me");
            if (!response.ok) {
                return;
            }
            const data: Notifications[] = await response.json();

            const newOnes = data.filter(
                (item) => !notifications.some((existing) => existing.id === item.id)
            );

            setNotifications(data);

            if (newOnes.length > 0) {
                setActivePopup(newOnes[0]);
            }
        } catch (e) {
            // ignore for now
        }
    }
    async function markAsRead(id: string) {
        try {
            // TODO: replace with real backend url
            await fetch(`/api/notifications/${id}/read`, { method: "PATCH" });
            setNotifications((prev) =>
                prev.map((item) => (item.id === id ? { ...item, read: true } : item))
            );
        } catch (e) {
            // ignore for now
        }
    }

    function dismissPopup(){
        setActivePopup(null);
    }

    async function deleteNotification(id: string) {
        try {
            // TODO: replace with real backend url
            await fetch(`/api/notifications/${id}`, { method: "DELETE" });
            setNotifications((prev) => prev.filter((item) => item.id !== id));
        } catch (e) {
            // ignore for now
        }
    }

    const unreadCount = notifications.filter((item) => !item.read).length;
    
    return {
        notifications,
        activePopup,
        dismissPopup,
        markAsRead,
        deleteNotification,
        unreadCount,
    };
}