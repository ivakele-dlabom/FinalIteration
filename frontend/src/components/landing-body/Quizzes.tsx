import { useEffect, useState } from 'react'
import "./Quizzes.css";
import { AttemptQuizz } from "./AttemptQuizz";
import { useNavigate } from "react-router-dom";
const API_BASE = "http://localhost:8089";

export const Quizzes = () => {
    const [challengeQuizId, setChallengeQuizId] = useState<number | null>(null);
    const [casualQuizId, setCasualQuizId] = useState<number | null>(null);
    const [activeQuizModal, setActiveQuizModal] = useState<"challenge" | "casual" | null>(null);
    const navigate = useNavigate();
    const [challengeAttempted,setChallengeAttempted]=useState(false);

    function handleStartQuiz() {
        const quizId = activeQuizModal === "challenge" ? challengeQuizId : casualQuizId;
        setActiveQuizModal(null);
        if (quizId != null) {
            navigate(`/quiz/${quizId}`);
        }
    }

    useEffect(() => {
        async function fetchOpenQuizzes() {
            const token = localStorage.getItem("token");
            try {
                const [challengeRes, casualRes] = await Promise.all([
                    fetch(`${API_BASE}/api/quizzes/CHALLENGE`, {
                        headers: { Authorization: `Bearer ${token}` },
                    }),
                    fetch(`${API_BASE}/api/quizzes/CASUAL`, {
                        headers: { Authorization: `Bearer ${token}` },
                    }),
                ]);
                const challengeData = await challengeRes.json();
                const casualData = await casualRes.json();

                const challengeId=challengeData[0]?.id ?? null;
                setChallengeQuizId(challengeId);
                if (challengeId!=null){
                    const attemptedRes=await fetch(`${API_BASE}/api/quizzes/${challengeId}/attempted`,{
                        headers: { Authorization: `Bearer ${token}` },
                    });
                    setChallengeAttempted(attemptedRes.ok?await attemptedRes.json():false);
                }
                setCasualQuizId(casualData[0]?.id ?? null);
            } catch {

            }
        }
        fetchOpenQuizzes();
    }, []);


    return (
        <div className={"quizzes-div"}>
            <h2 className="quizzes-heading">Quizzes</h2>
            <hr className="divider"/>
            <div className={"challenge-quiz-actions"}>
                <div className={"quizzes-link-left-section"}>
                    <span className={"challenge-quiz-span"}>Challenge quiz</span>
                    <span className={"challenge-quiz-span"}>Compete for badges</span>
                </div>
                <button
                    className={"attempt-btn"}
                    onClick={() => setActiveQuizModal("challenge")}
                    disabled={challengeQuizId == null || challengeAttempted}
                >
                    {challengeAttempted ? "Completed" : "Attempt"}
                </button>
            </div>
            <hr className="divider"/>
            <div className={"challenge-quiz-actions"}>
                <div className={"quizzes-link-left-section"}>
                    <span className={"challenge-quiz-span"}>Casual quiz</span>
                    <span className={"challenge-quiz-span"}>practice and learn daily</span>
                </div>
                <button
                    className={"attempt-btn"}
                    onClick={() => setActiveQuizModal("casual")}
                    disabled={casualQuizId == null}
                >
                    Attempt
                </button>
            </div>
            <hr className="divider"/>

            {activeQuizModal && (
                <AttemptQuizz
                    quizType={activeQuizModal}
                    onClose={() => setActiveQuizModal(null)}
                    onStart={handleStartQuiz}
                />
            )}
        </div>
    );
}