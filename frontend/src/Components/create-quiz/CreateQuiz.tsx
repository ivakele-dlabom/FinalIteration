import React, { useState, useEffect } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";

import "./CreateQuiz.css";

const API_BASE = "http://localhost:8089";

type BankQuestion = {
    questionId: number;
    questionText: string;
    speciesId: number;
};

type NewQuestionDraft = {
    speciesId: number;
    questionText: string;
    correctAnswer: string;
    incorrectAnswers: string[];
    imageBase64?:string;
    imageType?:string;
};

type SpeciesOption = {
    speciesId: number;
    name: string;
    scientificName: string;
};

const MAX_IMAGE_BYTES=2*1024*1024;
const ALLOWED_IMAGE_TYPES=["image/jpeg", "image/png", "image/webp"];

function readAsBase64(file:File):Promise<string>{
    return new Promise((resolve,reject)=>{
        const reader=new FileReader();
        reader.onload=()=>resolve((reader.result as string).split(",")[1]);
        reader.onerror=()=>reject(new Error("Could not read image"));
        reader.readAsDataURL(file);
    });
}
function todayString(){
    const d=new Date();
    const month=String(d.getMonth()+1).padStart(2,"0");
    const day=String(d.getDate()).padStart(2,"0");
    return `${d.getFullYear()}-${month}-${day}`;
}
export default function CreateQuiz() {
    const navigate = useNavigate();


    const [title, setTitle] = useState("");
    const [quizType, setQuizType] = useState<"CASUAL" | "CHALLENGE">("CASUAL");
    const [numberOfQuestions, setNumberOfQuestions] = useState("");
    const [description, setDescription] = useState("");
    const [openingDate, setOpeningDate] = useState("");
    const [closingDate, setClosingDate] = useState("");


    const [newQuestionText, setNewQuestionText] = useState("");
    const [correctAnswer, setCorrectAnswer] = useState("");
    const [incorrectAnswers, setIncorrectAnswers] = useState(["", "", ""]);
    const [newSpeciesId, setNewSpeciesId] = useState("");
    const [draftQuestions, setDraftQuestions] = useState<NewQuestionDraft[]>([]);
    const [addedBankIds, setAddedBankIds] = useState<number[]>([]);

    const [speciesOptions, setSpeciesOptions] = useState<SpeciesOption[]>([]);


    const [bankSearch, setBankSearch] = useState("");
    const [bankQuestions, setBankQuestions] = useState<BankQuestion[]>([]);
    const [selectedBankIds, setSelectedBankIds] = useState<number[]>([]);

    const [error, setError] = useState("");

    const [imageFile, setImageFile] = useState<File |null>(null);
    const [imagePreview, setImagePreview] = useState<string |null>(null);
    const [imageInputKey, setImageInputKey] = useState(0);

    useEffect(() => {
        const token = localStorage.getItem("token");
        fetch(`${API_BASE}/api/questions/bank?search=${encodeURIComponent(bankSearch)}`, {
            headers: { Authorization: `Bearer ${token}` },
        })
            .then((res) => res.json())
            .then((data: BankQuestion[]) => setBankQuestions(data))
            .catch(() => setError("Could not load question bank"));
    }, [bankSearch]);

    useEffect(() => {
        const token = localStorage.getItem("token");
        fetch(`${API_BASE}/api/species/search-list`, {
            headers: { Authorization: `Bearer ${token}` },
        })
            .then((res) => res.json())
            .then((data: SpeciesOption[]) => setSpeciesOptions(data))
            .catch(() => setError("Could not load species list"));
    }, []);

    function toggleBankSelection(id: number) {
        setSelectedBankIds((prev) =>
            prev.includes(id) ? prev.filter((qid) => qid !== id) : [...prev, id]
        );
    }
    function handleAddBankQuestions() {
        if (selectedBankIds.length === 0) {
            setError("Please check at least one question to add");
            return;
        }
        setAddedBankIds((prev) => [...new Set([...prev, ...selectedBankIds])]);
        setSelectedBankIds([]);
    }

    // function handleSaveNewQuestion() {
    //     if (!newSpeciesId || !newQuestionText.trim() || !correctAnswer.trim() ||
    //         incorrectAnswers.some((a) => !a.trim())) {
    //         setError("Please fill in all question fields before saving");
    //         return;
    //     }
    //     setDraftQuestions((prev) => [
    //         ...prev,
    //         {
    //             speciesId: Number(newSpeciesId),
    //             questionText: newQuestionText,
    //             correctAnswer,
    //             incorrectAnswers: [...incorrectAnswers],
    //         },
    //     ]);
    //     handleClearNewQuestion();
    // }

    function handleClearNewQuestion() {
        setNewQuestionText("");
        setCorrectAnswer("");
        setIncorrectAnswers(["", "", ""]);
        setNewSpeciesId("");
        setImageFile(null);
        setImagePreview(null);
        setImageInputKey((k)=>k+1);
    }
    function handleImageChange(e:React.ChangeEvent<HTMLInputElement>){
        const file=e.target.files?.[0];
        if (!file)return;
        if (!ALLOWED_IMAGE_TYPES.includes(file.type)){
            setError("Image must be a JPG, PNG or WEBP");
            e.target.value="";
            return;
        }
        if (file.size>MAX_IMAGE_BYTES){
            setError("Image must be 2MB or smaller");
            e.target.value="";
            return;
        }
        setError("");
        setImageFile(file);
        setImagePreview(URL.createObjectURL(file));
    }

    async function handleSaveNewQuestion(){
        if (!newSpeciesId || !newQuestionText.trim() || !correctAnswer.trim() || incorrectAnswers.some((a) => !a.trim())) {
            setError("Please fill in all question fields before saving");
            return;
        }

        let imageBase64:string | undefined;
        let imageType:string|undefined;
        if (imageFile){
            imageBase64=await readAsBase64(imageFile);
            imageType = imageFile.type;
        }

        setDraftQuestions((prev)=>[
            ...prev,{
                speciesId: Number(newSpeciesId),
                questionText: newQuestionText,
                correctAnswer,
                incorrectAnswers: [...incorrectAnswers],
                imageBase64,
                imageType,
            },
        ]);
        handleClearNewQuestion();
    }

    async function handlePublish(e: FormEvent) {
        e.preventDefault();
        setError("");

        if (!title.trim()) {
            setError("Please enter a quiz title");
            return;
        }
        if (!openingDate || !closingDate) {
            setError("Please select both opening and closing dates");
            return;
        }

        if (openingDate<todayString() || closingDate<todayString()){
            setError("Opening and closing dates cannot be in the past");
            return;
        }
        if (closingDate<openingDate){
            setError("The closing date cannot be before the opening date");
            return;
        }
        if (draftQuestions.length === 0 &&addedBankIds.length === 0) {
            setError("Please add at least one question");
            return;
        }

        const token = localStorage.getItem("token");

        try {
            const res = await fetch(`${API_BASE}/api/quizzes`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    title,
                    type: quizType,
                    description,
                    numberOfQuestions: numberOfQuestions ? Number(numberOfQuestions) : null,
                    openingDate: `${openingDate}T00:00:00`,
                    closingDate: `${closingDate}T23:59:59`,
                    newQuestions: draftQuestions,
                    existingQuestionIds: addedBankIds,
                }),
            });

            if (!res.ok) throw new Error(`Status ${res.status}`);

            navigate("/admin");
        } catch (err) {
            setError("Something went wrong publishing the quiz");
        }
    }

    return (
        <div className="create-quiz-page">
            <button className="back-button" onClick={() => navigate("/admin")}>←</button>

            <form onSubmit={handlePublish} className="create-quiz-grid">

                <div className="quiz-panel">
                    <h2 className="panel-title">Quiz Details</h2>

                    <label className="quiz-field">
                        <span>Quiz Title</span>
                        <input value={title} onChange={(e) => setTitle(e.target.value)} />
                    </label>

                    <div className="quiz-field">
                        <span>Quiz Type</span>
                        <label className="radio-row">
                            <input
                                type="radio"
                                checked={quizType === "CASUAL"}
                                onChange={() => setQuizType("CASUAL")}
                            />
                            Casual Quiz
                        </label>
                        <label className="radio-row">
                            <input
                                type="radio"
                                checked={quizType === "CHALLENGE"}
                                onChange={() => setQuizType("CHALLENGE")}
                            />
                            Challenge Quiz
                        </label>
                    </div>

                    <label className="quiz-field">
                        <span>Number of Questions</span>
                        <input
                            type="number"
                            min={1}
                            value={numberOfQuestions}
                            onChange={(e) => setNumberOfQuestions(e.target.value)}
                        />
                    </label>

                    <label className="quiz-field">
                        <span>Description</span>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            rows={4}
                        />
                    </label>

                    <div className="date-row">
                        <label className="quiz-field">
                            <span>Day of Opening</span>
                            <input
                                type="date"
                                min={todayString()}
                                value={openingDate}
                                onChange={(e) => {setOpeningDate(e.target.value);
                                if (closingDate && e.target.value > closingDate) setClosingDate("");
                            }}
                            />
                        </label>
                        <label className="quiz-field">
                            <span>Day of Closing</span>
                            <input
                                type="date"
                                min={openingDate || todayString()}
                                value={closingDate}
                                onChange={(e) => setClosingDate(e.target.value)}
                            />
                        </label>
                    </div>
                </div>

                <div className="quiz-panel">
                    <h2 className="panel-title">Create New Question</h2>

                    <label className="quiz-field-species">
                        {/*<span className="quiz-field">Species</span>*/}
                        <select
                            value={newSpeciesId}
                            onChange={(e) => setNewSpeciesId(e.target.value)}
                        >
                            <option value="" disabled>Select a species</option>
                            {speciesOptions.map((s) => (
                                <option key={s.speciesId} value={s.speciesId}>
                                    {s.name} ({s.scientificName})
                                </option>
                            ))}
                        </select>
                    </label>

                    <label className="quiz-field">
                        <span>Enter new question</span>
                        <input
                            value={newQuestionText}
                            onChange={(e) => setNewQuestionText(e.target.value)}
                        />
                    </label>
                    <label className="quiz-field">
                        <span>Image (optional)</span>
                        <input
                            key={imageInputKey}
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            onChange={handleImageChange}
                        />
                    </label>
                    {imagePreview && <img src={imagePreview} alt="Preview" className="question-image-preview" />}

                    <label className="quiz-field">
                        <span>Enter the correct answer</span>
                        <input
                            value={correctAnswer}
                            onChange={(e) => setCorrectAnswer(e.target.value)}
                        />
                    </label>

                    <label className="quiz-field">
                        <span>Enter three incorrect answers</span>
                        {incorrectAnswers.map((val, i) => (
                            <input
                                key={i}
                                value={val}
                                onChange={(e) => {
                                    const copy = [...incorrectAnswers];
                                    copy[i] = e.target.value;
                                    setIncorrectAnswers(copy);
                                }}
                            />
                        ))}
                    </label>

                    <div className="button-row">
                        <button type="button" onClick={handleSaveNewQuestion} className="save-button">
                            Save
                        </button>
                        <button type="button" onClick={handleClearNewQuestion} className="clear-button">
                            Clear
                        </button>
                    </div>

                    {draftQuestions.length > 0 && (
                        <p className="draft-count">{draftQuestions.length} new question(s) added</p>
                    )}
                </div>


                <div className="quiz-panel">
                    <h2 className="panel-title">Select From Bank</h2>

                    <input
                        className="bank-search"
                        placeholder="Search"
                        value={bankSearch}
                        onChange={(e) => setBankSearch(e.target.value)}
                    />

                    <div className="bank-list">
                        {bankQuestions.map((q) => (
                            <label key={q.questionId} className="bank-item">
                                <input
                                    type="checkbox"
                                    checked={selectedBankIds.includes(q.questionId)}
                                    onChange={() => toggleBankSelection(q.questionId)}
                                />
                                {q.questionText}
                            </label>
                        ))}
                    </div>

                    <button
                        type="button"
                        className="bank-add-count"
                        onClick={handleAddBankQuestions}
                    >
                        + Add ({selectedBankIds.length}) to quiz
                    </button>
                    {addedBankIds.length > 0 && (
                        <p className="draft-count">{addedBankIds.length} question(s) from bank added</p>
                    )}
                </div>
            </form>

            {error && <p className="quiz-error">{error}</p>}

            <button onClick={handlePublish} className="publish-button">
                Publish Quiz
            </button>
        </div>
    );
}