import { useEffect, useState } from "react";
import type { ChangeEvent } from "react";
import "./SearchExistingBadges.css";

type BadgeResponse = {
    badgeId: number;
    badgeName: string;
    badgeDescription: string;
    badgeImgURL: string;
    animalGroupName: string | null;
};

type Props = {
    refreshKey?: number;
};

export default function SearchExistingBadges({ refreshKey = 0 }: Props) {
    const [badgeList, setBadgeList] = useState<BadgeResponse[]>([]);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState("");
    const [inputValue, setInputValue] = useState("");

    useEffect(() => {
        const fetchBadgeList = async () => {
            try {
                const token = localStorage.getItem("token");
                const response = await fetch("http://localhost:8089/api/badges", {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                if (!response.ok) {
                    setLoadError(`Could not load badge list. ${response.status}`);
                    return;
                }

                const data: BadgeResponse[] = await response.json();
                setBadgeList(data);
                setLoadError("");
            } catch (err) {
                setLoadError("Could not connect to the server.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchBadgeList();
    }, [refreshKey]);

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        setInputValue(event.target.value);
    };

    const query = inputValue.trim().toLowerCase();
    const hasQuery = query !== "";
    const filteredSuggestions = hasQuery
        ? badgeList.filter(
            (badge) =>
                badge.badgeName.toLowerCase().includes(query) ||
                (badge.animalGroupName ?? "").toLowerCase().includes(query)
        )
        : [];
    const isDuplicateName = badgeList.some(
        (badge) => badge.badgeName.toLowerCase() === query
    );

    return (
        <div className="search-existing-badges-container">
            <h2 className="search-existing-badges-title">Check Existing Badges</h2>
            <p className="search-existing-badges-subtitle">
                Search by badge name or animal group before creating a new badge to avoid duplicates.
            </p>

            <input
                className="search-existing-badges-input"
                type="text"
                value={inputValue}
                onChange={handleChange}
                placeholder="Search badge or animal group..."
                disabled={loading || !!loadError}
            />

            {loading && <p className="search-existing-badges-status">Loading badges...</p>}
            {loadError && <p className="search-existing-badges-status search-existing-badges-error">{loadError}</p>}

            {!loading && !loadError && hasQuery && (
                <>
                    {isDuplicateName && (
                        <p className="search-existing-badges-warning">
                            A badge named "{inputValue.trim()}" already exists.
                        </p>
                    )}
                    <ul className="search-existing-badges-list">
                        {filteredSuggestions.length > 0 ? (
                            filteredSuggestions.map((badge) => (
                                <li key={badge.badgeId} className="search-existing-badges-item">
                                    <img
                                        src={`http://localhost:8089/api/badges/${badge.badgeId}/image`}
                                        alt={badge.badgeName}
                                        className="search-existing-badges-thumb"
                                    />
                                    <div className="search-existing-badges-text">
                                        <p className="search-existing-badges-name">{badge.badgeName}</p>
                                        <p className="search-existing-badges-desc">{badge.badgeDescription}</p>
                                        {badge.animalGroupName && (
                                            <p className="search-existing-badges-desc">
                                                Group: {badge.animalGroupName}
                                            </p>
                                        )}
                                    </div>
                                </li>
                            ))
                        ) : (
                            <li className="search-existing-badges-empty">
                                No matching badges found — this name is available.
                            </li>
                        )}
                    </ul>
                </>
            )}
        </div>
    );
}