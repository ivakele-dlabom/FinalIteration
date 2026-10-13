import { useEffect, useState } from "react";
import "./Quizzes.css";
import { useUser } from "../../context/UserContext";

const API_BASE = "http://localhost:8089";

type BadgeProgressItem = {
    badgeId: number;
    badgeName: string;
    animalGroupName: string;
    current: number;
    required: number;
};

export const BadgeProgress = () => {
    const { user } = useUser();
    const [items, setItems] = useState<BadgeProgressItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const email = user?.email;
        if (!email) return;

        async function fetchProgress(userEmail: string) {
            try {
                const token = localStorage.getItem("token");
                const response = await fetch(
                    `${API_BASE}/api/badges-earned/${encodeURIComponent(userEmail)}/progress`,
                    { headers: { Authorization: `Bearer ${token}` } }
                );

                if (!response.ok) {
                    throw new Error(`Request failed with status ${response.status}`);
                }

                const data: BadgeProgressItem[] = await response.json();
                setItems(data);
                setError("");
            } catch (err) {
                console.error("Could not load badge progress:", err);
                setError("Could not load badge progress.");
            } finally {
                setLoading(false);
            }
        }

        fetchProgress(email);
    }, [user?.email]);

    return (
        <section className="progress-section">
            <h2 className="progress-heading">Badge Progress</h2>
            <hr className="divider"/>

            {loading && <p className="badge-progress-text">Loading badge progress...</p>}
            {!loading && error && <p className="badge-progress-text">{error}</p>}
            {!loading && !error && items.length === 0 && (
                <p className="badge-progress-text">No badges in progress.</p>
            )}

            {!loading && !error && items.map((item) => (
                <div className="badge-item" key={item.badgeId}>
                    <div className="badge-row">
                        <span className="badge-icon" role="img" aria-label={item.badgeName}>
                            <img
                                src={`${API_BASE}/api/badges/${item.badgeId}/image`}
                                alt={item.badgeName}
                            />
                        </span>
                        <span className="badge-name">{item.badgeName}</span>
                    </div>
                    <div className="badge-progress-bar">
                        <div
                            className="badge-progress-fill"
                            style={{ width: `${Math.min(100, (item.current / item.required) * 100)}%` }}
                        />
                    </div>
                    <p className="badge-progress-text">
                        {item.current}/{item.required} {item.animalGroupName} spotted
                    </p>
                </div>
            ))}
        </section>
    );
};