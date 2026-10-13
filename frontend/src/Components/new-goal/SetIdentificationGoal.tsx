import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../../context/UserContext";

import Navbar from "../navBar/NavBar.tsx";

import "./SetIdentificationGoal.css";

const API_BASE = "http://localhost:8089";

export default function SetIdentificationGoal() {
    const { user } = useUser();
    const navigate = useNavigate();

    const [goalName, setGoalName] = useState<string>("");
    const [spotCount, setSpotCount] = useState<string>("");
    const [goalDescription, setGoalDescription] = useState<string>("");
    const [error, setError] = useState<string>("");

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setError("");

        if (goalName.trim() === "") {
            setError("Please enter a goal name");
            return;
        }

        if (spotCount.trim() === "") {
            setError("Please enter how many you want to spot");
            return;
        }

        const numericSpotCount = Number(spotCount);

        if (!Number.isInteger(numericSpotCount) || numericSpotCount <= 0) {
            setError("Please enter a valid number greater than 0");
            return;
        }

        if (goalDescription.trim() === "") {
            setError("Please enter a goal description");
            return;
        }

        if (!user) {
            setError("You must be logged in to set a goal");
            return;
        }

        const token = localStorage.getItem("token");

        try {
            const res = await fetch(`${API_BASE}/api/goals`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    goalName,
                    goalDescription,
                    goalNum: numericSpotCount,
                }),
            });

            if (!res.ok) throw new Error("Failed to set goal");

            navigate("/home")
        } catch (err) {
            setError("Something went wrong setting your goal");
        }
    }

    function handleCancel() {
        navigate("/home");
    }

    return (
<div className="new"><Navbar/>
        <div className="new-goal-page">
            <div className="new-goal-content">
            <form onSubmit={handleSubmit}>
                <h2 className="goal-form-title">New Goal</h2>
                <label className="goal-field">
                    <span className="goal-field-label">Goal Name</span>
                    <input
                        type="text"
                        placeholder="[Name]"
                        value={goalName}
                        onChange={(e) => setGoalName(e.target.value)}
                    />
                </label>

                <label className="goal-field">
                    <span className="goal-field-label">How many do you want to spot?</span>
                    <input
                        type="number"
                        min={1}
                        value={spotCount}
                        onChange={(e) => setSpotCount(e.target.value)}
                    />
                </label>

                <label className="goal-field">
                    <span className="goal-field-label">Goal Description</span>
                    <textarea
                        placeholder="[Description]"
                        value={goalDescription}
                        onChange={(e) => setGoalDescription(e.target.value)}
                        rows={5}
                    />
                </label>

                {error && <p className="goal-error">{error}</p>}

                <div className="button-section">
                    <button type="submit" className="set-goal-button">
                        Set Goal
                    </button>
                    <button type="button" className="cancel-button" onClick={handleCancel}>
                        Cancel
                    </button>
                </div>
            </form>
            </div>
        </div>
</div>
    );
}