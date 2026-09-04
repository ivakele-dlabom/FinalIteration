import { useEffect, useState } from "react";
import type { ChangeEvent } from "react";
import "./SearchExistingBadges.css";

type BadgeResponse = {
    badgeId: number;
    badgeName: string;
    badgeDescription: string;
    badgeImgURL: string;
};

export default function SearchExistingBadges() {
    const [badgeList, setBadgeList] = useState<BadgeResponse[]>([]);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState("");
    const [filteredSuggestions, setFilteredSuggestions] = useState<BadgeResponse[]>([]);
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
            } catch (err) {
                setLoadError("Could not connect to the server" + err + "\n");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchBadgeList();
    }, []);


    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value;
        setInputValue(value);

        if (value.trim() === "") {
            setFilteredSuggestions([]);
            return;
        }

        const matches = badgeList.filter((badge) =>
            badge.badgeName.toLowerCase().includes(value.toLowerCase())
        );
        setFilteredSuggestions(matches);
    };

    const hasQuery = inputValue.trim() !== "";
    const isDuplicateName = badgeList.some(
        (badge) => badge.badgeName.toLowerCase() === inputValue.trim().toLowerCase()
    );

    return (
        <div className="search-existing-badges-container">
            <h2 className="search-existing-badges-title">Check Existing Badges</h2>
            <p className="search-existing-badges-subtitle">
                Search before creating a new badge to avoid duplicates.
            </p>

            <input
                className="search-existing-badges-input"
                type="text"
                value={inputValue}
                onChange={handleChange}
                placeholder="Search badge name..."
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
                                        src={`http://localhost:8089${badge.badgeImgURL}`}
                                        alt={badge.badgeName}
                                        className="search-existing-badges-thumb"
                                    />
                                    <div className="search-existing-badges-text">
                                        <p className="search-existing-badges-name">{badge.badgeName}</p>
                                        <p className="search-existing-badges-desc">{badge.badgeDescription}</p>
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