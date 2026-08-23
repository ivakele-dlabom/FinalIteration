import { useEffect, useState } from "react";
import { useUser } from "../../context/UserContext";

import "./ViewBadges.css";

const API_BASE = "http://localhost:8089";

type Badge = {
    badgeId: number;
    badgeName: string;
    badgeDescription: string;
    dateEarned: string;
};

export default function ViewBadges() {
    const { user } = useUser();
    const [badges, setBadges] = useState<Badge[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>("");

    useEffect(() => {
        if (user) {
            getBadges();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [user]);

    async function getBadges() {
        setLoading(true);
        setError("");
        try {
            const token = localStorage.getItem("token");
            const fetched = await fetch(
                `${API_BASE}/api/badges-earned/${encodeURIComponent(user!.email)}`,
                { headers: { Authorization: `Bearer ${token}` } }
            );
            if (!fetched.ok) {
                throw new Error("Error");
            }
            const data: Badge[] = await fetched.json();
            setBadges(data);
        } catch (e) {
            setError("Error. Try again later");
        } finally {
            setLoading(false);
        }
    }

    function formatDate(dateStr: string): string {
        const date = new Date(dateStr);
        return date.toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
        });
    }

    return (
        <div className="view-badges-page">
            <h1 className="your-badges">Your Badges</h1>

            {!loading && error && <p className="badge-error">{error}</p>}

            {!loading && !error && badges.length === 0 && (
                <p className="badge-status">No badges have been earned</p>
            )}

            {!loading && !error && badges.length > 0 && (
                <div className="view-badges-body">
                    {badges.map((badge) => (
                        <div key={badge.badgeId} className="badge-section">
                            <img
                                src={`${API_BASE}/api/badges/${badge.badgeId}/image`}
                                alt={badge.badgeName}
                                className="badge-picture"
                            />
                            <h3 className="badge-name">{badge.badgeName}</h3>
                            <p className="badge-description">{badge.badgeDescription}</p>
                            <span className="badge-date">
                                Earned {formatDate(badge.dateEarned)}
                            </span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}