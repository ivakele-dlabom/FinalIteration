
import type { QuizDetails } from "./Types.ts";

type Props = {
    details: QuizDetails;
    onChange: (details: QuizDetails) => void;
};

export default function CreateQuizLeftColumn({ details, onChange }: Props) {
    function update<K extends keyof QuizDetails>(key: K, value: QuizDetails[K]) {
        onChange({ ...details, [key]: value });
    }

    return (
        <div className="quizDetails">
            <h2 className="quizDetails-title">Quiz Details</h2>

            <label className="quiz-field">
                <span className="quiz-field-label">Quiz Title</span>
                <input
                    type="text"
                    value={details.title}
                    onChange={(e) => update("title", e.target.value)}
                    placeholder="e.g. Snakes of the Eastern Cape"
                />
            </label>

            <fieldset className="quiz-field">
                <legend className="quiz-field-label">Quiz Type</legend>
                <label className="radio">
                    <input
                        type="radio"
                        name="quizType"
                        value="casual"
                        checked={details.quizType === "casual"}
                        onChange={() => update("quizType", "casual")}
                    />
                    Casual Quiz
                </label>
                <label className="radio">
                    <input
                        type="radio"
                        name="quizType"
                        value="challenge"
                        checked={details.quizType === "challenge"}
                        onChange={() => update("quizType", "challenge")}
                    />
                    Challenge Quiz
                </label>
            </fieldset>

            <label className="quiz-field">
                <span className="quiz-field-label">Number of Questions</span>
                <select
                    value={details.numberOfQuestions}
                    onChange={(e) => update("numberOfQuestions", e.target.value)}
                >
                    <option value=""></option>
                    <option value="10">10</option>
                    <option value="15">15</option>
                    <option value="20">20</option>
                </select>
            </label>

            <label className="quiz-field">
                <span className="quiz-field-label">Description</span>
                <textarea
                    rows={4}
                    value={details.description}
                    onChange={(e) => update("description", e.target.value)}
                />
            </label>

            <div className="dates">
                <label className="quiz-field">
                    <span className="quiz-field-label">Day of Opening</span>
                    <input
                        type="date"
                        value={details.openingDay}
                        onChange={(e) => update("openingDay", e.target.value)}
                    />
                </label>
                <label className="quiz-field">
                    <span className="quiz-field-label">Day of Closing</span>
                    <input
                        type="date"
                        value={details.closingDay}
                        onChange={(e) => update("closingDay", e.target.value)}
                    />
                </label>
            </div>
        </div>
    );
}