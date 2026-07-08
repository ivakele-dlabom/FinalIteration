import React, { useState } from "react";
// import css
type QuizType="casual" | "challenge";
// type Details={
//     title: string;
//     quizType:QuizType;
//     numberOfQuestions: string;
//     description:string;
//     openingDay:string;
//     closingDay:string;
// }

    export default function details() {
        const [title,setTitle]=useState<string>("");
        const [type,setType]=useState<QuizType>("casual");
        const [description,setDescription]=useState<string>("");
        const [openingDay,setOpening]=useState<string>("");
        const [closingDay,setClosing]=useState<string>("");
        //const [description,setDescription]=useState<string>(""); change to number of questions

        function handleChangeTitle(e: React.ChangeEvent<HTMLInputElement>){
            const value=e.target.value;
            setTitle(value);
        }
        function handleChangeType(e: React.ChangeEvent<HTMLInputElement>){
            const value=e.target.value as QuizType;
            setType(value);
        }
        function handleChangeDescription(e: React.ChangeEvent<HTMLTextAreaElement>){
            const value=e.target.value;
            setDescription(value);
        }
        function handleChangeOpeningDay(e: React.ChangeEvent<HTMLInputElement>){
            const value=e.target.value;
            setOpening(value);
        }
        function handleChangeClosingDay(e: React.ChangeEvent<HTMLInputElement>){
            const value=e.target.value;
            setClosing(value);
        }


    return(
        <div className="quizDetails">
            <h2 className="quizDetails-title">
                Quiz Details
            </h2>
            <label className="quiz-field">
                <span className="quiz-field-label">
                    Quiz Title
                </span>
                <input
                    type="text"
                    value={title}
                    onChange={handleChangeTitle}/>
            </label>
            <fieldset className="quiz-field">
                <legend className="quiz-field-label">
                    Quiz Type
                </legend>
                <label className="radio">
                    <input
                        type="radio"
                        name="quizType"
                        value="casual"
                        checked={type=="casual"}
                        onChange={handleChangeType}/>
                    Casual Quiz
                </label>
                <label className="radio">
                    <input
                        type="radio"
                        name="quizType"
                        value="challenge"
                        checked={type == "challenge"}
                        onChange={handleChangeType}/>
                    Challenge Quiz
                </label>
            </fieldset>
            <label className="quiz-field">
                <span className="quiz-field-label">
                    Number of Questions
                </span>
                <select>
                    {/*select how many questions should be in the quiz*/}
                </select>
            </label>
            <label className="quiz-field">
                <span className="quiz-field-label">
                    Description
                </span>
                <textarea
                    rows={4}
                    value={description}
                    onChange={handleChangeDescription}/>
            </label>
            <div className="dates">
                <label className="quiz-field">
                    <span className="quiz-field-label">Day of Opening</span>
                    <input
                        type="date"
                        value={openingDay}
                        onChange={handleChangeOpeningDay}
                    />
                </label>
                <label className="quiz-field">
                    <span className="quiz-field-label">Day of Closing</span>
                    <input
                        type="date"
                        value={closingDay}
                        onChange={handleChangeClosingDay}
                    />
                </label>
            </div>
        </div>
    );
}