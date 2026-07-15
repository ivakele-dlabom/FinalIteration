import React, { useState } from "react";

type Bank={
    id:string;
    text:string;
};

const sampleQuestions: Bank[] = [
    { id: "1", text: "What is this animal?" },
    { id: "2", text: "How many different snakes..." },
    { id: "3", text: "What bird is this?" },
    { id: "4", text: "What is this animal?" },
];

export default function CreateQuizRightColumn() {
    const [search,setSearch] = useState<string>("");
    const [selected,setSelected] = useState<string[]>([]);
    const questions=sampleQuestions.filter((q) =>q.text.toLowerCase().includes(search.toLowerCase()));
    function handleChangeSearch(e: React.ChangeEvent<HTMLInputElement>) {
        const value=e.target.value;
        setSearch(value);
    }

    function handleAdd(){
        console.log("Adding:", selected)
    }

    function handleSelectQuestion(id: string) {
        if (selected.includes(id)){
            setSelected(selected.filter((selected)=>selected !== id));
        }else{
            setSelected([...selected,id]);
        }
    }

    return(
        <div className="select-bank-container">
            <h2 className="selection-bank-title">
                Select From Bank
            </h2>
            <div className="search">
                <input
                    type="text"
                    placeholder="Search"
                    value={search}
                    onChange={handleChangeSearch}
                />
            </div>
            <ul className="list">
                {questions.map((q)=>(
                       <li key={q.id} className="item">
                       <label>
                           <input
                               type="checkbox"
                               checked={selected.includes(q.id)}
                               onChange={()=>handleSelectQuestion(q.id)}
                           />
                           {q.text}
                       </label>
                       </li>
                       )
                   )
                }
            </ul>
            <button type="button" className="add-to-quiz-button" onClick={handleAdd}>
                {`+ Add (${selected.length}) to Quiz`}
            </button>
        </div>
    );
}
