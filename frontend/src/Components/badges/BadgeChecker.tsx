import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { useUser } from "../../context/UserContext";
import ObtainBadge from "./ObtainBadge.tsx";
import { useLocation } from "react-router-dom";
const API_BASE = "http://localhost:8089";

export type EarnedBadge = {
    badgeId:number;
    badgeName: string;
    badgeDescription: string;
    earnedMessage:string;
    dateEarned: string;
    requiredCount?: number | null;
};
type BadgeContextType = {
    pendingBadge: EarnedBadge | null;
    checkForNewBadges:() => Promise<EarnedBadge | null>;
    clearPendingBadge:() => void;
};

const BadgeContext = createContext<BadgeContextType | undefined>(undefined);
export function BadgeProvider({children}: { children: ReactNode }) {
    const {user } = useUser();
    const { pathname } = useLocation();
    const onAuthPage = pathname === "/"|| pathname === "/login" || pathname === "/signup";
    const email =user?.email;

    //badges earned but not yet shown(lowest requirement first)
    const [queue, setQueue] = useState<EarnedBadge[]>([]);

    const checkForNewBadges = useCallback(async (): Promise<EarnedBadge | null> => {
        if (!email) return null;
        try {
            const token = localStorage.getItem("token");
            const res = await fetch(`${API_BASE}/api/badges-earned/unseen`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            if (!res.ok) return null;

            const unseen: EarnedBadge[] = await res.json();
            setQueue(unseen);
            return unseen[0] ?? null;
        } catch (err) {
            console.error("Could not check for new badges:", err);
            return null;
        }
    }, [email]);
    useEffect(() => {
        if (email) {
            checkForNewBadges();
        } else {
            setQueue([]);
        }
    }, [email, checkForNewBadges]);

    const clearPendingBadge = useCallback(() => {
        setQueue(prev => {
            const [current, ...rest] = prev;
            if (current) {
                const token = localStorage.getItem("token");
                fetch(`${API_BASE}/api/badges-earned/${current.badgeId}/seen`, {
                    method: "POST",
                    headers: { Authorization: `Bearer ${token}` },
                }).catch(err => console.error("Could not mark badge as seen:", err));
            }
            return rest;
        });
    }, []);
    const pendingBadge = queue[0] ?? null;

    return (
        <BadgeContext.Provider value={{ pendingBadge, checkForNewBadges, clearPendingBadge }}>
            {children}
            {pendingBadge && !onAuthPage && (
                <ObtainBadge
                    key={pendingBadge.badgeId}
                    badgeId={pendingBadge.badgeId}
                    badgeName={pendingBadge.badgeName}
                    earnedMessage={pendingBadge.earnedMessage}
                    dateEarned={pendingBadge.dateEarned}
                    onClose={clearPendingBadge}
                />
            )}
        </BadgeContext.Provider>
    );
}

export function useBadgeCheck(): BadgeContextType {
    const context = useContext(BadgeContext);
    if (context=== undefined) {
        throw new Error("useBadgeCheck must be used within a BadgeProvider");
    }
    return context;
}