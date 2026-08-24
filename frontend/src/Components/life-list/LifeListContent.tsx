//List of all observations for a given user
import React, {useEffect,useState} from "react";
import {Link, useParams} from "react-router-dom";

export interface SightingSummaryEntry{
    speciesId: number;
    commonName: string;
    observationCount: number;
}

const LifeListPage: React.FC = () => {
    const { userId } = useParams<{ userId: string }>(); // Get userId from URL
    const [speciesList, setSpeciesList] = useState<SightingSummaryEntry[]>([]);
    const [loading, setLoading] = useState(true);
    const[loadError, setLoadError] = useState("");

    useEffect(() => {



        const fetchLifeListContent = async()=>{
          console.log("Fetching life list")
            try{  const token = localStorage.getItem("token");
                const response = await fetch(`http://localhost:8089/api/life-list/getSummary`,{
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    }
                });

                console.log("Fetch attempt completed")

                if (!response.ok) {
                    setLoadError("Could not load this activity.");
                    return;
                }

                const data: SightingSummaryEntry[] = await response.json();
                setSpeciesList(data)
            }
            catch (err){
                setLoadError("Could not connect to the server.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        }
         fetchLifeListContent()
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


