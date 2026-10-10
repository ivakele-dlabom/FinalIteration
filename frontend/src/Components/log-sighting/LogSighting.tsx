import {type FormEvent, useState} from "react";
import Navbar from "../navBar/NavBar.tsx";
import PhotoBlock from "./PhotoBlock.tsx";
import Dropdown from "./Dropdown.tsx";
import SpeciesList from "./SpeciesList.tsx";
import "./LogSighting.css"
import {useLocation, useNavigate} from "react-router-dom";
import {useUser} from "../../context/UserContext";
import {useBadgeCheck} from "../badges/BadgeChecker.tsx";
import ObtainBadge from "../badges/ObtainBadge.tsx";

export interface LogSightingProps {
    speciesId: number;
    location: string;
    imageURL: string;
    sightingDate: Date;
}
export default function LogSighting(){
    const routerLocation = useLocation();
    // Pre-select a species if navigated here from the species info page.
    const preSelectedSpeciesId = (routerLocation.state as { speciesId?: number } | null)?.speciesId ?? 0;

    const[speciesId, setSpeciesName] = useState(preSelectedSpeciesId);
    const [location,setLocation] = useState("");
    const [sightingImg, setSightingImg] = useState<File|null>(null);
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const { user } = useUser();
    const { pendingBadge, checkForNewBadges, clearPendingBadge } = useBadgeCheck(user?.email);

    async function handleSave(e: FormEvent){
        e.preventDefault();

        if(speciesId == null || !location.trim()){
            setError("Please enter all required fields before submitting your sighting");
            return;
        }
        setError("");

        try{
            console.log("Information to save" + speciesId + ", " + location)
            const formData = new FormData();
            formData.append("speciesId",speciesId.toString());
            formData.append("location",location);
            if(sightingImg)
                formData.append("pictureURL",sightingImg)

            const date = new Date().toISOString().split('T')[0];
            formData.append("sightingDate",date);


            const token = localStorage.getItem("token");
            const response = await fetch ("http://localhost:8089/api/sighting",{
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body: formData,
            });

            if (!response.ok){
                const errData = await response.json();
                if(errData.error){
                    setError(errData.error);
                } else{
                    setError("Failed to log sighting. "+ response.statusText + ":" + response.statusText);
                }
                return;
            }

            const savedSighting = await response.json();
            console.log("Saved sighting:",savedSighting);

            const newBadge = await checkForNewBadges();

            if (!newBadge) {
            navigate("/home");
            handleCancel();
            }
        }
        catch (e){
            setError("Could not connect to the server. ")
            console.log(e)
        }
    }
    function handleCancel(){
        setSpeciesName(0);
        setLocation("");
        setSightingImg(null);
        navigate("/home")
        console.log("Cancelled log sighting");
    }

    function handleBadgeModalClose(){
        clearPendingBadge();
        navigate("/home");
    }

    const buttons =
        <span className={"buttons"}>
          <button className = {"log-sighting-button"} type = "submit" onClick ={handleSave}>LOG SIGHTING</button>
          <button className = {"log-cancel-button"} type = "submit" onClick={handleCancel}>CANCEL</button>
        </span>;

    return(
        <div className={"log-container"}>
            <Navbar />
            <div className={"log-sighting-body"} onSubmit = {handleSave}>
                <div className={"log-sighting-heading"}>
                    <h2 className={"log-title"}>LOG YOUR SIGHTING</h2>
                    <p className={"log-sighting-error"}>{error}</p>
                    <span className={"log-info-text"}>*indicates required field</span>
                </div>
                <div className = "log-components">
                    <SpeciesList value= {speciesId} onChange = {(e) => setSpeciesName((e))}/>
                    <div className={"log-right-content"}>
                        <div className ={"log-info-fields"}>
                            <h2 className={"location-title"}>*LOCATION</h2>
                            <Dropdown value = {location} onChange={setLocation} inputId={"dropdown-bar"}/>
                            <h2 className={"photo-title"}>HAVE A PHOTO? UPLOAD HERE</h2>
                            {/*<PhotoBlock/>*/}
                            <PhotoBlock value={sightingImg} onChange={setSightingImg}/>
                        </div>
                        {buttons}</div>
                </div>
            </div>
            {pendingBadge && (
                <ObtainBadge
                    badgeId={pendingBadge.badgeId}
                    badgeName={pendingBadge.badgeName}
                    earnedMessage={pendingBadge.earnedMessage}
                    dateEarned={pendingBadge.dateEarned}
                    onClose={handleBadgeModalClose}
                />
            )}
        </div>
    )
}