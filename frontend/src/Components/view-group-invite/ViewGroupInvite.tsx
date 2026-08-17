import { useState } from "react";
import "./ViewGroupInvite.css"
import AcceptGroupInvite from "../accept-group-invite/AcceptGroupInvite.tsx";
import DeclineGroupInvite from "../decline-group-invite/DeclineGroupInvite.tsx";
import Navbar from "../navBar/NavBar.tsx";

export default function ViewGroupInvite() {

    const [groupName, setGroupName] = useState("Group Name");
    const [groupIcon, setGroupIcon] = useState<string | null>(null);
    const [adminName, setAdminName] = useState("Name");
    const [createdOn, setCreatedOn] = useState("DD/MM/YYYY");
    const [visibility, setVisibility] = useState<"public" | "private">("private");
    const [showAccept, setShowAccept] = useState(false);
    const [showDecline, setShowDecline] = useState(false);

    function handleAccept() {
        console.log("Accepted invite for group:", groupName);
        setShowAccept(true);
    }

    function handleDecline() {
        setShowDecline(true);
        console.log("Declined");
    }

    function handleDeclineConfirm() {
        console.log("Declined invite for group:", groupName);
        console.log("User not stored as member");
        console.log("Deleting notification for this invite");
        setShowDecline(false);
    }

    return (
        <>
            <Navbar/>
            <div className="group-invite-popup-screen">
                <div className="group-invite-popup">
                    <h2>You have been invited to the following group:</h2>

                    <div className="group-invite-header">
                        {groupIcon ? (
                            <img src={groupIcon} alt="Group icon" className="group-invite-icon" />
                        ) : (
                            <div className="group-invite-icon-placeholder" />
                        )}
                        <span className="group-invite-name">[{groupName}]</span>
                    </div>

                    <div className="group-invite-field">
                        <span className="group-invite-label">ADMIN (INVITED BY)</span>
                        <span className="group-invite-value">[{adminName}]</span>
                    </div>

                    <div className="group-invite-field">
                        <span className="group-invite-label">CREATED ON</span>
                        <span className="group-invite-value">[{createdOn}]</span>
                    </div>

                    <div className="group-invite-field">
                        <span className="group-invite-label">OPEN TO</span>
                        <span className="group-invite-value">[{visibility}]</span>
                    </div>

                    <div className="group-invite-buttons">
                        <button className="group-invite-btn-accept" type="button" onClick={handleAccept}>ACCEPT INVITE</button>
                        <button className="group-invite-btn-decline" type="button" onClick={handleDecline}>DECLINE INVITE</button>
                    </div>
                </div>
            </div>

            {showAccept && (
                <AcceptGroupInvite
                    groupName={groupName}
                    onClose={() => setShowAccept(false)}
                />
            )}
            {showDecline && (
                <DeclineGroupInvite
                    groupName={groupName}
                    onConfirm={handleDeclineConfirm}
                    onCancel={() => setShowDecline(false)}
                />
            )}
        </>
    )
}