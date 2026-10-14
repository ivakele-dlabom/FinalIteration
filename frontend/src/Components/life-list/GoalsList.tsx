import {useEffect, useState} from "react";

type GoalProgress={
    goalId:number;
    goalName:string;
    goalDescription:string;
    current:number;
    total:number;
};

export default function GoalsList() {
    const [goals,setGoals]=useState<GoalProgress[]>([]);
    const [loading,setLoading]=useState<Boolean>(true);
    const [error,setError]=useState<String>("");

    useEffect(() => {
        async function getGoals(){
          try{
              const token = localStorage.getItem("token");
              const response = await fetch("http://localhost:8089/api/goals",{
                  headers: {Authorization:`Bearer ${token}`},
              });

              if(!response.ok){
                  throw new Error("Failure fetching goals");
              }

              const data:GoalProgress[]=await response.json();
              setGoals(data);
          }
        catch (e){
            setError("Could not load goals");
        }finally{
            setLoading(false)}
        }

        getGoals();
    }, []);

    return (
        <div className="goal-block">
            <h2 className={"goals-title"}>Identification Goals</h2>
            {loading &&<p className={"goal-loading"}>Loading...</p>}
            {!loading && error &&<p className={"goal-error"}>{error}</p>}
            {!loading && !error &&goals.length===0 &&<p className={"no-goals"}>No goals in progress</p>}
            {!loading && !error && goals.length>0 &&(
                <ul className="goal-list">
                    {goals.map((goal)=>(
                        <li className="goal-item" key={goal.goalId}>
                            <span className="goal-name">{goal.goalName}</span>
                            <span className="goal-count">{goal.current}/{goal.total}</span>

                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}