//List of all observations for a given user
import React, {useEffect,useState} from "react";
import {Link, useParams} from "react-router-dom";
import type {SightingSummaryEntry} from "@/Components/life-list/LifeListTypes.ts";

const LifeListPage: React.FC = () => {
    const { userId } = useParams<{ userId: string }>(); // Get userId from URL
    const [speciesList, setSpeciesList] = useState<SightingSummaryEntry[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`http://localhost:8080/api/life-list/${userId}`)
            .then(response => response.json())
            .then(data => {
                setSpeciesList(data);
                setLoading(false);
            });
    }, [userId]);

    if (loading) return <p>Loading your life list...</p>;

    return (
        <div>
            <h1>My Life List</h1>

            {speciesList.length === 0 ? (
                <p>You haven't logged any sightings yet. Log some sightings to view here!</p>
            ) : (
                <ul>
                    {speciesList.map(species => (
                        <li key={species.speciesId} style={{ marginBottom: '10px', display: 'flex', justifyContent: 'space-between', width: '300px' }}>
                            <span><strong>{species.commonName}</strong> ({species.observationCount} observations)</span>
                            <Link to={`/life-list/${userId}/species/${species.speciesId}`}>
                                <button>View</button>
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default LifeListPage;


