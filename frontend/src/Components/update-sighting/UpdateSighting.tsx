import Navbar from "../navBar/NavBar.tsx";
import Dropdown from "@/Components/log-sighting/Dropdown.tsx";
import PhotoBlock from "@/Components/log-sighting/PhotoBlock.tsx";
import SpeciesList from "../log-sighting/SpeciesList.tsx";
import "./UpdateSightingsPage.css";
import {type FormEvent, useEffect, useState} from "react";
import {useNavigate, useParams} from "react-router-dom";
import {useAuthImage} from "@/lib/useAuthImage.ts";

export default function UpdateSighting() {
    const {sightingId} = useParams<{ sightingId: string }>();
    const navigate = useNavigate();

    const [speciesId, setSpecies] = useState(0);
    const [location, setLocation] = useState("");
    const [date, setDate] = useState("");
    const [imageURL, setImageURL] = useState<File | null>(null);
    // Path to the existing photo (if any) so it can be shown as a preview.
    const [existingPicturePath, setExistingPicturePath] = useState<string | null>(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    // Load an authenticated preview of the current photo, if there is one.
    const existingPreview = useAuthImage(existingPicturePath);

    // Fetch existing sighting data on mount
    useEffect(() => {
        async function fetchSighting() {
            try {
                const token = localStorage.getItem("token");
                const response = await fetch(`http://localhost:8089/api/sighting/${sightingId}`, {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    }
                });

                if (!response.ok) {
                    setError("Could not load sighting data.");
                    return;
                }

                const data = await response.json();
                setSpecies(data.speciesId || 0);
                setLocation(data.location || "");
                // Backend returns the date as yyyy-MM-dd, which the date input accepts directly.
                if (data.sightingDate) {
                    setDate(data.sightingDate);
                }
                // The backend always returns a picture URL; useAuthImage returns null
                // gracefully if there is no actual photo behind it.
                if (data.pictureURL) {
                    setExistingPicturePath(data.pictureURL);
                }
            } catch (err) {
                setError("Could not connect to the server.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        }

        fetchSighting();
    }, [sightingId]);

    async function handleUpdate(e: FormEvent) {
        e.preventDefault();
        if (!speciesId || !location.trim() || !date.trim()) {
            setError("Please enter all required fields before updating.");
            return;
        }
        setError("");

        try {
            const token = localStorage.getItem("token");

            const formData = new FormData();
            formData.append("speciesId", speciesId.toString());
            formData.append("location", location);
            formData.append("sightingDate", date);
            // Photo is optional; only send it if the user chose a new one.
            if (imageURL) {
                formData.append("pictureURL", imageURL);
            }

            const response = await fetch(`http://localhost:8089/api/sighting/${sightingId}`, {
                method: "PUT",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body: formData,
            });

            if (!response.ok) {
                let message = "Failed to update sighting";
                try {
                    const errData = await response.json();
                    message = errData.error ?? message;
                } catch {
                    // response had no JSON body
                }
                setError(message);
                return;
            }

            console.log("Sighting updated");
            navigate(-1); // Go back to previous page
        } catch (err) {
            setError("Could not connect to the server.");
            console.error(err);
        }
    }

    function handleCancel() {
        navigate(-1);
    }

    if (loading) return <p>Loading sighting...</p>;

    const buttons =
        <span className={"update-buttons"}>
          <button className={"update-sighting-button"} type="submit" onClick={handleUpdate}>UPDATE SIGHTING</button>
          <button className={"update-cancel-button"} type="button" onClick={handleCancel}>CANCEL</button>
        </span>;

    return (
        <div className="update-sighting-page">
            <Navbar/>
            <form className="update-sighting-container" onSubmit={handleUpdate}>
                <h2 className={"update-sighting-title"}>UPDATE YOUR SIGHTING</h2>
                {error && <p className="log-sighting-error" style={{color: "red"}}>{error}</p>}
                <div className="log-components">
                    <SpeciesList value={speciesId} onChange={setSpecies}/>
                    <div className={"right-content"}>
                        <div className={"update-info-fields"}>
                            <h2 className={"location-title"}>EDIT LOCATION</h2>
                            <Dropdown value={location} onChange={setLocation} inputId={"dropdown-bar"}/>
                            <h2 className={"update-date-title"}>EDIT DATE</h2>
                            <input id="date" className="update-activity-input" type="date" value={date}
                                   onChange={(e) => setDate(e.target.value)}/>
                            <h2 className={"photo-title"}>HAVE A PHOTO? UPLOAD HERE</h2>
                            <PhotoBlock value={imageURL} onChange={setImageURL} initialPreview={existingPreview}/>
                        </div>
                        {buttons}
                    </div>
                </div>
            </form>
        </div>
    );
}
