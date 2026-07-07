import React, {useEffect, useState} from 'react'
import "./Quizzes.css";
export const Quizzes = () => {
    const [chalengeQuizLink, setChalengeQuizLink] = useState("");
    const [casualQuizLink, setCasualQuizLink] = useState("");

    const navigateToAttempQuizz = () => {
        // Change context
        // App knows to display the attemp quizz ui


        //
    }

    useEffect(() => {

        async function fetchChallengeQuizLink() {
            const chalengeQuizLinkResponce =  await fetch("https://jsonplaceholder.typicode.com/users");
            const content = await chalengeQuizLinkResponce.json();
            setCasualQuizLink(content);
        }
    })


    return (
        <div className={"quizzes-div"}>
            <h2>Quizzes</h2>
            <hr className="divider"/>
            <div className={"challenge-quiz-actions"}>
                <div className={"quizzes-link-left-section"}>
                    <span className={"challenge-quiz-span"}>Challenge quiz</span>
                    <span className={"challenge-quiz-span"}>Complete for badges</span>
                </div>
                <button className={"attempt-btn"}>Attempt</button>
            </div>
            <hr className="divider"/>
            <div className={"challenge-quiz-actions"}>
                <div className={"quizzes-link-left-section"}>
                    <span className={"challenge-quiz-span"}>Casual quiz</span>
                    <span className={"challenge-quiz-span"}>practice and learn daily</span>
                </div>
                <button className={"attempt-btn"}>Attempt</button>
            </div>
            <hr className="divider"/>
        </div>
    )
}
