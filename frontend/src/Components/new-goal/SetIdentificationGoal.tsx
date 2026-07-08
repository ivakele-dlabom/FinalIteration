import React, { useState } from "react";
import type { FormEvent } from "react";
//import css page

type Goal={
    name:string;
    spotCount:string;
    description:string;
};
export default function SetIdentificationGoal(){

    const [goalName,setGoalName]=useState<string>("");
    const [spotCount, setSpotCount] = useState<string>("");
    const [description,setDescription] = useState<string>("");

    function handleSubmit(e: FormEvent) {
        e.preventDefault();

        // TODO: backend request
        const goal: Goal = { name: goalName, spotCount, description };
        console.log("Setting goal:", goal);
    }

    function handleCancel() {
        console.log("Cancelled");
    }

    function handleChangeGoalName(e: React.ChangeEvent<HTMLInputElement>){
        const value=e.target.value;
        setGoalName(value);
    }


    function handleChangeDescription(e: React.ChangeEvent<HTMLTextAreaElement>) {
        const value=e.target.value;
        setDescription(value);
    }

    function handleChangeSpotCount(e: React.ChangeEvent<HTMLInputElement>) {
        const value=e.target.value;
        setSpotCount(value);
    }

    return(
        <div className="new-goal-page">
            <form onSubmit={handleSubmit}>
                <label className="goal-field">
                    <span className="goal-field-label">Goal Name</span>
                    <input
                        type="text"
                        placeholder="[Name]"
                        value={goalName}
                        onChange={handleChangeGoalName}
                        required
                    />
                </label>
                <label className="goal-field">
                    <span className="goal-field-label">How many do you want to spot?</span>
                    <input
                        type="number"
                        min={1}
                        value={spotCount}
                        onChange={handleChangeSpotCount}
                        required
                    />
                </label>
                <label className="description-area">
                    <span className="goal-field-label">Goal Description</span>
                    <textarea
                        placeholder="[Description]"
                        rows={5}
                        value={description}
                        onChange={handleChangeDescription}
                    />
                </label>
                <div className="button-section">
                    <button type="submit" className="set-goal-button">
                        Set Goal
                    </button>
                    <button
                        type="button"
                        className="cancel-button"
                        onClick={handleCancel}
                    >
                        Cancel
                    </button>
                </div>

            </form>
        </div>
    );
}
