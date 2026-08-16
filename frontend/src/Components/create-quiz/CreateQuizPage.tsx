import { useState } from "react";
import CreateQuizLeftColumn from "./CreateQuizLeftColumn";
import CreateQuizMiddleColumn from "./CreateQuizMiddleColumn";
import CreateQuizRightColumn from "./CreateQuizRightColumn";
import { sampleQuestions } from "./SampleData";
import type { QuizDetails, NewQuestion, BankQuestion } from "./Types";
import "./CreateQuiz.css";

const emptyDetails: QuizDetails = {
    title: "",
    quizType: "casual",
    numberOfQuestions: "",
    description: "",
    openingDay: "",
    closingDay: "",
};

export default function CreateQuizPage() {
    const [details, setDetails] = useState<QuizDetails>(emptyDetails);
    const [newQuestions, setNewQuestions] = useState<NewQuestion[]>([]);
    const [bankSelectedIds, setBankSelectedIds] = useState<string[]>([]);
    const [bankQuestions, setBankQuestions] = useState<BankQuestion[]>([]);

    const totalAdded = newQuestions.length + bankQuestions.length;
    const target = Number(details.numberOfQuestions) || 0;
    const progressPct = target > 0 ? Math.min(100, (totalAdded / target) * 100) : 0;
    const canSubmit = details.title.trim().length > 0 && totalAdded > 0;

    function handleAddNewQuestion(q: Omit<NewQuestion, "id">) {
        setNewQuestions((prev) => [...prev, { ...q, id: crypto.randomUUID() }]);
    }

    function handleRemoveNewQuestion(id: string) {
        setNewQuestions((prev) => prev.filter((q) => q.id !== id));
    }

    function handleToggleBank(id: string) {
        setBankSelectedIds((prev) =>
            prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
        );
    }

    function handleAddBankSelected() {
        const toAdd = sampleQuestions.filter(
            (q) => bankSelectedIds.includes(q.id) && !bankQuestions.some((b) => b.id === q.id)
        );
        setBankQuestions((prev) => [...prev, ...toAdd]);
        setBankSelectedIds([]);
    }

    function handleRemoveBankQuestion(id: string) {
        setBankQuestions((prev) => prev.filter((q) => q.id !== id));
    }

    function handleCreateQuiz() {
        const payload = {
            ...details,
            questions: [
                ...newQuestions.map((q) => ({ source: "new" as const, ...q })),
                ...bankQuestions.map((q) => ({ source: "bank" as const, ...q })),
            ],
        };
        // TODO: replace with a POST to the quiz service once that endpoint exists
        console.log("Creating quiz:", payload);
    }

    return (
        <div className="create-quiz-page">
            <header className="create-quiz-header">
                <h1>Set Quiz</h1>
                <p className="create-quiz-subtitle">
                    Build a quiz from scratch, or pull questions in from the bank.
                </p>
            </header>

            <div className="create-quiz-columns">
                <CreateQuizLeftColumn details={details} onChange={setDetails} />
                <CreateQuizMiddleColumn onAdd={handleAddNewQuestion} />
                <CreateQuizRightColumn
                    selectedIds={bankSelectedIds}
                    addedIds={bankQuestions.map((q) => q.id)}
                    onToggle={handleToggleBank}
                    onAddSelected={handleAddBankSelected}
                />
            </div>

            <div className="quiz-summary">
                <div className="quiz-summary-header">
                    <span className="quiz-field-label">
                        Questions added: {totalAdded}
                        {target > 0 ? ` / ${target}` : ""}
                    </span>
                    {target > 0 && (
                        <div
                            className="progress-track"
                            role="progressbar"
                            aria-valuenow={totalAdded}
                            aria-valuemin={0}
                            aria-valuemax={target}
                        >
                            <div className="progress-fill" style={{ width: `${progressPct}%` }} />
                        </div>
                    )}
                </div>

                {totalAdded > 0 && (
                    <ul className="quiz-summary-list">
                        {newQuestions.map((q) => (
                            <li key={`new-${q.id}`} className="summary-item">
                                <span className="summary-tag">New</span>
                                <span className="summary-text">{q.question}</span>
                                <button
                                    type="button"
                                    className="remove-button"
                                    onClick={() => handleRemoveNewQuestion(q.id)}
                                    aria-label={`Remove ${q.question}`}
                                >
                                    ×
                                </button>
                            </li>
                        ))}
                        {bankQuestions.map((q) => (
                            <li key={`bank-${q.id}`} className="summary-item">
                                <span className="summary-tag summary-tag-bank">Bank</span>
                                <span className="summary-text">{q.text}</span>
                                <button
                                    type="button"
                                    className="remove-button"
                                    onClick={() => handleRemoveBankQuestion(q.id)}
                                    aria-label={`Remove ${q.text}`}
                                >
                                    ×
                                </button>
                            </li>
                        ))}
                    </ul>
                )}

                <button
                    type="button"
                    className="create-quiz-button"
                    onClick={handleCreateQuiz}
                    disabled={!canSubmit}
                >
                    Create Quiz
                </button>
            </div>
        </div>
    );
}