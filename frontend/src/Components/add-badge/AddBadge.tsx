import { useState} from "react";
import type {FormEvent} from "react";
import "./AddBadge.css"
import Navbar from "../navBar/NavBar.tsx";

type Badge={name:string;
description:string;
photo: File|null;}
export default function AddBadge(){

        const[badgeName, setBadgeName]=useState("");
        const[badgeDescr, setBadgeDescr] = useState("");
        const[badgeImg, setBadgeImg] = useState<File|null>(null);

    function handleSave(e: FormEvent){
        e.preventDefault();
        //TODO: backend request
        const badge: Badge= {name:badgeName,description:badgeDescr,photo:badgeImg};
        console.log("Saving Badge", badge);
    }
    function handleCancel(){
        setBadgeName("");
        setBadgeDescr("");
        setBadgeImg(null)
        console.log("Cancelled");
    }

        return(
            <>
            <Navbar/>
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
                    {/*not sure how to fix this error*/}
                    <input id ="photo" className="add-badge-input" type = "file" accept = "image/*" onChange={(e)=> setBadgeImg(e.target.files?.[0]??null)}/>

                    <div className="add-badge-buttons">
                        <button className="add-badge-btn-save" type = "submit">SAVE</button>
                        <button className="add-badge-btn-cancel" onClick={handleCancel} type = "button">CANCEL</button>

                    </div>
                </div>

</form>
            </div>
                </>

        )

}
