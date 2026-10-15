import { useEffect, useState } from "react";
import "./Quizzes.css"
import {useNavigate} from "react-router-dom";

const API_BASE="http://localhost:8089";

type GoalProgress={
    goalId:number;
    goalName:string;
    goalDescription:string;
    current:number;
    total:number;
};

export const IdentificationGoals = () => {
    const navigate=useNavigate();
    const [goals,setGoals]=useState<GoalProgress[]>([]);
    const [loading,setLoading]=useState<Boolean>(true);
    const [error,setError]=useState<String>("");


    useEffect(() => {
        async function getGoals(){
            try{
                const token=localStorage.getItem("token");
                const res=await fetch(`${API_BASE}/api/goals`, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                if (!res.ok){
                    throw new Error("Error");
                }
                const data:GoalProgress[]=await res.json();
                setGoals(data);
            }catch (e){
                setError("Could not load goals");
            }finally{
                setLoading(false)
            }
        }
        getGoals();
    }, []);

    const topGoals=[...goals].filter((goal)=>goal.current<goal.total)
        .sort((a,b)=>b.current/b.total - a.current/a.total)
        .slice(0,3);

    return (
        <section className="progress-section shimmer">
            <div className="progress-heading-row">
            <h2 className="progress-heading">Identification Goals</h2>
                <button type="button" className="progress-add-btn" onClick={()=>navigate("/new-goal")} aria-label="Set new identification goal">
                    +
                </button>
            </div>
            <hr className="divider"/>
            {loading &&<p>Loading...</p>}
            {!loading && error &&<p>{error}</p>}
            {!loading && !error &&topGoals.length===0 &&<p className={"goal-label"}>No goals in progress</p>}
            {!loading && !error && topGoals.length>0 &&(
                <ul className="goal-list">
                    {topGoals.map((goal)=>(
                        <li className="goal-row" key={goal.goalId}>
                            <span className="goal-label">{goal.goalName}</span>
                            <span className="goal-value">{goal.current}/{goal.total}</span>

                        </li>
                    ))}
                </ul>
            )}
        </section>
    )
}
