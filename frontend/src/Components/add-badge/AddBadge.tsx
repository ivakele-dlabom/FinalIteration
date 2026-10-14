import { useState, useEffect } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import "./AddBadge.css"
import PhotoUpload from "./PhotoUpload.tsx";
import SearchExistingBadges from "./SearchExistingBadges.tsx";

type AnimalGroupOption = {
    animalID: number;
    anName: string;
    anDescription: string;
};

type CriteriaType = "" | "SIGHTING_COUNT" | "QUIZ_CHALLENGE_WIN";

export default function AddBadge() {
const navigate = useNavigate();
    const [badgeName, setBadgeName] = useState("");
    const [badgeDescr, setBadgeDescr] = useState("");
    const [earnedMessage, setEarnedMessage] = useState("");
    const [criteriaType, setCriteriaType] = useState<CriteriaType>("");
    const [animalGroupId, setAnimalGroupId] = useState("");
    const [requiredCount, setRequiredCount] = useState("");
    const [badgeImg, setBadgeImg] = useState<File | null>(null);
    const [animalGroups, setAnimalGroups] = useState<AnimalGroupOption[]>([]);
    const [groupsLoading, setGroupsLoading] = useState(true);
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [refreshKey, setRefreshKey] = useState(0);

    useEffect(() => {
        async function fetchAnimalGroups() {
            try {
                const token = localStorage.getItem("token");
                const response = await fetch("http://localhost:8089/api/animal-group", {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                if (!response.ok) {
                    throw new Error("Failed to fetch animal groups");
                }

                const data: AnimalGroupOption[] = await response.json();
                setAnimalGroups(data);
            } catch (err) {
                console.error(err);
                setError("Could not load animal groups.");
            } finally {
                setGroupsLoading(false);
            }
        }

        fetchAnimalGroups();
    }, []);

    useEffect(() => {
        if (!showSuccessModal) return;
        const timer = setTimeout(() => setShowSuccessModal(false), 2000);
        return () => clearTimeout(timer);
    }, [showSuccessModal]);

    function resetForm() {
        setBadgeName("");
        setBadgeDescr("");
        setEarnedMessage("");
        setCriteriaType("");
        setAnimalGroupId("");
        setRequiredCount("");
        setBadgeImg(null);
        setError("");
    }

    async function handleSave(e: FormEvent) {
        e.preventDefault();

        if (!badgeName.trim() || !badgeDescr.trim() || !earnedMessage.trim() || !criteriaType || !badgeImg) {
            setError("Please fill in all fields before saving.");
            return;
        }
    if (badgeImg.size > 9 * 1024 * 1024) {
        setError("Photo must be smaller than 9MB.");
        return;
    }

        if (criteriaType === "SIGHTING_COUNT") {
            if (!animalGroupId) {
                setError("Please select an animal group.");
                return;
            }
            const count = Number(requiredCount);
            if (!Number.isInteger(count) || count <= 0) {
                setError("Required count must be a whole number greater than 0.");
                return;
            }
        }

        setError("");
        setSaving(true);

        const formData = new FormData();
        formData.append("name", badgeName.trim());
        formData.append("description", badgeDescr.trim());
        formData.append("earnedMessage", earnedMessage.trim());
        formData.append("criteriaType", criteriaType);
        if (criteriaType === "SIGHTING_COUNT") {
            formData.append("animalGroupId", animalGroupId);
            formData.append("requiredCount", requiredCount);
        }
        formData.append("photo", badgeImg);

        try {
            const token = localStorage.getItem("token");
            const response = await fetch("http://localhost:8089/api/badges", {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body: formData,
            });

            if (!response.ok) {
                let message = "Failed to save badge.";
                try {
                    const errData = await response.json();
                    message = errData.error ?? errData.message ?? message;
                } catch {
                }
                setError(message);
                return;
            }

            const savedBadge = await response.json();
            console.log("Badge saved:", savedBadge);
            resetForm();
            setShowSuccessModal(true);
            setRefreshKey((k) => k + 1);
        } catch (err) {
            setError("Could not connect to the server.");
            console.error(err);
        } finally {
            setSaving(false);
        }
    }

    return (
        <>

<div className="add-badge-page-wrapper">
            <div className="add-badge-layout">
             <button className="back-button" onClick={() => navigate("/admin")}>←</button>
                <div className="add-badge-search-column">
                    <SearchExistingBadges refreshKey={refreshKey} />
                </div>

                <div className="add-badge-body">
                    <form className="add-badge-page" onSubmit={handleSave}>

                        <div className="add-badge-heading">
                            <h1> ADD BADGE</h1>
                        </div>

                        <div className="add-badge-details">
                            <label htmlFor="name" className="badge-name-label">Badge Name:</label>
                            <input id="name" className="add-badge-input" type="text" maxLength={50}
                                   value={badgeName} onChange={(e) => setBadgeName(e.target.value)} />

                            <label htmlFor="description" className="badge-description">Description:</label>
                            <input id="description" className="add-badge-input" type="text" maxLength={100}
                                   value={badgeDescr} onChange={(e) => setBadgeDescr(e.target.value)} />

                            <label htmlFor="earned-message">Earned Message:</label>
                            <input id="earned-message" className="add-badge-input" type="text" maxLength={255}
                                   value={earnedMessage} onChange={(e) => setEarnedMessage(e.target.value)} />

                            <label htmlFor="criteria-type">How is it earned?</label>
                            <select id="criteria-type" className="add-badge-input" value={criteriaType}
                                    onChange={(e) => setCriteriaType(e.target.value as CriteriaType)}>
                                <option value="">Select criteria...</option>
                                <option value="SIGHTING_COUNT">Sighting count</option>
                                <option value="QUIZ_CHALLENGE_WIN">Quiz challenge win</option>
                            </select>

                            {criteriaType === "SIGHTING_COUNT" && (
                                <>
                                    <label htmlFor="animal-group">Animal Group:</label>
                                    <select id="animal-group" className="add-badge-input" value={animalGroupId}
                                            onChange={(e) => setAnimalGroupId(e.target.value)}>
                                        <option value="">{groupsLoading ? "Loading..." : "Select group..."}</option>
                                        {animalGroups.map((group) => (
                                            <option key={group.animalID} value={group.animalID}>{group.anName}</option>
                                        ))}
                                    </select>

                                    <label htmlFor="required-count">Sightings Required:</label>
                                    <input id="required-count" className="add-badge-input" type="number" min={1} step={1}
                                           value={requiredCount} onChange={(e) => setRequiredCount(e.target.value)} />
                                </>
                            )}

                            <label htmlFor="badge-photo-input" className="badge-photo">Photo:</label>
                            <PhotoUpload value={badgeImg} onChange={setBadgeImg} inputId="badge-photo-input" />
                            {error && <p className="add-badge-error">{error}</p>}
                            <div className="add-badge-buttons">
                                <button className="add-badge-btn-save" type="submit" disabled={saving}>
                                    {saving ? "SAVING..." : "SAVE"}
                                </button>
                                <button className="add-badge-btn-cancel" onClick={resetForm} type="button">CANCEL</button>
                            </div>
                        </div>

                    </form>
                    </div>
                </div>
            </div>
            {showSuccessModal && (
                <div className="toast-success">
                    <span>Badge successfully added!</span>
                    <button
                        className="toast-close"
                        onClick={() => setShowSuccessModal(false)}
                        aria-label="Close"
                    >
                        ×
                    </button>
                </div>
            )}
        </>
    );
}