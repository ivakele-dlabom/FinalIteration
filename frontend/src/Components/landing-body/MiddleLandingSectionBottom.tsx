import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./MiddleLandingSectionBottom.css";

const API_BASE = "http://localhost:8089";

type Activity = {
    activityId: number;
    title: string;
    description: string;
    location: string;
    activityDate: string; // "YYYY-MM-DD"
    activityTime: string; // "HH:mm:ss"
    visibility: string;
    roomId: number | null;
    chatGroupName: string | null;
};

function formatDate(dateStr: string) {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-ZA", { day: "numeric", month: "long" });
}

function formatTime(timeStr: string) {
    return timeStr.slice(0, 5); // "14:00:00" -> "14:00"
}

export default function MiddleLandingSectionBottom() {
    const [activities, setActivities] = useState<Activity[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        async function fetchUpcomingActivities() {
            const token = localStorage.getItem("token");
            try {
                const response = await fetch(`${API_BASE}/api/activities/my`, {
                    headers: { Authorization: `Bearer ${token}` },
                });

                if (!response.ok) {
                    throw new Error(`Request failed with status ${response.status}`);
                }

                                const data: Activity[] = await response.json();

                                const sorted = [...data].sort((a, b) => {
                                    const dateTimeA = `${a.activityDate}T${a.activityTime}`;
                                    const dateTimeB = `${b.activityDate}T${b.activityTime}`;
                                    return dateTimeA.localeCompare(dateTimeB);
                                });

                                setActivities(sorted.slice(0, 3));
            } catch (err) {
                console.error("Could not load upcoming activities:", err);
                setError("Could not load your activities.");
            } finally {
                setLoading(false);
            }
        }

        fetchUpcomingActivities();
    }, []);

    return (
        <div className="middle-landing-section-bottom">
            <h2>Your Upcoming Activities</h2>

            {loading && <p className="activities-status">Loading activities...</p>}
            {!loading && error && <p className="activities-status">{error}</p>}
            {!loading && !error && activities.length === 0 && (
                <p className="activities-status">No upcoming activities yet.</p>
            )}

            {!loading && !error && activities.length > 0 && (
                <ul>
                    {activities.map((activity) => (
                        <li key={activity.activityId}>
                            <div>
                                {activity.title}{" "}
                                <span className={`visibility-tag visibility-${activity.visibility.toLowerCase()}`}>
                                    · {activity.visibility}
                                </span>
                            </div>
                            <div>
                                {formatDate(activity.activityDate)} - {formatTime(activity.activityTime)}
                            </div>
                            <button
                                onClick={() =>
                                    navigate("/activities", {
                                        state: { activityId: String(activity.activityId) },
                                    })
                                }
                            >
                                View
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}