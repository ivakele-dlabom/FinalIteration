import "./RightLandingSection.css";
import {useNavigate} from "react-router-dom";
import {useEffect, useRef, useState} from "react";
import {useAuthImage} from "@/lib/useAuthImage.ts";

type FunFactResponse = {
    speciesId: number;
    speciesName: string;
    factDescription: string;
    photoURL: string;
}

export default function RightLandingSection() {
    const navigate = useNavigate();
    const [funFact, setFunFact] = useState<FunFactResponse | null>(null);
    // Guard against React StrictMode double-invocation causing a double fetch.
    const hasFetched = useRef(false);

    const factImage = useAuthImage(funFact?.photoURL);

    useEffect(() => {
        if (hasFetched.current) return;
        hasFetched.current = true;

        async function fetchFunFact() {
            try {
                const token = localStorage.getItem("token");
                const response = await fetch("http://localhost:8089/api/animalfacts/random", {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    }
                });

                if (response.ok) {
                    const data: FunFactResponse = await response.json();
                    setFunFact(data);
                }
            } catch (err) {
                console.error("Could not load fun fact:", err);
            }
        }

        fetchFunFact();
    }, []);

    return (
        <div className="right-landing-section">
            <h2 className="sighting-title">Seen Something New?</h2>
            <button name="log" type="submit" onClick={() => navigate("/log-sighting")}>+ LOG SIGHTING</button>
            <h2 className="fact-title">Today's Fun Fact</h2>
            {funFact ? (
                <>
                    {factImage && (
                        <img
                            className="fact-img"
                            src={factImage}
                            alt={funFact.speciesName}
                        />
                    )}
                    <div className="fact-info-box">
                        <span className="fact-title">{funFact.speciesName.toUpperCase()}</span>
                        <p className="fact-info-text">{funFact.factDescription}</p>
                    </div>
                </>
            ) : (
                <div className="fact-info-box">
                    <p className="fact-info-text">Loading fun fact...</p>
                </div>
            )}
        </div>
    );
}
