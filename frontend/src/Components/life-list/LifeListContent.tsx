//List of all observations for a given user
import React, {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";

export interface SightingSummaryEntry{
    speciesId: number;
    commonName: string;
    observationCount: number;
}

const LifeListContent: React.FC = () => {
    const navigate = useNavigate();
    const [speciesList, setSpeciesList] = useState<SightingSummaryEntry[]>([]);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState("");

    useEffect(() => {
        const fetchLifeListContent = async () => {
            try {
                const token = localStorage.getItem("token");
                const response = await fetch(`http://localhost:8089/api/life-list/getSummary`, {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    }
                });

                if (!response.ok) {
                    setLoadError("Could not load your life list.");
                    return;
                }

                const data: SightingSummaryEntry[] = await response.json();
                setSpeciesList(data);
            } catch (err) {
                setLoadError("Could not connect to the server.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchLifeListContent();
    }, []);

    if (loading) return <p className={"no-sightings"}>Loading your life list...</p>;
    if (loadError) return <p className={"goal-error"}>{loadError}</p>;

    return (
        <div className="list_content">
            <h2 className="list_title">YOUR LIFE LIST</h2>

            {speciesList.length === 0 ? (
                <p className={"no-sightings"} style={{color: "white"}}>You haven't logged any sightings yet. Log some sightings to view here!</p>
            ) : (
                speciesList.map((species, index) => (
                    <div key={species.speciesId} className="bottom-container">
                        <div>
                            <p className="entry_name">{index + 1}. {species.commonName}</p>
                            <p className="entry_count">{species.observationCount} observation{species.observationCount !== 1 ? "s" : ""}</p>
                        </div>
                        <button className="view_button" onClick={() => navigate(`/view-sighting/${species.speciesId}`)}>
                            VIEW
                        </button>
                    </div>
                ))
            )}
        </div>
    );
};

export default LifeListContent;