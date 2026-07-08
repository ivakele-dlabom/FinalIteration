import {useState} from"react";
import type { FormEvent } from "react";
import "./NewActivity.css"
type Activity = {
    name: string, date: string, time: string, location: string, description: string, visibility: "public" | "private", createGroup: boolean
}

export default function NewActivity(){
    const[name, setName] = useState("");
    const[date, setDate] = useState("");
    const[time, setTime] = useState("");
    const[location, setLocation] = useState("");
    const[description, setDescription] = useState("");
    const [visibility, setVisibility] = useState<"public" | "private">("private");
    const[createChatGroup, setCreateChatGroup] = useState(false);

    //not sure if this save is correct
    function handleSave(e: FormEvent){
        e.preventDefault();
        // TODO: we have to do a backend request to save
        const activity: Activity= {name:name, date:date, time:time,location:location,description:description,visibility:visibility, createGroup:createChatGroup};
        console.log("Saving Activity", activity);
    }
    function handleCancel(){
        setName("");
        setDate("");
        setTime("");
        setLocation("");
        setDescription("");
        setVisibility("private");
        setCreateChatGroup(false);
        console.log("Cancelled");
    }
    return(
        <form className = "new-activity" onSubmit={handleSave}>
            <h2 className = "new-activity-heading"> New Activity</h2>
            <div className="new-activity-form">
                <div className = "new-activity-left">
                    <label className="new-activity-label" >Name</label>
                    <input id = "name" className = "new-activity-input" type ="text" value = {name} onChange={(e) => setName(e.target.value)}/>

                    <label className="new-activity-label" >Date</label>
                    <input id = "date" className = "new-activity-input" type ="date" value = {date} onChange={(e) => setDate(e.target.value)}/>

                    <label className="new-activity-label" >Time</label>
                    <input id = "time" className = "new-activity-input" type ="time" value = {time} onChange={(e) => setTime(e.target.value)}/>

                    <label className="new-activity-label" >Start location</label>
                    <input id = "location" className = "new-activity-input" type = "text" value = {location} onChange={(e) => setLocation(e.target.value)}/>

                </div>
                <div className = "new-activity-right">
                    <label className="new-activity-label" >Description</label>
                    <textarea id = "description" className = "new-activity-textArea" value = {description} onChange={(e) => setDescription(e.target.value)}/>

                    <label className="new-activity-label" >Who can join?</label>
                    <div className={"new-activity-visibility"}>
                    <label>
                    <input type ="radio" name = "visibility" value = "public" checked={visibility === "public"} onChange={() => setVisibility("public")}/>
                    Public
                    </label>
                    <label>
                        <input type ="radio" name = "visibility" value = "private" checked={visibility === "private"} onChange={() => setVisibility("private")}/>
                        Private
                    </label>
                    </div>
                    <div className="new-activity-inviteBtn">
                        <button type="button" name="inviteToActivity">Invite Friends</button>
                    </div>

                    <div className ="new-activity-create-chat">

                        <input id="createCGroup" className="new-activity-input" type="checkbox" checked={createChatGroup} onChange={(e) => setCreateChatGroup(e.target.checked)}/>
                        <label className="new-activity-label" >Create Chat Group</label>
                    </div>


                </div>

            </div>
            <div className="new-activity-buttons">
                <button className="new-activity-btn-save" type = "submit">Save</button>
                <button className="new-activity-btn-cancel" onClick={handleCancel} type = "button">Cancel</button>

            </div>

        </form>
        )


}
