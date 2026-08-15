import { useState } from "react";
import "./ViewActivityInvite.css"
import AcceptActivityInvite from "../accept-activity-invite/AcceptActivityInvite.tsx";
import DeclineActivityInvite from "../decline-activity-invite/DeclineActivityInvite.tsx";
import Navbar from "../navBar/NavBar.tsx";

type Activity = {
    name: string, date: string, time: string, location: string, description: string, visibility: "public" | "private", joinGroup: boolean
}
export default function ViewActivityInvite() {

    const [name, setName] = useState("Name");
    const [date, setDate] = useState("DD/MM/YYYY");
    const [time, setTime] = useState("HH:MM");
    const [location, setLocation] = useState("Start Location");
    const [description, setDescription] = useState("Description");
    const [visibility, setVisibility] = useState<"public" | "private">("private");
    const [joinGroup, setJoinGroup] = useState(false);
    const [showAccept, setShowAccept] = useState(false);
    const [showDecline, setShowDecline] = useState(false);

    function handleAccept() {
        console.log("Accepted invite for activity:", name);
        console.log("Adding activity to user's upcoming activities");

        if (joinGroup) {
            console.log("Invoking C101 - joining chat group");
        }

        setShowAccept(true);
    }

    function handleDecline() {
        setShowDecline(true);
        console.log("Declined");
    }

    function handleDeclineConfirm() {
        console.log("Declined invite for activity:", name);
        console.log("User not stored as member");
        console.log("Deleting notification for this invite");
        setShowDecline(false);
    }

    return (
        <>
            <Navbar/>
            <div className="activity-invite" >
                <div className="activity-invite-body" >
                <h2 className="activity-invite-heading"> You have been invited to the following activity</h2>
                    <div className="activity-invite-form" >
                        <div className="activity-invite-left" >
                            <div className="activity-invite-field">
                                <span className="activity-invite-label">ACTIVITY NAME</span>
                                <span className="activity-invite-value">[{name}]</span>
                            </div>

                            <div className="activity-invite-field">
                                <span className="activity-invite-label">ACTIVITY DATE</span>
                                <span className="activity-invite-value">[{date}]</span>
                            </div>

                            <div className="activity-invite-field">
                                <span className="activity-invite-label">ACTIVITY TIME</span>
                                <span className="activity-invite-value">[{time}]</span>
                            </div>

                            <div className="activity-invite-field">
                                <span className="activity-invite-label">ACTIVITY START LOCATION</span>
                                <span className="activity-invite-value">[{location}]</span>
                            </div>

                            <div className="activity-invite-field">
                                <span className="activity-invite-label">ACTIVITY VISIBILITY</span>
                                <span className="activity-invite-value">[{visibility}]</span>
                            </div>
                        </div>
                        <div className="activity-invite-right">
                            <div className="activity-invite-field activity-invite-description">
                                <span className="activity-invite-label">ACTIVITY DESCRIPTION</span>
                                <span className="activity-invite-value">[{description}]</span>
                            </div>

                            <label className="activity-invite-checkbox">
                                <input
                                    type="checkbox"
                                    checked={joinGroup}
                                    onChange={(e) => setJoinGroup(e.target.checked)}
                                />
                                Join Chat Group
                            </label>
                        </div>
                        </div>
                    <div className="activity-invite-buttons">
                        <button className="activity-invite-btn-accept" type="button" onClick={handleAccept}>Accept Invite</button>
                        <button className="activity-invite-btn-decline" type="button" onClick={handleDecline}>Decline Invite</button>
                    </div>
                    </div>
            </div>
            {showAccept && (
                <AcceptActivityInvite
                    activityName={name}
                    onClose={() => setShowAccept(false)}
                />
            )}
            {showDecline && (
                <DeclineActivityInvite
                    activityName={name}
                    onConfirm={handleDeclineConfirm}
                    onCancel={() => setShowDecline(false)}
                />
            )}
        </>
    )
}