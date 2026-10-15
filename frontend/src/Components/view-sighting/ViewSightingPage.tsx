import Navbar from "../navBar/NavBar.tsx";
import DeleteSightingModal from "../delete-sighting/DeleteSightingModal.tsx";
import AuthImage from "@/Components/common/AuthImage.tsx";
import "./ViewSightingPage.css";
import {useEffect, useState} from "react";
import {useNavigate, useParams} from "react-router-dom";
import {Trash2} from "lucide-react";
import type {SightingsSummary} from "@/Components/view-sighting/SightingType.ts";

export default function ViewSightingPage() {
    const {speciesId} = useParams<{ speciesId: string }>();
    const navigate = useNavigate();

    const [sightings, setSightings] = useState<SightingsSummary[]>([]);
    const [speciesName, setSpeciesName] = useState("");
    const [speciesPhotoURL, setSpeciesPhotoURL] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Delete modal state
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedSighting, setSelectedSighting] = useState<SightingsSummary | null>(null);

    // Tracks which sightings currently have their picture shown (by sightingId).
    const [openPictures, setOpenPictures] = useState<Record<number, boolean>>({});

    const togglePicture = (sightingId: number) => {
        setOpenPictures(prev => ({...prev, [sightingId]: !prev[sightingId]}));
    };

    useEffect(() => {
        async function fetchSightings() {
            try {
                const token = localStorage.getItem("token");
                const response = await fetch(`http://localhost:8089/api/life-list/species/${speciesId}`, {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    }
                });

                if (!response.ok) {
                    setError("Could not load sightings.");
                    return;
                }

                const data = await response.json();
                // Map backend SightingDetailRequest fields to our frontend type
                const mapped: SightingsSummary[] = data.map((item: any) => ({
                    sightingId: item.sightingId,
                    location: item.location,
                    sightingDate: item.sightingDate,
                    pictureURL: item.imageURL || null,
                }));
                setSightings(mapped);
            } catch (err) {
                setError("Could not connect to the server.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        }

        async function fetchSpeciesInfo() {
            try {
                const token = localStorage.getItem("token");
                const response = await fetch(`http://localhost:8089/api/species/${speciesId}`, {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    }
                });

                if (response.ok) {
                    const data = await response.json();
                    setSpeciesName(data.commonName || "");
                    // Use first photo if available
                    if (data.photoURLs && data.photoURLs.length > 0) {
                        setSpeciesPhotoURL(data.photoURLs[0]);
                    }
                }
            } catch (err) {
                console.error(err);
            }
        }

        fetchSightings();
        fetchSpeciesInfo();
    }, [speciesId]);

    const handleEditOpen = (sightingId: number) => {
        navigate(`/update-sighting/${sightingId}`);
    };

    const handleShowModal = (sighting: SightingsSummary) => {
        setSelectedSighting(sighting);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedSighting(null);
    };

    const handleDeleteSighting = async () => {
        if (!selectedSighting) return;
        try {
            const token = localStorage.getItem("token");
            const response = await fetch(`http://localhost:8089/api/sighting/${selectedSighting.sightingId}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`,
                }
            });

            if (response.ok) {
                setSightings(prev => prev.filter(s => s.sightingId !== selectedSighting.sightingId));
            }
        } catch (err) {
            console.error(err);
        } finally {
            handleCloseModal();
        }
    };

    if (loading) return <p className={"loading-page"}>Loading sightings...</p>;
    if (error) return <p className={"error-page"}>{error}</p>;

    return (
        <div className="sightings-page">
            {isModalOpen && selectedSighting && (
                <DeleteSightingModal
                    sightingEntry={{
                        species: speciesName,
                        location: selectedSighting.location,
                        date: selectedSighting.sightingDate,
                        entryNum: sightings.indexOf(selectedSighting) + 1
                    }}
                    onClose={handleCloseModal}
                    onConfirm={handleDeleteSighting}
                />
            )}
            <Navbar/>
            <div className="sightings-container">
                {/* Species block on the left */}
                <div className="view-species-block">
                    <h2 className="view-species-title">{speciesName.toUpperCase()}</h2>
                    {speciesPhotoURL && (
                        <AuthImage className="view-sp-img" path={speciesPhotoURL} alt={speciesName}/>
                    )}
                    <div className="view-info">
                        <h2 className="info-page-title">VIEW INFO PAGE FOR {speciesName.toUpperCase()}</h2>
                        <button className="species-page-view-button" onClick={() => navigate(`/species-info/${speciesId}`)}>
                            SPECIES INFO PAGE
                        </button>
                    </div>
                </div>

                {/* Sightings list on the right */}
                <div className="sightings-list">
                    <h2 className="sightings-title">RECORDED SIGHTINGS</h2>
                    {sightings.length === 0 ? (
                        <p style={{color: "white"}}>No sightings recorded for this species yet.</p>
                    ) : (
                        sightings.map((sighting, index) => (
                            <div key={sighting.sightingId}>
                                <p className="sighting-location">{index + 1}. {sighting.location}</p>
                                <div className="sighting-bottom">
                                    <p className="sighting-date">{sighting.sightingDate}</p>
                                    <div className="buttons">
                                        {sighting.pictureURL && (
                                            <button
                                                className="sighting-picture-button"
                                                onClick={() => togglePicture(sighting.sightingId)}>
                                                {openPictures[sighting.sightingId] ? "CLOSE PICTURE" : "VIEW PICTURE"}
                                            </button>
                                        )}
                                        <button
                                            className="sighting-edit-button"
                                            onClick={() => handleEditOpen(sighting.sightingId)}>
                                            EDIT
                                        </button>
                                        <button
                                            className="sighting-delete-button"
                                            onClick={() => handleShowModal(sighting)}>
                                            <Trash2 className="sighting-delete-symbol"/>
                                        </button>
                                    </div>
                                </div>
                                {sighting.pictureURL && openPictures[sighting.sightingId] && (
                                    <img
                                        className="sighting-picture"
                                        src={`data:image/png;base64,${sighting.pictureURL}`}
                                        alt={`Sighting at ${sighting.location}`}
                                    />
                                )}
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
