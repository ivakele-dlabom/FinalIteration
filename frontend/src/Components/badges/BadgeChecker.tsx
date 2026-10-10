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
    const [pendingBadge, setPendingBadge] = useState<EarnedBadge | null>(null);

    const checkForNewBadges = useCallback(async (): Promise<EarnedBadge | null> => {
        if (!email) return null;

        try {
            const token = localStorage.getItem("token");
            const res = await fetch(`${API_BASE}/api/badges-earned/${encodeURIComponent(email)}`, {
                headers: { Authorization: `Bearer ${token}` },
            });

            if (!res.ok) return null;

            const earned: EarnedBadge[] = await res.json();
            const seenIds: number[] = JSON.parse(localStorage.getItem("seenBadgeIds") || "[]");
            const newBadge = earned.find(b => !seenIds.includes(b.badgeId));

            if (newBadge) {
                setPendingBadge(newBadge);
                localStorage.setItem("seenBadgeIds", JSON.stringify([...seenIds, newBadge.badgeId]));
                return newBadge;
            }

            return null;
        } catch (err) {
            console.error("Could not check for new badges:", err);
            return null;
        }
    }, [email]);

    const clearPendingBadge = useCallback(() => {
        setPendingBadge(null);
    }, []);

    return { pendingBadge, checkForNewBadges, clearPendingBadge };
}