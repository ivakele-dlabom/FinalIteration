
type Goal = {
    name: string
    numSeen: number
    total: number
}

const testingGoals = [
    {name: "Animal A",
     numSeen: 10,
     total: 20,},

    {name: "Animal B",
     numSeen: 10,
     total: 15,},

    {name: "Animal C",
     numSeen: 1,
     total: 5,}]

export default function GoalsList() {

    return (
        <div className="goal-block">
            <h2 className={"goals-title"}>Identification Goals</h2>
            {testingGoals.map((goal,index) => (
               <div key={index} className={"goal-item"}>
                   <span className = "goal-name">{goal.name}</span>
                   <span className = "goal-count">{goal.numSeen}/{goal.total}</span>
               </div>
            ))}
        </div>
    )
}