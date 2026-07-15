import React, { useState } from "react";
//import css

type Question={
     question: string;
     correct:string;
     incorrectAnswers: string[];
     };

export default function CreateQuizMiddleColumn() {
    const [question,setQuestion] = useState<string>("");
    const [correct,setCorrect] = useState<string>("");
    const [incorrectAnswer1,setIncorrectAnswer1] = useState<string>("");
    const [incorrectAnswer2,setIncorrectAnswer2] = useState<string>("");
    const [incorrectAnswer3,setIncorrectAnswer3] = useState<string>("");

    function handleChangeQuestion(e: React.ChangeEvent<HTMLInputElement>){
        const value = e.target.value;
        setQuestion(value);
    }

    function handleChangeCorrect(e: React.ChangeEvent<HTMLInputElement>){
        const value = e.target.value;
        setCorrect(value);
    }

    function handleClear(){
        setQuestion("");
        setCorrect("");
        setIncorrectAnswer1("");
        setIncorrectAnswer2("");
        setIncorrectAnswer3("");
    }

    function handleSave(e: React.FormEvent){
        e.preventDefault();
        const newQ:Question={
            question,
            correct,
            incorrectAnswers:[incorrectAnswer1,incorrectAnswer2,incorrectAnswer3],
        };
        console.log("saved: ",newQ);
    }

    function handleChangeIncorrect1(e: React.ChangeEvent<HTMLInputElement>) {
        const value = e.target.value;
        setIncorrectAnswer1(value);
    }

    function handleChangeIncorrect2(e: React.ChangeEvent<HTMLInputElement>) {
        const value = e.target.value;
        setIncorrectAnswer2(value);
    }

    function handleChangeIncorrect3(e: React.ChangeEvent<HTMLInputElement>) {
        const value = e.target.value;
        setIncorrectAnswer3(value);
    }

    return(
        <div className="createQuestion">
            <h2 className="createQuestionTitle">
                Create New Question
            </h2>
            <form onSubmit={handleSave}>
                <label className="quiz-field">
                    <span className="quiz-field-label">
                        Enter new question
                    </span>
                    <input
                        type="text"
                        value={question}
                        onChange={handleChangeQuestion}
                    />
                </label>
                <label className="quiz-field">
                    <span className="quiz-field-label">
                        Enter the correct answer
                    </span>
                    <input
                        type="text"
                        value={correct}
                        onChange={handleChangeCorrect}
                    />
                </label>
                <label className="quiz-field">
                    <span className="quiz-field-label">
                        Enter three incorrect answers
                    </span>
                    <input
                        type="text"
                        value={incorrectAnswer1}
                        onChange={handleChangeIncorrect1}
                    />
                </label>
                <label className="quiz-field">
                    <input
                        type="text"
                        value={incorrectAnswer2}
                        onChange={handleChangeIncorrect2}
                    />
                </label>
                <label className="quiz-field">
                    <input
                        type="text"
                        value={incorrectAnswer3}
                        onChange={handleChangeIncorrect3}
                    />
                </label>
                <div className="buttons">
                    <button type="submit" className="save-button">
                        Save
                    </button>
                    <button type="button" className="clear-button" onClick={handleClear}>
                        Clear
                    </button>
                </div>
            </form>
        </div>
    );
}