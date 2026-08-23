import { useState, useEffect, useRef } from "react";
import type { FormEvent } from "react";
//import css page

type AnimalGroup = {
    animalID: number;
    anName: string;
};

export default function SetIdentificationGoal() {

    const [animalGroups, setAnimalGroups] = useState<AnimalGroup[]>([]);
    const [selectedGroup, setSelectedGroup] = useState<AnimalGroup | null>(null);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [spotCount, setSpotCount] = useState<string>("");
    const [error, setError] = useState<string>("");
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        fetch("/api/animalgroups")
            .then((res) => res.json())
            .then((data: AnimalGroup[]) => setAnimalGroups(data))
            .catch(() => setError("Could not load animal groups"));
    }, []);

    // Close dropdown when clicking outside it
    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setDropdownOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setError("");

        if (!selectedGroup) {
            setError("Please select what you want to spot");
            return;
        }

        const userId = getCurrentUserId();

        try {
            const res = await fetch("/api/goals", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    userId,
                    animalGroupId: selectedGroup.animalID,
                    goalNum: Number(spotCount),
                }),
            });

            if (!res.ok) throw new Error("Failed to set goal");

            // TODO: navigate back to landing page / refresh goals list
        } catch (err) {
            setError("Something went wrong setting your goal");
        }
    }

    function handleCancel() {
        // TODO: navigate back without saving
    }

    return (
        <div className="new-goal-page">
            <form onSubmit={handleSubmit}>
                <h2 className="goal-form-title">New Goal</h2>
                <label className="goal-field">
                    <span className="goal-field-label">Goal Name</span>
                    <div className="custom-dropdown" ref={dropdownRef}>
                        <button
                            type="button"
                            className="custom-dropdown-trigger"
                            onClick={() => setDropdownOpen((open) => !open)}
                        >
                            {selectedGroup ? selectedGroup.anName : "[Select what to spot]"}
                        </button>
                        {dropdownOpen && (
                            <ul className="custom-dropdown-list">
                                {animalGroups.map((group) => (
                                    <li
                                        key={group.animalID}
                                        className="custom-dropdown-item"
                                        onClick={() => {
                                            setSelectedGroup(group);
                                            setDropdownOpen(false);
                                        }}
                                    >
                                        {group.anName}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </label>

                <label className="goal-field">
                    <span className="goal-field-label">How many do you want to spot?</span>
                    <input
                        type="number"
                        min={1}
                        value={spotCount}
                        onChange={(e) => setSpotCount(e.target.value)}
                        required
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
    );
}

function getCurrentUserId(): number {
    throw new Error("getCurrentUserId not implemented");
}