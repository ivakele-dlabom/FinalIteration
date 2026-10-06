import { useState, useEffect } from "react";
import "./JoinActivity.css"
import Navbar from "../navBar/NavBar.tsx";

type JoinActivityProps = {
    activityId: number;
    name: string;
    date: string;
    time: string;
    location: string;
    description: string;
    visibility: "public" | "private";
    onJoined: () => void;
    onCancel: () => void;
};

export default function JoinActivity({
    activityId,
    name,
    date,
    time,
    location,
    description,
    visibility,
    onJoined,
    onCancel,
}: JoinActivityProps) {

    const [joinGroup, setJoinGroup] = useState(false);
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [showSuccessModal, setShowSuccessModal] = useState(false);

    async function handleAccept() {
        setError("");
        setSubmitting(true);

        try {
            const token = localStorage.getItem("token");
            const response = await fetch(`http://localhost:8089/api/activities/${activityId}/join`, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!response.ok) {
                const errData = await response.json();
                setError(errData.error ?? "Failed to join activity.");
                setSubmitting(false);
                return;
            }

            if (joinGroup) {
                console.log("Invoking C101 - joining chat group");
            }

            setShowSuccessModal(true);
        } catch (err) {
            setError("Could not connect to the server.");
            console.error(err);
            setSubmitting(false);
        }
    }

    useEffect(() => {
        if (showSuccessModal) {
            const timer = setTimeout(() => {
                onJoined();
            }, 2000);

            return () => clearTimeout(timer);
        }
    }, [showSuccessModal]);

    function handleDecline() {
        onCancel();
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
                    {error && <p className="join-activity-error">{error}</p>}
                    <div className="join-activity-buttons">
                        <button className="join-activity-btn-accept" type="button" onClick={handleAccept} disabled={submitting}>JOIN</button>
                        <button className="join-activity-btn-decline" type="button" onClick={handleDecline}>CANCEL</button>
                    </div>
                    </div>
            </div>
            {showSuccessModal && (
                <div className="toast-success">
                    <span>Successfully joined activity!</span>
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