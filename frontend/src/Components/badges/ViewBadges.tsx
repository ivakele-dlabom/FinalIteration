import { useEffect, useState } from "react";
import { useUser } from "../../context/UserContext";

import "./ViewBadges.css";
import Navbar from "../navBar/NavBar.tsx";

const API_BASE = "http://localhost:8089";

type EarnedBadge = {
    badgeId: number;
    badgeName: string;
    badgeDescription: string;
    dateEarned: string;
};

type AllBadge={
    badgeId:number;
    badgeName:string;
    badgeDescription:string;
    badgeImgURL:string;
};

type BadgeProgress = {
    badgeId: number;
    animalGroupName: string;
    current: number;
    required: number;
};

type DisplayBadge= AllBadge&{
    earned:boolean;
    dateEarned?:string;
    progress?:BadgeProgress;
};

export default function ViewBadges() {
    const { user } = useUser();
    const [badges, setBadges] = useState<DisplayBadge[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>("");

    useEffect(() => {
        if (user) {
            getBadges();
        }
    }, [user]);

    async function getBadges() {
        setLoading(true);
        setError("");
        try {
            const token = localStorage.getItem("token");
            const headers = { Authorization: `Bearer ${token}` };
            const [allRes, earnedRes, progressRes] = await Promise.all([
                fetch(`${API_BASE}/api/badges`, { headers }),
                fetch(`${API_BASE}/api/badges-earned/${encodeURIComponent(user!.email)}`, { headers }),
                fetch(`${API_BASE}/api/badges-earned/my-progress`, { headers }),
            ]);

            if (!allRes.ok || !earnedRes.ok) {
                throw new Error("Error");
            }
            const allBadges:AllBadge[]=await allRes.json();
            const earnedBadges:EarnedBadge[]=await earnedRes.json();
            const progressList:BadgeProgress[]= progressRes.ok ? await progressRes.json() : [];
            const earnedMap=new Map(earnedBadges.map((b)=>[b.badgeId,b.dateEarned]));
            const progressMap=new Map(progressList.map((p)=>[p.badgeId, p]));

            const combined:DisplayBadge[] =allBadges.map((badge)=>({
                            ...badge,
                            earned:earnedMap.has(badge.badgeId),
                            dateEarned:earnedMap.get(badge.badgeId),
                            progress: progressMap.get(badge.badgeId),
                 }));
            setBadges(combined);

        } catch {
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
<div>

    <Navbar />
        <div className="view-badges-page">

            <h1 className="your-badges">Your Badges</h1>

                {loading && <p className="badge-status">Loading badges...</p>}

            {!loading && error && <p className="badge-error">{error}</p>}

                {!loading && !error && badges.length === 0 && (<p className="badge-status">No Badges Exist</p>
            )}
            {!loading && !error && badges.length > 0 && (
                <div className="view-badges-body">
                    {badges.map((badge) => (
                        <div key={badge.badgeId} className={`badge-section ${!badge.earned ? "badge-locked" : ""}`}>
                            <img
                                src={`${API_BASE}/api/badges/${badge.badgeId}/image`}
                                alt={badge.badgeName}
                                className="badge-picture"
                            />
                            <h3 className="badge-name">{badge.badgeName}</h3>
                            <p className="badge-description">{badge.badgeDescription}</p>

                            {badge.earned ?(
                            <span className="badge-date">
                                Earned {formatDate(badge.dateEarned!)}
                            </span>
                            ) :(
                                    <>
                                        {badge.progress && (
                                            <p className="badge-description">
                                                Progress: {badge.progress.current} / {badge.progress.required}
                                            </p>
                                        )}
                                    <span className="badge-date badge-date-locked">Locked</span>
                                    </>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
