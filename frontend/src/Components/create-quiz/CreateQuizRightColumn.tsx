import { useState } from "react";
import { sampleQuestions } from "./SampleData.ts";

type Props = {
    selectedIds: string[];
    addedIds: string[];
    onToggle: (id: string) => void;
    onAddSelected: () => void;
};

export default function CreateQuizRightColumn({ selectedIds, addedIds, onToggle, onAddSelected }: Props) {
    const [search, setSearch] = useState("");
    const questions = sampleQuestions.filter((q) =>
        q.text.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="select-bank-container">
            <h2 className="selection-bank-title">Select From Bank</h2>
            <div className="search">
                <input
                    type="text"
                    placeholder="Search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>
            <ul className="list">
                {questions.map((q) => {
                    const isAdded = addedIds.includes(q.id);
                    return (
                        <li key={q.id} className={isAdded ? "item item-added" : "item"}>
                            <label>
                                <input
                                    type="checkbox"
                                    checked={isAdded || selectedIds.includes(q.id)}
                                    disabled={isAdded}
                                    onChange={() => onToggle(q.id)}
                                />
                                <span>{q.text}</span>
                                {isAdded && <span className="added-badge">Added</span>}
                            </label>
                        </li>
                    );
                })}
                {questions.length === 0 && <li className="empty">No questions match "{search}".</li>}
            </ul>
            <button
                type="button"
                className="add-to-quiz-button"
                onClick={onAddSelected}
                disabled={selectedIds.length === 0}
            >
                {`+ Add (${selectedIds.length}) to Quiz`}
            </button>
        </div>
    );
}