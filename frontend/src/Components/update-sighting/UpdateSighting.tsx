import Navbar from "../navBar/NavBar.tsx";
import Dropdown from "@/Components/log-sighting/Dropdown.tsx";
import PhotoBlock from "@/Components/log-sighting/PhotoBlock.tsx";
import SpeciesList from "../log-sighting/SpeciesList.tsx";
import "./UpdateSightingsPage.css"
import {type FormEvent, useState} from "react";
import {useNavigate} from "react-router-dom";

type UpdateSightingProps ={
    sightingId: number,
    initialSpecies: number,
    listId: number,
    initialLocation: string,
    initialDate: string,
    pictureURL: File |null,//Test later
    onUpdated: () => void;
    onDeleted: () => void;
}

export default function UpdateSighting(
    {   sightingId,
        initialSpecies,
        listId,
        initialLocation,
        initialDate,
        pictureURL,
        onUpdated,
    }: UpdateSightingProps) {
    const [speciesId,setSpecies] = useState(initialSpecies);
    const [location, setLocation] =useState(initialLocation);
    const [date, setDate] = useState(initialDate);
    const[imageURL, setImageURL] = useState<File|null>(pictureURL);
    const[error,setError] = useState("");
    const navigate = useNavigate();

    async function handleUpdate(e:FormEvent) {
        e.preventDefault();
        if(!speciesId || !location.trim() || !date.trim()){
            setError("Please enter all required fields before updating.")
            return;
        }
        setError("");

        try{
            const token = localStorage.getItem("token");
            const response = await fetch(`http://localhost:8080/api/sighting/${sightingId}`, {
                method:"PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    sightingID: sightingId,
                    speciesID: sightingId,
                    listID: listId,
                    location: location,
                    sightingDate: date,
                    pictureURL: imageURL,
                }),
            });

            if(!response.ok){
                const errData = await response.json();
                setError(errData.error ?? "Failed to update sighting");
                return;
            }

            console.log("Sighting updated")
            onUpdated();
        }catch (err){
            setError("Could not connect to the server.");
            console.error(err);
        }
    }

    function handleCancel(){
        console.log("Cancelled log sighting");
        navigate("/home")
    }

    const buttons =
        <span className={"buttons"}>
          <button className = {"update-button"} onClick={handleUpdate}>UPDATE SIGHTING</button>
          <button className = {"cancel-button"} onClick={handleCancel}>CANCEL</button>
        </span>;

    return(
        <div className = "update-sighting-page">
            <Navbar />
            <form className="update-sighting-container" onSubmit={handleUpdate}>
                    <h2 className={"update-sighting-title"}>UPDATE YOUR SIGHTING</h2>
                <div className = "log-components">
                    <SpeciesList value={speciesId} onChange={setSpecies} />
                    <div className={"right-content"}>
                        <div className ={"info-fields"}>
                            <h2 className={"location-title"}>EDIT LOCATION</h2>
                            <Dropdown value = {location} onChange={(e) => setLocation((e))} inputId={"dropdown-bar"}/>
                            <h2 className={"update-date-title"}>EDIT DATE</h2>
                            <input id="date" className="update-activity-input" type="date" value={date} onChange={(e) => setDate(e.target.value)}/>
                            <h2 className={"photo-title"}>HAVE A PHOTO? UPLOAD HERE</h2>
                            {/*<PhotoBlock/>*/}
                            <PhotoBlock value={imageURL} onChange={(e) => setImageURL(e)}/>
                        </div>
                        {buttons}</div>
                </div>
            </form>
        </div>
    )
}