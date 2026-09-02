import { useState, useEffect } from "react";
import "./QuizTakingPage.css";
import { useParams, useNavigate } from "react-router-dom";

type QuizOption = {
    optionId: number;
    optionText: string;
    isCorrect: boolean;
};

type QuizQuestion = {
    questionId: number;
    questionText: string;
    speciesId: number;
    options: QuizOption[];
};

const API_BASE = "http://localhost:8089";

export default function QuizTakingPage() {
    const { quizId } = useParams<{ quizId: string }>();
    const navigate = useNavigate();
    const [questions, setQuestions] = useState<QuizQuestion[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>("");

    const [currentIndex, setCurrentIndex] = useState<number>(0);
    const [answers, setAnswers] = useState<Record<number, number>>({});
    const [isPanelOpen, setIsPanelOpen] = useState<boolean>(false);

    useEffect(() => {
        fetchQuizQuestions();
    }, [quizId]);

    async function fetchQuizQuestions() {
        setIsLoading(true);
        setError("");
        try {
            const token = localStorage.getItem("token");
            const response = await fetch(`${API_BASE}/api/quizzes/${quizId}/questions`, {
                headers: { Authorization: `Bearer ${token}` },
            });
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

    function handleSelectAnswer(optionId: number) {
        const currentQuestion = questions[currentIndex];
        setAnswers((prev) => ({ ...prev, [currentQuestion.questionId]: optionId }));
    }

    function handlePrev() {
        if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
    }

    function handleNext() {
        if (currentIndex < questions.length - 1) setCurrentIndex(currentIndex + 1);
    }

    function handleTogglePanel() {
        setIsPanelOpen(!isPanelOpen);
    }

    function handleJumpToQuestion(index: number) {
        setCurrentIndex(index);
        setIsPanelOpen(false);
    }

    async function handleSubmitQuiz() {
        try{
            const token=localStorage.getItem("token");
            const response=await fetch(`${API_BASE}/api/quizzes/${quizId}/submit`,{
                method:"POST",
                headers:{
                    "Content-Type":"application/json",
                    Authorization:`Bearer ${token}`,

                },
                body:JSON.stringify({answers}),
            });
            if (!response.ok){
                throw new Error("Failed to submit quiz");
            }
            const result=await response.json();
            alert(`You scored ${result.resultPercentage}% (${result.correctAnswers}/${result.totalQuestions} correct)`);
            navigate("/home");
        }catch (e) {
            console.error(e);
            alert("Something went wrong while submitting your quiz.");
        }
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
                <button type="button" className="quiz-nav-btn" onClick={() => navigate("/home")}>
                    Back to dashboard
                </button>
            </div>
        );
    }

    if (questions.length === 0) {
        return (
            <div className="quiz-taking-page quiz-taking-page--status">
                <p>No questions available for this quiz yet.</p>
                <button type="button" className="quiz-nav-btn" onClick={() => navigate("/home")}>
                    Back to dashboard
                </button>
            </div>
        );
    }

    const currentQuestion = questions[currentIndex];

    return (
        <div className="quiz-taking-page">
            <div className="quiz-taking-body">
                <div className="quiz-question-section">
                    <h2 className="quiz-question-text">{currentQuestion.questionText}</h2>

                    <div className="quiz-options">
                        {currentQuestion.options.map((option, index) => {
                            const letter = String.fromCharCode(65 + index);
                            const isSelected = answers[currentQuestion.questionId] === option.optionId;
                            return (
                                <button
                                    key={option.optionId}
                                    type="button"
                                    className={`quiz-option ${isSelected ? "quiz-option--selected" : ""}`}
                                    onClick={() => handleSelectAnswer(option.optionId)}
                                >
                                    {letter}. {option.optionText}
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
                                key={q.questionId}
                                type="button"
                                className={`quiz-question-list-item ${
                                    answers[q.questionId] ? "quiz-question-list-item--answered" : ""
                                }`}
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