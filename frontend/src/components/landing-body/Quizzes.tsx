import { useEffect, useState } from 'react'
import "./Quizzes.css";
import { AttemptQuizz } from "./AttemptQuizz";

export const Quizzes = () => {
    const [chalengeQuizLink, setChalengeQuizLink] = useState("");
    const [activeQuizModal, setActiveQuizModal] = useState<"challenge" | "casual" | null>(null);

    function handleStartQuiz() {
        console.log(`Starting ${activeQuizModal} quiz`);
        // navigate to the actual quiz-taking page
        setActiveQuizModal(null);
    }

    useEffect(() => {
        async function fetchChallengeQuizLink() {
            const chalengeQuizLinkResponce = await fetch("https://jsonplaceholder.typicode.com/users");
            const content = await chalengeQuizLinkResponce.json();
            setChalengeQuizLink(content);
        }

        fetchChallengeQuizLink();
    }, [])


    return (
        <div className={"quizzes-div"}>
            <h2>Quizzes</h2>
            <hr className="divider"/>
            <div className={"challenge-quiz-actions"}>
                <div className={"quizzes-link-left-section"}>
                    <span className={"challenge-quiz-span"}>Challenge quiz</span>
                    <span className={"challenge-quiz-span"}>Complete for badges</span>
                </div>
                <button
                    className={"attempt-btn"}
                    onClick={() => setActiveQuizModal("challenge")}
                    disabled={!chalengeQuizLink}
                >
                    Attempt
                </button>
            </div>
            <hr className="divider"/>
            <div className={"challenge-quiz-actions"}>
                <div className={"quizzes-link-left-section"}>
                    <span className={"challenge-quiz-span"}>Casual quiz</span>
                    <span className={"challenge-quiz-span"}>practice and learn daily</span>
                </div>
                <button className={"attempt-btn"} onClick={() => setActiveQuizModal("casual")}>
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