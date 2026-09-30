//create css file then import it
import "./MiddleLandingTop.css"
import ConfettiText from "@/Components/ConfettiText.tsx";
import {useEffect, useState} from "react";

type Sighting = {
    sightingID: number;
    speciesId: number;
    species: string;
    listID: number;
    location: string;
    sightingDate: string;
    pictureURL: string;
};

type Username={
    username?:string;
}

function formatDate(dateStr: string) {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-ZA", { day: "numeric", month: "long" });
}

export default function MiddleLandingTop({username="username"}:Username){
    const[sightings,setSightings] = useState<Sighting[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    useEffect(() => {
        async function fetchRecentSightings(){
            const token = localStorage.getItem("token");

            try{
                const response = await fetch("http://localhost:8089/api/sighting/recent", {
                    headers: { Authorization: `Bearer ${token}` },
                });

                if(!response.ok){
                    throw new Error(`Request failed with status ${response.status}`);
                }

                const data: Sighting[] = await response.json();

                // Sort by date logged, most recent first, and keep the top 3.
                const sorted = [...data].sort((a, b) => {
                    const dateTimeA = `${a.sightingDate}`;
                    const dateTimeB = `${b.sightingDate}`;
                    return dateTimeB.localeCompare(dateTimeA);
                });

                setSightings(sorted.slice(0,3))
            }
            catch(err){
                console.error("Could not load recent sightings: " + err);
                setError("Could not load your recent sightings");
            }
            finally {
                setLoading(false);
            }
        }

        fetchRecentSightings();
    }, []);

    return(
        <div className="middle-landing-top">
            <h1 className="  text-3xl">
                Welcome back, <span className={"font-bold"}><ConfettiText className="text-organic-green">{username}!</ConfettiText></span>
            </h1>
            <section className="recent-sightings-container">
                <h2 className="title">
                    Recent Sightings
                </h2>

                {loading && <p className="sightings-status">Loading recent sightings...</p>}
                {!loading && error && <p className="sightings-status">{error}</p>}
                {!loading && !error && sightings.length === 0 && (
                    <p className="sightings-status">No sightings made yet.</p>
                )}

                {!loading && !error && sightings.length > 0 && (

                    <ul className="sighting-list">
                        {sightings.map((sighting)=>(
                            <li key={sighting.sightingID} className="sihting-row">
                                <p className="sighting-row__animal">{sighting.species}</p>
                                <p className="sighting-row__details">
                                    {formatDate(sighting.sightingDate)} · {sighting.location}
                                </p>
                            </li>
                        ))}
                    </ul>
                )}
            </section>


        </div>
    );
}