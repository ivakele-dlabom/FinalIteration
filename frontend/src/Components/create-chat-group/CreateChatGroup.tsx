import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import "./CreateChatGroup.css";
import Navbar from "../navBar/NavBar.tsx";
import GroupPhotoUpload from "./GroupPhotoUpload.tsx";
import InviteFriendsToActivityWrapper from "../create-activity/invite-friends/InviteFriendsToActivityWrapper.tsx";

export default function CreateChatGroup() {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [visibility, setVisibility] = useState<"public" | "private">("private");
    const [groupPhoto, setGroupPhoto] = useState<File | null>(null);
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);
    const [showInviteFriends, setShowInviteFriends] = useState(false);
    const [selectedFriendIds, setSelectedFriendIds] = useState<Set<string>>(new Set());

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


    async function sendInvites(roomId: number) {
        const token = localStorage.getItem("token");
        for (const friendId of selectedFriendIds) {
            try {
                await fetch(`http://localhost:8089/api/chat-group/${roomId}/invite/${friendId}`, {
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

    function handleCancel() {
        setName("");
        setDescription("");
        setVisibility("private");
        setGroupPhoto(null);
        setSelectedFriendIds(new Set());
        setError("");
        navigate("/chats")
    }

    async function handleSave(e: FormEvent) {
        e.preventDefault();

        if (!name.trim()) {
            setError("Please enter a group name.");
            return;
        }
        if (!description.trim()) {
            setError("Please enter a group description.");
            return;
        }
        setError("");
        setSaving(true);

        const formData = new FormData();
        formData.append("name", name);
        formData.append("description", description);
        formData.append("visibility", visibility);
        if (groupPhoto) {
            formData.append("photo", groupPhoto);
        }

        try {
            const token = localStorage.getItem("token");
            const response = await fetch("http://localhost:8089/api/chat-group", {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body: formData,
            });

            if (!response.ok) {
                const errData = await response.json();
                setError(errData.error ?? "Failed to create chat group.");
                return;
            }

            const savedGroup = await response.json();
            console.log("Chat group saved:", savedGroup);

            if (selectedFriendIds.size > 0) {
                await sendInvites(savedGroup.roomId);
            }

            // TODO: replace with your actual chat group list route
            navigate("/chat-groups");
        } catch (err) {
            setError("Could not connect to the server.");
            console.error(err);
        } finally {
            setSaving(false);
        }
    }

    return (
        <>
            <Navbar />
            <form className="new-chat-group" onSubmit={handleSave}>
                <h2 className="new-chat-group-heading">New Chatroom</h2>
                <div className="new-chat-group-form">
                    <div className="new-chat-group-left">
                        <label className="new-chat-group-label">Name</label>
                        <input
                            id="name"
                            className="new-chat-group-input"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />

                        <label className="new-chat-group-label">Description</label>
                        <textarea
                            id="description"
                            className="new-chat-group-textArea"
                            placeholder="Describe the group..."
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />

                        <div className="new-chat-group-visibility-row">
                            <label className="new-chat-group-label">Who can join?</label>
                            <div className="new-chat-group-visibility">
                                <label>
                                    <input
                                        type="radio"
                                        name="visibility"
                                        value="public"
                                        checked={visibility === "public"}
                                        onChange={() => setVisibility("public")}
                                    />
                                    Public
                                </label>
                                <label>
                                    <input
                                        type="radio"
                                        name="visibility"
                                        value="private"
                                        checked={visibility === "private"}
                                        onChange={() => setVisibility("private")}
                                    />
                                    Private
                                </label>
                            </div>
                            <button
                                type="button"
                                className="new-chat-group-inviteBtn"
                                onClick={() => setShowInviteFriends(true)}
                            >
                                Invite Friends{selectedFriendIds.size > 0 ? ` (${selectedFriendIds.size})` : ""}
                            </button>
                        </div>
                    </div>

                    <div className="new-chat-group-right">
                        <GroupPhotoUpload value={groupPhoto} onChange={setGroupPhoto} />
                    </div>
                </div>

                {error && <p className="new-chat-group-error">{error}</p>}

                <div className="new-chat-group-buttons">
                    <button className="new-chat-group-btn-save" type="submit" disabled={saving}>
                        {saving ? "SAVING..." : "SAVE"}
                    </button>
                    <button className="new-chat-group-btn-cancel" type="button" onClick={handleCancel}>
                        CANCEL
                    </button>
                </div>
            </form>

            {showInviteFriends && (
                <InviteFriendsToActivityWrapper
                    selectedIds={selectedFriendIds}
                    onToggle={handleToggleFriend}
                    onClose={() => setShowInviteFriends(false)}
                />
            )}
        </>
    );
}