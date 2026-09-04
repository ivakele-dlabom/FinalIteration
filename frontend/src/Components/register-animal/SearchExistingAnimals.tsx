import { useEffect, useState } from "react";
import type { ChangeEvent } from "react";
import "./SearchExistingAnimals.css";

type SpeciesSearchResponse = {
    speciesId: number;
    name: string;
    scientificName: string;
};

export default function SearchExistingAnimals() {
    // Data pulled from the database
    const [speciesList, setSpeciesList] = useState<SpeciesSearchResponse[]>([]);

    // Loading/error handling
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState("");

    // Search suggestion list
    const [filteredSuggestions, setFilteredSuggestions] = useState<SpeciesSearchResponse[]>([]);
    const [inputValue, setInputValue] = useState("");

    // Fetch existing species once on mount
    useEffect(() => {
        const fetchSpeciesList = async () => {
            try {
                const token = localStorage.getItem("token");
                const response = await fetch("http://localhost:8089/api/species/search-list", {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                if (!response.ok) {
                    setLoadError(`Could not load the animal list. ${response.status}`);
                    return;
                }

                const data: SpeciesSearchResponse[] = await response.json();
                setSpeciesList(data);
            } catch (err) {
                setLoadError("Could not connect to the server" + err + "\n");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchSpeciesList();
    }, []);

    // Search logic - filter the already-fetched list as the admin types
    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value;
        setInputValue(value);

        if (value.trim() === "") {
            setFilteredSuggestions([]);
            return;
        }

        const matches = speciesList.filter(
            (species) =>
                species.name.toLowerCase().includes(value.toLowerCase()) ||
                species.scientificName.toLowerCase().includes(value.toLowerCase())
        );
        setFilteredSuggestions(matches);
    };

    const hasQuery = inputValue.trim() !== "";

    // This mirrors the backend's actual uniqueness check
    // (SpeciesService.existsByScientificNameIgnoreCase), so it warns on the
    // field that will actually cause a save to fail, not just the common name.
    const isDuplicateScientificName = speciesList.some(
        (species) => species.scientificName.toLowerCase() === inputValue.trim().toLowerCase()
    );

    return (
        <div className="search-existing-animals-container">
            <h2 className="search-existing-animals-title">Check Existing Animals</h2>
            <p className="search-existing-animals-subtitle">
                Search by common or scientific name before registering a new animal.
            </p>

            <input
                className="search-existing-animals-input"
                type="text"
                value={inputValue}
                onChange={handleChange}
                placeholder="Search animal name..."
                disabled={loading || !!loadError}
            />

            {loading && <p className="search-existing-animals-status">Loading animals...</p>}
            {loadError && <p className="search-existing-animals-status search-existing-animals-error">{loadError}</p>}

            {!loading && !loadError && hasQuery && (
                <>
                    {isDuplicateScientificName && (
                        <p className="search-existing-animals-warning">
                            An animal with this scientific name already exists.
                        </p>
                    )}
                    <ul className="search-existing-animals-list">
                        {filteredSuggestions.length > 0 ? (
                            filteredSuggestions.map((species) => (
                                <li key={species.speciesId} className="search-existing-animals-item">
                                    <p className="search-existing-animals-name">{species.name}</p>
                                    <p className="search-existing-animals-scientific">{species.scientificName}</p>
                                </li>
                            ))
                        ) : (
                            <li className="search-existing-animals-empty">
                                No matching animals found.
                            </li>
                        )}
                    </ul>
                </>
            )}
        </div>
    );
}