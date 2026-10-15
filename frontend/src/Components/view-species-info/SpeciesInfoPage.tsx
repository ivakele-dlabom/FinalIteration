import Navbar from "../navBar/NavBar.tsx";
import "./SpeciesInfoPage.css";
import {useEffect, useState} from "react";
import {useLocation, useNavigate, useParams} from "react-router-dom";
import AuthImage from "@/Components/common/AuthImage.tsx";

type SpeciesResponse = {
    animalId: number;
    animalName: string;
    commonName: string;
    scientificName: string;
    generalInfo: string;
    size: string;
    voice: string;
    diet: string;
    habitat: string;
    identifyingFeatures: string;
    breeding: string;
    similarSpecies: string;
    rangeDesc: string;
    iucnStatus: string;
    animalType: string;
    rangeMapURL: string;
    photoURLs: string[];
}

type SpeciesListItem = {
    speciesId: number;
    name: string;
    scientificName: string;
}

export default function SpeciesInfoPage() {
    const {speciesId} = useParams<{ speciesId: string }>();
    const navigate = useNavigate();
    const location = useLocation();

    // Ordered species ids coming from the animal info list (matches its display order).
    // Falls back to the fetched animal-group order when the page is opened directly
    // (e.g. via the search bar or a similar-species link).
    const orderedSpeciesIds = (location.state as { orderedSpeciesIds?: number[] } | null)?.orderedSpeciesIds;

    const [species, setSpecies] = useState<SpeciesResponse | null>(null);
    const [speciesList, setSpeciesList] = useState<SpeciesListItem[]>([]);
    const [nameToId, setNameToId] = useState<Record<string, number>>({});
    const [photoIndex, setPhotoIndex] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchSpecies() {
            try {
                const token = localStorage.getItem("token");
                const response = await fetch(`http://localhost:8089/api/species/${speciesId}`, {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    }
                });

                if (!response.ok) {
                    setError("Could not load species info.");
                    return;
                }

                const data: SpeciesResponse = await response.json();
                setSpecies(data);
                setPhotoIndex(0);

                // Fetch the species in the same animal group for prev/next navigation
                const groupResponse = await fetch(`http://localhost:8089/api/species/by-animal-group/${data.animalId}`, {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    }
                });

                if (groupResponse.ok) {
                    const groupData = await groupResponse.json();
                    const mapped: SpeciesListItem[] = groupData
                        .map((item: any) => ({
                            speciesId: item.speciesId,
                            name: item.name,
                            scientificName: item.scientificName,
                        }))
                        // Match the alphabetical ordering used by the animal info list.
                        .sort((a: SpeciesListItem, b: SpeciesListItem) => a.name.localeCompare(b.name));
                    setSpeciesList(mapped);
                }

                // Build a lookup from common name -> speciesId so similar species
                // (given as common names) can be linked to their species pages.
                const searchResponse = await fetch(`http://localhost:8089/api/species/search-list`, {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    }
                });

                if (searchResponse.ok) {
                    const searchData = await searchResponse.json();
                    const lookup: Record<string, number> = {};
                    searchData.forEach((item: any) => {
                        lookup[item.name.trim().toLowerCase()] = item.speciesId;
                    });
                    setNameToId(lookup);
                }
            } catch (err) {
                setError("Could not connect to the server.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        }

        setLoading(true);
        fetchSpecies();
    }, [speciesId]);

    const getIUCNColor = (text:string) =>{
        switch (text.toLowerCase()){
            case "least concern":
                return "#00bf63"
            case "near threatened":
                return "#7fa96c"
            case "vulnerable":
                return "#ffA500"
            case "endangered":
                return "#ff8c00"
            case "critically endangered":
                return"#ff0000"
        }
    }

    // Prefer the order passed from the animal info list; otherwise use the fetched order.
    const navOrder: number[] = (orderedSpeciesIds && orderedSpeciesIds.length > 0)
        ? orderedSpeciesIds
        : speciesList.map(s => s.speciesId);

    const currentIndex = navOrder.findIndex(id => id === Number(speciesId));
    const hasPrev = currentIndex > 0;
    const hasNext = currentIndex >= 0 && currentIndex < navOrder.length - 1;

    const handlePrevSpecies = () => {
        if (hasPrev) {
            navigate(`/species-info/${navOrder[currentIndex - 1]}`, {
                state: {orderedSpeciesIds: navOrder},
            });
        }
    };

    const handleNextSpecies = () => {
        if (hasNext) {
            navigate(`/species-info/${navOrder[currentIndex + 1]}`, {
                state: {orderedSpeciesIds: navOrder},
            });
        }
    };

    const handleNextPhoto = () => {
        if (species && species.photoURLs && photoIndex < species.photoURLs.length - 1) {
            setPhotoIndex(photoIndex + 1);
        }
    };

    const handlePrevPhoto = () => {
        if (photoIndex > 0) {
            setPhotoIndex(photoIndex - 1);
        }
    };

    // Split the semicolon-delimited similar species string into individual names.
    // Each non-"N.A." name is rendered as a link to its species page (matched by common name).
    const renderSimilarSpecies = () => {
        const raw = species?.similarSpecies?.trim();
        if (!raw) return <span className="similar-species-none">N.A.</span>;

        const names = raw
            .split(";")
            .map(name => name.trim())
            .filter(name => name.length > 0);

        const isNone = names.length === 0 || (names.length === 1 && names[0].toUpperCase() === "N.A.");
        if (isNone) {
            return <span className="similar-species-none">N.A.</span>;
        }

        return (
            <span className="similar-species-list">
                {names.map((name, index) => {
                    if (name.toUpperCase() === "N.A.") return null;

                    const targetId = nameToId[name.toLowerCase()];
                    const separator = index < names.length - 1 ? ", " : "";

                    if (targetId) {
                        return (
                            <span key={index}>
                                <span
                                    className="similar-species-item"
                                    onClick={() => navigate(`/species-info/${targetId}`)}>
                                    {name}
                                </span>{separator}
                            </span>
                        );
                    }

                    // No matching species found; show the name without a link.
                    return (
                        <span key={index}>
                            <span className="similar-species-none">{name}</span>{separator}
                        </span>
                    );
                })}
            </span>
        );
    };

    if (loading) return <p className={"loading-page"}>Loading species info...</p>;
    if (error || !species) return <p className={"error-page"}>{error || "Species not found"}</p>;

    const leftSpeciesPage = () => {
        return (
            <div className="left-species-info-body">
                <h2 className="species-page-title">{species.commonName.toUpperCase()}</h2>
                {species.photoURLs && species.photoURLs.length > 0 && (
                    <div>
                        <AuthImage
                            path={species.photoURLs[photoIndex]}
                            className="species-page-icon"
                            alt={species.commonName}
                            style={{width: "100%", maxHeight: "350px", objectFit: "cover", borderRadius: "6px", paddingTop: "5px"}}
                        />
                        {species.photoURLs.length > 1 && (
                            <p style={{color: "white", textAlign: "center", fontSize: "14px",fontWeight: "bold"}}>
                                <button onClick={handlePrevPhoto} disabled={photoIndex === 0}
                                        style={{marginRight: "10px", cursor: "pointer", fontWeight: "bold"}}>&lt;</button>
                                {photoIndex + 1} of {species.photoURLs.length}
                                <button onClick={handleNextPhoto}
                                        disabled={photoIndex === species.photoURLs.length - 1}
                                        style={{marginLeft: "10px", cursor: "pointer"}}>&gt;</button>
                            </p>
                        )}
                    </div>
                )}
                <span style={{
                    display: "inline-block",
                    background: getIUCNColor(species.iucnStatus),
                    color: "white",
                    fontWeight: "bold",
                    borderRadius: "4px",
                    padding: "3px 10px",
                    marginBottom: "8px",
                    marginTop: "5px"
                }}>{species.iucnStatus}</span>
                <h2 className="species-information-title">INFORMATION</h2>
                <div className="species-info-block">
                    <p className="species-info-title">Common name: <span
                        className="species-info-content">{species.commonName}</span></p>
                    <p className="species-info-title">Scientific name: <span
                        className="species-scientific-name-content">{species.scientificName}</span></p>
                    <p className="species-info-title">Size: <span
                        className="species-info-content">{species.size}</span></p>
                    <p className="species-info-title">Voice: <span
                        className="species-info-content">{species.voice}</span></p>
                    <p className="species-info-title">Food: <span
                        className="species-info-content">{species.diet}</span></p>
                    <p className="species-info-title">Breeding: <span
                        className="species-info-content">{species.breeding}</span></p>
                </div>
            </div>
        );
    };

    const middleSpeciesPage = () => {
        return (
            <div className="middle-species-info-body">
                <div className="species-log-sighting-container">
                    <h2 className="species-log-title">IS THIS YOUR {species.animalName?.slice(0,-1).toUpperCase()}?</h2>
                    <button className="species-page-log-button"
                            onClick={() => navigate("/log-sighting", {state: {speciesId: Number(speciesId)}})}>
                        LOG SIGHTING
                    </button>
                </div>
                <div className="identifying-features-block">
                    <p className="species-info-title">Identifying features: <span
                        className="species-info-content">{species.identifyingFeatures}</span></p>
                </div>
                <div className="habitat-block">
                    <p className="species-info-title">Habitat: <span
                        className="species-info-content">{species.habitat}</span></p>
                </div>
                <div className="general-habits-info">
                    <p className="species-info-title">General info: <span
                        className="species-info-content">{species.generalInfo}</span></p>
                </div>
                <div className="similar-species-block">
                    <p className="similar-species-title">Similar species: </p>
                    {renderSimilarSpecies()}
                </div>
            </div>
        );
    };

    const rightSpeciesPage = () => {
        return (
            <div className="right-species-info-body">
                <h2 className="distribution-title">DISTRIBUTION MAP</h2>
                {species.rangeMapURL && (
                    <AuthImage
                        path={species.rangeMapURL}
                        className="range-map"
                        alt="range-map"
                        style={{width: "100%", maxHeight: "450px", objectFit: "cover", borderRadius: "6px", paddingTop: "5px"}}
                    />
                )}
                <h2 className="range-title">RANGE</h2>
                <p className="range-info-content">{species.rangeDesc}</p>
            </div>
        );
    };

    return (
        <div className="species-info-page">
            <Navbar/>
            <div className="species-info-container">
                {leftSpeciesPage()}
                {middleSpeciesPage()}
                {rightSpeciesPage()}
            </div>
            <span className={"species-view-buttons"}>
                {hasPrev && (
                    <button
                        className="previous-species-button"
                        onClick={handlePrevSpecies}
                        style={{marginTop: "10px"}}>

                        <span className="species-nav-arrow">&#8592;</span> PREVIOUS SPECIES
                    </button>
                )}
                {hasNext && (
                    <button
                        className="next-species-button"
                        onClick={handleNextSpecies}
                        style={{marginTop: "10px"}}
                    >
                        NEXT SPECIES <span className="species-nav-arrow">&#8594;</span>
                    </button>
                )}
                </span>
        </div>
    );
}
