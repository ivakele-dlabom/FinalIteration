import { useState, useEffect } from "react";
import type {FormEvent} from "react";
import "./AddBadge.css"
import PhotoUpload from "./PhotoUpload.tsx";
import Navbar from "../navBar/NavBar.tsx";
import SearchExistingBadges from "./SearchExistingBadges.tsx";

export default function AddBadge(){

        const[badgeName, setBadgeName]=useState("");
        const[badgeDescr, setBadgeDescr] = useState("");
        const[badgeImg, setBadgeImg] = useState<File|null>(null);
        const[error, setError] = useState("");
        const [showSuccessModal, setShowSuccessModal] = useState(false);

   async function handleSave(e: FormEvent){
       e.preventDefault();

       if (!badgeName.trim() || !badgeDescr.trim() || !badgeImg) {
               setError("Please fill in all fields before saving.");
               return;
           }
       setError("");

       const formData = new FormData();
       formData.append("name", badgeName);
       formData.append("description", badgeDescr);
       if (badgeImg) {
           formData.append("photo", badgeImg);
       }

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
                         message = errData.error ?? message;
                     } catch {

                     }
                     setError(message);
                     return;
                 }

                  const savedBadge = await response.json();
                  console.log("Badge saved:", savedBadge);
                  setShowSuccessModal(true);
              } catch (err) {
                  setError("Could not connect to the server.");
                  console.error(err);
              }
   }

    useEffect(() => {
        if (showSuccessModal) {
            const timer = setTimeout(() => {
                handleCancel();
                setShowSuccessModal(false);
            }, 2000);

            return () => clearTimeout(timer);
        }
    }, [showSuccessModal]);

    function handleCancel(){
        setBadgeName("");
        setBadgeDescr("");
        setBadgeImg(null)
        console.log("Cancelled");
    }

        return(
            <>
            <Navbar/>
            <div className="add-badge-layout">
                <div className="add-badge-search-column">
                    <SearchExistingBadges/>
                </div>

                <div className="add-badge-body">
                    <form className="add-badge-page" onSubmit={handleSave}>

                    <div className="add-badge-heading">
                        <h1> ADD BADGE</h1>
                    </div>

                    <div className="add-badge-details">
                        <label className="badge-name-label">Badge Name:</label>
                        <input id ="name" className="add-badge-input" type = "text" value={badgeName} onChange={(e)=> setBadgeName(e.target.value)}/>

                        <label className="badge-description">Description:</label>
                        <input id ="description" className="add-badge-input" type = "text" value={badgeDescr} onChange={(e)=> setBadgeDescr(e.target.value)}/>

                       <label className="badge-photo">Photo:</label>
                       <PhotoUpload value={badgeImg} onChange={setBadgeImg} inputId="badge-photo-input"/>
                       {error && <p className="add-badge-error">{error}</p>}
                             <div className="add-badge-buttons">
                            <button className="add-badge-btn-save" type = "submit">SAVE</button>
                            <button className="add-badge-btn-cancel" onClick={handleCancel} type = "button">CANCEL</button>

                        </div>
                    </div>

    </form>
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

        )

}