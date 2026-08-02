import {useState} from"react";
import type { FormEvent } from "react";
import "./UpdateActivity.css"
import Navbar from "../navBar/NavBar.tsx";
import DeleteActivity from "../delete-activity/DeleteActivity.tsx";
type Activity = {
    name: string, date: string, time: string, location: string, description: string, visibility: "public" | "private"
}

export default function UpdateActivity(){
    const[name, setName] = useState("");
    const[date, setDate] = useState("");
    const[time, setTime] = useState("");
    const[location, setLocation] = useState("");
    const[description, setDescription] = useState("");
    const [visibility, setVisibility] = useState<"public" | "private">("private");
   const [deleteConfirm, setDeleteConfirm] = useState(false);

    function handleSave(e: FormEvent){
        e.preventDefault();
        const activity: Activity= {name:name, date:date, time:time,location:location,description:description,visibility:visibility};
        console.log("Updating activity details", activity);
    }
    function handleCancel(){
        setName("");
        setDate("");
        setTime("");
        setLocation("");
        setDescription("");
        setVisibility("private");
        console.log("Cancelled");
    }
    function handleDelete(){
        setDeleteConfirm(true);
    }
    function handleDeleteConfirmation(){
        console.log("Deleting activity:", name);
        setDeleteConfirm(false);
    }
    function handleDeleteCancel(){
        setDeleteConfirm(false);
    }
    const deletePopup=deleteConfirm&&( <DeleteActivity activityName={name} onConfirm={handleDeleteConfirmation} onCancel={handleDeleteCancel}
    />
    );
    return(
        <>
            <Navbar/>
        <form className = "update-activity" onSubmit={handleSave}>
            <h2 className = "update-activity-heading"> Update Activity</h2>
            <div className="update-activity-form">
                <div className = "update-activity-left">
                    <label className="update-activity-label" >Edit name</label>
                    <input id = "name" className = "update-activity-input" type ="text" value = {name} onChange={(e) => setName(e.target.value)}/>

                    <label className="update-activity-label" >Edit Date</label>
                    <input id = "date" className = "update-activity-input" type ="date" value = {date} onChange={(e) => setDate(e.target.value)}/>

                    <label className="update-activity-label" >Edit Time</label>
                    <input id = "time" className = "update-activity-input" type ="time" value = {time} onChange={(e) => setTime(e.target.value)}/>

                    <label className="update-activity-label" >Edit start location</label>
                    <input id = "location" className = "update-activity-input" type = "text" value = {location} onChange={(e) => setLocation(e.target.value)}/>

                </div>
                <div className = "update-activity-right">
                    <label className="update-activity-label" >Edit description</label>
                    <textarea id = "description" className = "update-activity-textArea" value = {description} onChange={(e) => setDescription(e.target.value)}/>

                    <label className="update-activity-label" >Who can join?</label>
                    <div className={"update-activity-visibility"}>
                        <label>
                            <input type ="radio" name = "visibility" value = "public" checked={visibility === "public"} onChange={() => setVisibility("public")}/>
                            Public
                        </label>
                        <label>
                            <input type ="radio" name = "visibility" value = "private" checked={visibility === "private"} onChange={() => setVisibility("private")}/>
                            Private
                        </label>
                    </div>
                </div>

            </div>
            <div className="update-activity-buttons">
                <button type="button" className="update-activity-btn-delete" onClick={handleDelete}>DELETE</button>
                <button className="update-activity-btn-save" type = "submit">SAVE</button>
                <button type = "button" className="update-activity-btn-cancel" onClick={handleCancel}>CANCEL</button>

            </div>

        </form>
            {deletePopup}
            </>
    )


}
