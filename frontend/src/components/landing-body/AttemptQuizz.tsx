import "./AttemptQuizz.css";

type QuizKind = "challenge" | "casual";

type AttemptQuizzProps = {
    quizType: QuizKind;
    onClose: () => void;
    onStart: () => void;
};

const quizContent = {
    challenge: {
        title: "Challenge Quiz",
        tagline: "Step into the wild and prove your knowledge.",
        description: "Take on this month's challenge, earn badges, and climb the leaderboard.",
        icon: "🏆",
    },
    casual: {
        title: "Casual Quiz",
        tagline: "Learn at your own pace and explore the wild around you",
        description: "Take this relaxed quiz to learn more about the amazing wildlife found on the Nelson Mandela University Nature Reserve.",
        icon: "💡",
    },
};

export const AttemptQuizz = ({ quizType, onClose, onStart }: AttemptQuizzProps) => {
    const content = quizContent[quizType];

    return (
        <div className="overlay">
            <div className="attempt-quizz">
                <button
                    type="button"
                    className="close-button"
                    onClick={onClose}
                    aria-label="Close"
                >
                    ✕
                </button>

                <h2 className="title">{content.title}</h2>
                <p className="tagline">{content.tagline}</p>

                <div className="icon">{content.icon}</div>

                <p className="description">{content.description}</p>

                <button type="button" className="start-quiz-button" onClick={onStart}>
                    Start Quiz
                </button>
            </div>
        </div>
    );
};
