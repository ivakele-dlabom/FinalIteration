import { useState } from "react";
import "./JoinActivity.css"
import Navbar from "../navBar/NavBar.tsx";

type Activity = {
    name: string, date: string, time: string, location: string, description: string, visibility: "public" | "private", joinGroup: boolean
}
export default function JoinActivity() {

    const [name, setName] = useState("Name");
    const [date, setDate] = useState("DD/MM/YYYY");
    const [time, setTime] = useState("HH:MM");
    const [location, setLocation] = useState("Start Location");
    const [description, setDescription] = useState("Description");
    const [visibility, setVisibility] = useState<"public" | "private">("private");
    const [joinGroup, setJoinGroup] = useState(false);

    function handleAccept() {
        console.log("Joined activity:", name);

        if (joinGroup) {
            console.log("Invoking C101 - joining chat group");
        }
    }

    function handleDecline() {
        console.log("Declined");
    }

    return (
        <>
            <Navbar/>
            <div className="join-activity" >
                <div className="join-activity-body" >
                <h2 className="join-activity-heading">Do you want to join the following activity?</h2>
                    <div className="join-activity-form" >
                        <div className="join-activity-left" >
                            <div className="join-activity-field">
                                <span className="join-activity-label">ACTIVITY NAME</span>
                                <span className="join-activity-value">[{name}]</span>
                            </div>

                            <div className="join-activity-field">
                                <span className="join-activity-label">ACTIVITY DATE</span>
                                <span className="join-activity-value">[{date}]</span>
                            </div>

                            <div className="join-activity-field">
                                <span className="join-activity-label">ACTIVITY TIME</span>
                                <span className="join-activity-value">[{time}]</span>
                            </div>

                            <div className="join-activity-field">
                                <span className="join-activity-label">ACTIVITY START LOCATION</span>
                                <span className="join-activity-value">[{location}]</span>
                            </div>

                            <div className="join-activity-field">
                                <span className="join-activity-label">ACTIVITY VISIBILITY</span>
                                <span className="join-activity-value">[{visibility}]</span>
                            </div>
                        </div>
                        <div className="join-activity-right">
                            <div className="join-activity-field join-activity-description">
                                <span className="join-activity-label">ACTIVITY DESCRIPTION</span>
                                <span className="join-activity-value">[{description}]</span>
                            </div>

                            <label className="join-activity-checkbox">
                                <input
                                    type="checkbox"
                                    checked={joinGroup}
                                    onChange={(e) => setJoinGroup(e.target.checked)}
                                />
                                Join Chat Group
                            </label>
                        </div>
                        </div>
                    <div className="join-activity-buttons">
                        <button className="join-activity-btn-accept" type="button" onClick={handleAccept}>JOIN</button>
                        <button className="join-activity-btn-decline" type="button" onClick={handleDecline}>CANCEL</button>
                    </div>
                    </div>
            </div>
        </>
    )
}