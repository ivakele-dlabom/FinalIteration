import {useState, useEffect} from "react";
import type { FormEvent } from "react";
import "./CreateActivity.css"
import Navbar from "../navBar/NavBar.tsx";
import InviteFriendsToActivityWrapper from "./invite-friends/InviteFriendsToActivityWrapper.tsx";
import {useNavigate} from "react-router-dom";

type Activity = {
    name: string, date: string, time: string, location: string, description: string, visibility: "public" | "private", createGroup: boolean
}

export default function CreateActivity(){
    const [name, setName] = useState("");
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [location, setLocation] = useState("");
    const [description, setDescription] = useState("");
    const [visibility, setVisibility] = useState<"public" | "private">("private");
    const [createChatGroup, setCreateChatGroup] = useState(false);
    const [error, setError] = useState("");
    const [showInviteFriends, setShowInviteFriends] = useState(false);
    const [selectedFriendIds, setSelectedFriendIds] = useState<Set<string>>(new Set());
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const navigate = useNavigate();

    function resetForm() {
        setName("");
        setDate("");
        setTime("");
        setLocation("");
        setDescription("");
        setVisibility("private");
        setCreateChatGroup(false);
        setSelectedFriendIds(new Set());
    }

    function handleToggleFriend(friendId: string) {
        setSelectedFriendIds((prev) => {
            const next = new Set(prev);
            if (next.has(friendId)) {
                next.delete(friendId);
            } else {
                next.add(friendId);
            }
            return next;
        });
    }

    async function sendInvites(activityId: number) {
        const token = localStorage.getItem("token");
        for (const friendId of selectedFriendIds) {
            try {
                await fetch(`http://localhost:8089/api/activities/${activityId}/invite/${friendId}`, {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });
            } catch (err) {
                console.error(`Failed to invite friend ${friendId}`, err);
            }
        }
    }

    async function handleSave(e: FormEvent){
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
            const response = await fetch("http://localhost:8089/api/activities", {
                method: "POST",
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
                    createChatGroup: createChatGroup,
                }),
            });

            if (!response.ok) {
                const errData = await response.json();
                setError(errData.error ?? "Failed to save activity.");
                return;
            }

            const savedActivity = await response.json();
            console.log("Activity saved:", savedActivity);

            if (selectedFriendIds.size > 0) {
                await sendInvites(savedActivity.activityId);
            }

            setShowSuccessModal(true);
        } catch (err) {
            setError("Could not connect to the server.");
            console.error(err);
        }
    }

    useEffect(() => {
        if (showSuccessModal) {
            const timer = setTimeout(() => {
                resetForm();
                navigate("/activities");
            }, 2000);

            return () => clearTimeout(timer);
        }
    }, [showSuccessModal]);

    function handleInviteFriends(){
        setShowInviteFriends(true);
    }

    function handleCancel(){
        resetForm();
        navigate("/activities");
    }

    return(
        <>
            <Navbar/>
             <div className="new-activity-page-wrapper">
            <form className="new-activity" onSubmit={handleSave}>
                <h2 className="new-activity-heading"> New Activity</h2>
                <div className="new-activity-form">
                    <div className="new-activity-left">
                        <label className="new-activity-label">*Name</label>
                        <input id="name" className="new-activity-input" type="text" value={name} onChange={(e) => setName(e.target.value)}/>

                        <label className="new-activity-label">*Date</label>
                        <input id="date" className="new-activity-input" type="date" value={date} onChange={(e) => setDate(e.target.value)}/>

                        <label className="new-activity-label">*Time</label>
                        <input id="time" className="new-activity-input" type="time" value={time} onChange={(e) => setTime(e.target.value)}/>

                        <label className="new-activity-label">*Start location</label>
                        <select id="location" className="new-activity-input" value={location} onChange={(e) => setLocation(e.target.value)}>
                            <option value="">Select location</option>
                            <option value="North Campus">North Campus</option>
                            <option value="South Campus">South Campus</option>
                            <option value="Grysbok Trail">Grysbok Trail</option>
                        </select>
                    </div>
                    <div className="new-activity-right">
                        <label className="new-activity-label">Description</label>
                        <textarea id="description" className="new-activity-textArea" placeholder="Describe the activity..." value={description} onChange={(e) => setDescription(e.target.value)}/>

                        <label className="new-activity-label">*Who can join?</label>
                        <div className="new-activity-visibility">
                            <label>
                                <input type="radio" name="visibility" value="public" checked={visibility === "public"} onChange={() => setVisibility("public")}/>
                                Public
                            </label>
                            <label>
                                <input type="radio" name="visibility" value="private" checked={visibility === "private"} onChange={() => setVisibility("private")}/>
                                Private
                            </label>
                        </div>
                        <div className="new-activity-invite">
                            <button type="button" name="inviteToActivity" className="new-activity-inviteBtn" onClick={handleInviteFriends}>Invite Friends{selectedFriendIds.size > 0 ? ` (${selectedFriendIds.size})` : ""}</button>
                        </div>

                        <div className="new-activity-create-chat">
                            <input id="createCGroup" className="new-activity-input" type="checkbox" checked={createChatGroup} onChange={(e) => setCreateChatGroup(e.target.checked)}/>
                            <label className="new-activity-label">Create Chat Group</label>
                        </div>
                    </div>
                </div>
                {error && <p className="new-activity-error">{error}</p>}
                <div className="new-activity-buttons">
                    <button className="new-activity-btn-save hover:cursor-pointer" type="submit">SAVE</button>
                    <button className="new-activity-btn-cancel hover:cursor-pointer" onClick={handleCancel} type="button">CANCEL</button>
                </div>
            </form>
            </div>
            {showInviteFriends && (
                <InviteFriendsToActivityWrapper
                    selectedIds={selectedFriendIds}
                    onToggle={handleToggleFriend}
                    onClose={() => setShowInviteFriends(false)}
                />
            )}
            {showSuccessModal && (
                <div className="toast-success">
                    <span>Activity successfully created!</span>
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