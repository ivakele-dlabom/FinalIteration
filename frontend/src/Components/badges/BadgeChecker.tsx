import { useState, useCallback } from "react";

const API_BASE = "http://localhost:8089";

export type EarnedBadge = {
    badgeId: number;
    badgeName: string;
    badgeDescription: string;
    earnedMessage: string;
    dateEarned: string;
};

export function useBadgeCheck(email: string | undefined) {
    const [queue, setQueue] = useState<EarnedBadge[]>([]);

    const checkForNewBadges = useCallback(async (): Promise<EarnedBadge | null> => {
        if (!email) return null;

        try {
            const token = localStorage.getItem("token");
            const res = await fetch(`${API_BASE}/api/badges-earned/${encodeURIComponent(email)}`, {
                headers: { Authorization: `Bearer ${token}` },
            });

            if (!res.ok) return null;

            const earned: EarnedBadge[] = await res.json();
            const storageKey = `seenBadgeIds:${email}`;
            const seenIds: number[] = JSON.parse(localStorage.getItem(storageKey) || "[]");
            const unseen = earned.filter(b => !seenIds.includes(b.badgeId));

            if (unseen.length === 0) return null;

            localStorage.setItem(
                storageKey,
                JSON.stringify([...seenIds, ...unseen.map(b => b.badgeId)])
            );

            const today = new Date().toLocaleDateString("en-CA");
            const toShow = unseen
                .filter(b => b.dateEarned === today)
                .sort((a, b) => b.badgeId - a.badgeId);

            if (toShow.length === 0) return null;

            setQueue(prev => [...prev, ...toShow]);
            return toShow[0];
        } catch (err) {
            console.error("Could not check for new badges:", err);
            return null;
        }
    }, [email]);

    const clearPendingBadge = useCallback(() => {
        setQueue(prev => prev.slice(1));
    }, []);

    return { pendingBadge: queue[0] ?? null, checkForNewBadges, clearPendingBadge };
}