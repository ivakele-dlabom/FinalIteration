import "./MiddleLandingSectionBottom.css"
export default function MiddleLandingSectionBottom(){
    const activities = [{title: "Grysbok Trail hike", visibility: "private", date: "11 April", time: "11:00"}, {title: "Bird Watching", visibility: "public", date: "24 April", time: "14:00" }];
    // activities needs to be linked to the users activities? just added examples to see if it works fine
    return(
        <div className = {"middle-landing-section-bottom"}>
            <h2>Your Upcoming Activities</h2>
            <ul>
                {activities.map((activity, index)=>(
                    <li key = {index}>
                        <div> {activity.title} · {activity.visibility}</div>
                        <div> {activity.date} - {activity.time}</div>
                        <button onClick={() => console.log(`Viewing activity ${activity.title}`)}>View</button>
                    </li>
                ))}
            </ul>
        </div>
    )
}