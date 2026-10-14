import { useState, useEffect } from "react";
import type { FormEvent } from "react";
import "./UpdateActivity.css"
import Navbar from "../navBar/NavBar.tsx";
import DeleteActivity from "../delete-activity/DeleteActivity.tsx";

type UpdateActivityProps = {
    activityId: number;
    initialTitle: string;
    initialDate: string;
    initialTime: string;
    initialLocation: string;
    initialDescription: string;
    initialVisibility: "public" | "private";
    onUpdated: () => void;
    onDeleted: () => void;
};

export default function UpdateActivity({
    activityId,
    initialTitle,
    initialDate,
    initialTime,
    initialLocation,
    initialDescription,
    initialVisibility,
    onUpdated,
    onDeleted,
}: UpdateActivityProps) {
    const [name, setName] = useState(initialTitle);
    const [date, setDate] = useState(initialDate);
    const [time, setTime] = useState(initialTime);
    const [location, setLocation] = useState(initialLocation);
    const [description, setDescription] = useState(initialDescription);
    const [visibility, setVisibility] = useState<"public" | "private">(initialVisibility);
    const [deleteConfirm, setDeleteConfirm] = useState(false);
    const [error, setError] = useState("");
    const [showSuccessModal, setShowSuccessModal] = useState(false);

    async function handleSave(e: FormEvent) {
        e.preventDefault();
        if (!name.trim() || !date || !time || !location.trim()) {
            setError("Please fill in all fields before saving.");
            return;
        }

        const selectedDateTime = new Date(`${date}T${time}`);
        if (selectedDateTime.getTime() < Date.now()) {
            setError("Activity date and time cannot be in the past.");
            return;
        }

        setError("");

        try {
            const token = localStorage.getItem("token");
            const response = await fetch(`http://localhost:8089/api/activities/${activityId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
               body: JSON.stringify({
                   title: name,
                   description: description,
                   location: location,
                   activityDate: date,
                   activityTime: time,
                   visibility: visibility,
                   createChatGroup: false,
               }),
            });

            if (!response.ok) {
                const errData = await response.json();
                setError(errData.error ?? "Failed to update activity.");
                return;
            }

            console.log("Activity updated");
            setShowSuccessModal(true);
        } catch (err) {
            setError("Could not connect to the server.");
            console.error(err);
        }
    }

    useEffect(() => {
        if (showSuccessModal) {
            const timer = setTimeout(() => {
                onUpdated();
            }, 2000);

            return () => clearTimeout(timer);
        }
    }, [showSuccessModal]);

    function handleCancel() {
        setName(initialTitle);
        setDate(initialDate);
        setTime(initialTime);
        setLocation(initialLocation);
        setDescription(initialDescription);
        setVisibility(initialVisibility);
    }

    function handleDelete() {
        setDeleteConfirm(true);
    }

    async function handleDeleteConfirmation() {
        try {
            const token = localStorage.getItem("token");
            const response = await fetch(`http://localhost:8089/api/activities/${activityId}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!response.ok) {
                const errData = await response.json();
                setError(errData.error ?? "Failed to delete activity.");
                setDeleteConfirm(false);
                return;
            }

            console.log("Activity deleted");
            setDeleteConfirm(false);
            onDeleted();
        } catch (err) {
            setError("Could not connect to the server.");
            console.error(err);
            setDeleteConfirm(false);
        }
    }

    function handleDeleteCancel() {
        setDeleteConfirm(false);
    }

    function handleInviteFriends() {
        console.log("Invite Friends clicked");
    }

    const deletePopup = deleteConfirm && (
        <DeleteActivity activityName={name} onConfirm={handleDeleteConfirmation} onCancel={handleDeleteCancel} />
    );

    return (
        <>
            <Navbar/>
             <div className="update-activity-page-wrapper">
            <form className="update-activity" onSubmit={handleSave}>
                <h2 className="update-activity-heading"> Update Activity</h2>
                <div className="update-activity-form">
                    <div className="update-activity-left">
                        <label className="update-activity-label">Edit name</label>
                        <input id="name" className="update-activity-input" type="text" value={name} onChange={(e) => setName(e.target.value)}/>

                        <label className="update-activity-label">Edit Date</label>
                        <input id="date" className="update-activity-input" type="date" value={date} onChange={(e) => setDate(e.target.value)}/>

                        <label className="update-activity-label">Edit Time</label>
                        <input id="time" className="update-activity-input" type="time" value={time} onChange={(e) => setTime(e.target.value)}/>

                        <label className="update-activity-label">Edit start location</label>
                        <select id="location" className="update-activity-input" value={location} onChange={(e) => setLocation(e.target.value)}>
                            <option value="">Select location</option>
                            <option value="North Campus">North Campus</option>
                            <option value="South Campus">South Campus</option>
                            <option value="Grysbok Trail">Grysbok Trail</option>
                        </select>
                    </div>
                    <div className="update-activity-right">
                        <label className="update-activity-label">Edit description</label>
                        <textarea id="description" className="update-activity-textArea" value={description} onChange={(e) => setDescription(e.target.value)}/>

                        <label className="update-activity-label">Who can join?</label>
                        <div className={"update-activity-visibility"}>
                            <label>
                                <input type="radio" name="visibility" value="public" checked={visibility === "public"} onChange={() => setVisibility("public")}/>
                                Public
                            </label>
                            <label>
                                <input type="radio" name="visibility" value="private" checked={visibility === "private"} onChange={() => setVisibility("private")}/>
                                Private
                            </label>
                        </div>
                        {visibility === "private" && (
                            <div className="update-activity-invite">
                                <button type="button" name="inviteToActivity" className="update-activity-inviteBtn" onClick={handleInviteFriends}>
                                    Invite Friends
                                </button>
                            </div>
                        )}
                    </div>
                </div>
                {error && <p className="update-activity-error">{error}</p>}
                <div className="update-activity-buttons">
                    <button type="button" className="update-activity-btn-delete" onClick={handleDelete}>DELETE</button>
                    <button className="update-activity-btn-save" type="submit">SAVE</button>
                    <button type="button" className="update-activity-btn-cancel" onClick={handleCancel}>CANCEL</button>
                </div>
            </form>
            </div>
            {deletePopup}
            {showSuccessModal && (
                <div className="toast-success">
                    <span>Activity successfully updated!</span>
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
    );
}