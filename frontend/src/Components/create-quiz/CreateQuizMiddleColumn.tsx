import React, { useState } from "react";
import type { NewQuestion } from "./Types.ts";

type Props = {
    onAdd: (question: Omit<NewQuestion, "id">) => void;
};

export default function CreateQuizMiddleColumn({ onAdd }: Props) {
    const [question, setQuestion] = useState("");
    const [correct, setCorrect] = useState("");
    const [incorrect1, setIncorrect1] = useState("");
    const [incorrect2, setIncorrect2] = useState("");
    const [incorrect3, setIncorrect3] = useState("");

    function handleClear() {
        setQuestion("");
        setCorrect("");
        setIncorrect1("");
        setIncorrect2("");
        setIncorrect3("");
    }

    function handleSave(e: React.FormEvent) {
        e.preventDefault();
        if (!question.trim() || !correct.trim()) return;
        onAdd({
            question,
            correct,
            incorrectAnswers: [incorrect1, incorrect2, incorrect3],
        });
        handleClear();
    }

    return (
        <div className="createQuestion">
            <h2 className="createQuestionTitle">Create New Question</h2>
            <form onSubmit={handleSave}>
                <label className="quiz-field">
                    <span className="quiz-field-label">Enter new question</span>
                    <input type="text" value={question} onChange={(e) => setQuestion(e.target.value)} />
                </label>
                <label className="quiz-field">
                    <span className="quiz-field-label">Enter the correct answer</span>
                    <input type="text" value={correct} onChange={(e) => setCorrect(e.target.value)} />
                </label>
                <label className="quiz-field">
                    <span className="quiz-field-label">Enter three incorrect answers</span>
                    <input type="text" value={incorrect1} onChange={(e) => setIncorrect1(e.target.value)} />
                </label>
                <label className="quiz-field">
                    <input type="text" value={incorrect2} onChange={(e) => setIncorrect2(e.target.value)} />
                </label>
                <label className="quiz-field">
                    <input type="text" value={incorrect3} onChange={(e) => setIncorrect3(e.target.value)} />
                </label>
                <div className="buttons">
                    <button type="submit" className="save-button">Save</button>
                    <button type="button" className="clear-button" onClick={handleClear}>Clear</button>
                </div>
            </form>
        </div>
    );
}