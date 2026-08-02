import { useState, useEffect } from "react";
import "./QuizTakingPage.css";

type QuizQuestion = {
    id: string;
    imageUrl: string;
    questionText: string;
    options: string[];
};

type QuizTakingPageProps = {
    quizType: "challenge" | "casual";
    onExit: () => void;
};

export default function QuizTakingPage({ quizType, onExit }: QuizTakingPageProps) {
    const [questions, setQuestions] = useState<QuizQuestion[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>("");

    const [currentIndex, setCurrentIndex] = useState<number>(0);
    const [answers, setAnswers] = useState<Record<string, string>>({});
    const [isPanelOpen, setIsPanelOpen] = useState<boolean>(false);

    useEffect(() => {
        fetchQuizQuestions();
    }, []);

    async function fetchQuizQuestions() {
        setIsLoading(true);
        setError("");
        try {
            // replace with your real backend endpoint, e.g.:
            // const response = await fetch(`http://localhost:8080/api/quizzes/${quizType}`);
            const response = await fetch(`/api/quizzes/${quizType}`);
            if (!response.ok) {
                throw new Error("Failed to load quiz");
            }
            const data: QuizQuestion[] = await response.json();
            setQuestions(data);
        } catch (e) {
            setError("Couldn't load this quiz. Please try again later.");
        } finally {
            setIsLoading(false);
        }
    }

    function handleSelectAnswer(option: string) {
        const currentQuestion = questions[currentIndex];
        setAnswers((prev) => ({ ...prev, [currentQuestion.id]: option }));
    }

    function handlePrev() {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
        }
    }

    function handleNext() {
        if (currentIndex < questions.length - 1) {
            setCurrentIndex(currentIndex + 1);
        }
    }

    function handleTogglePanel() {
        setIsPanelOpen(!isPanelOpen);
    }

    function handleJumpToQuestion(index: number) {
        setCurrentIndex(index);
        setIsPanelOpen(false);
    }

    function handleSubmitQuiz() {
        console.log(`Submitting ${quizType} quiz:`, answers);
        // send answers to backend, e.g.:
        // await fetch(`/api/quizzes/${quizType}/submit`, { method: "POST", body: JSON.stringify(answers) });
        onExit();
    }

    if (isLoading) {
        return (
            <div className="quiz-taking-page quiz-taking-page--status">
                <p>Loading quiz...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="quiz-taking-page quiz-taking-page--status">
                <p>{error}</p>
                <button type="button" className="quiz-nav-btn" onClick={onExit}>
                    Back to dashboard
                </button>
            </div>
        );
    }

    if (questions.length === 0) {
        return (
            <div className="quiz-taking-page quiz-taking-page--status">
                <p>No questions available for this quiz yet.</p>
                <button type="button" className="quiz-nav-btn" onClick={onExit}>
                    Back to dashboard
                </button>
            </div>
        );
    }

    const currentQuestion = questions[currentIndex];

    return (
        <div className="quiz-taking-page">
            <div className="quiz-taking-body">
                <div className="quiz-image-section">
                    <img
                        src={currentQuestion.imageUrl}
                        alt="Animal to identify"
                        className="quiz-animal-image"
                    />
                </div>

                <div className="quiz-question-section">
                    <h2 className="quiz-question-text">{currentQuestion.questionText}</h2>

                    <div className="quiz-options">
                        {currentQuestion.options.map((option, index) => {
                            const letter = String.fromCharCode(65 + index);
                            const isSelected = answers[currentQuestion.id] === option;
                            return (
                                <button
                                    key={option}
                                    type="button"
                                    className={`quiz-option ${isSelected ? "quiz-option--selected" : ""}`}
                                    onClick={() => handleSelectAnswer(option)}
                                >
                                    {letter}. {option}
                                </button>
                            );
                        })}
                    </div>

                    <div className="quiz-nav-buttons">
                        <button type="button" className="quiz-nav-btn" onClick={handlePrev}>
                            Prev
                        </button>
                        <button type="button" className="quiz-nav-btn" onClick={handleNext}>
                            Next
                        </button>
                    </div>
                </div>
            </div>

            <button
                type="button"
                className="quiz-panel-toggle"
                onClick={handleTogglePanel}
                aria-label="Show all questions"
            >
                ☰
            </button>

            {isPanelOpen && (
                <div className="quiz-question-panel">
                    <button
                        type="button"
                        className="quiz-panel-close"
                        onClick={handleTogglePanel}
                        aria-label="Close"
                    >
                        ✕
                    </button>

                    <div className="quiz-question-list">
                        {questions.map((q, index) => (
                            <button
                                key={q.id}
                                type="button"
                                className={`quiz-question-list-item ${answers[q.id] ? "quiz-question-list-item--answered" : ""}`}
                                onClick={() => handleJumpToQuestion(index)}
                            >
                                Question {index + 1}
                            </button>
                        ))}
                    </div>

                    <button type="button" className="quiz-submit-btn" onClick={handleSubmitQuiz}>
                        Submit Quiz
                    </button>
                </div>
            )}
        </div>
    );
}