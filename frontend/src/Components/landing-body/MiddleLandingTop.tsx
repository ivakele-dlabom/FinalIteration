//create css file then import it
import "./MiddleLandingTop.css"

type Sighting = {
    id: string;
    animal: string;
    date: string;
    location: string;
};
type Username={
    username?:string;
}
const examples: Sighting[]=[
    {id:"1", animal:"Puff addar", date:"3 April", location:"North Campus"},
    {id:"2", animal:"Blue duiker", date:"27 March", location:"Grysbok trail"},
    {id:"3", animal:"Monkey", date:"12 March", location:"South Campus"}
]

export default function MiddleLandingTop({username="username"}:Username){
    return(
        <div className="middle-landing-top">
            <h1 className="message">
                Welcome back, {username}!</h1>
                <section className="recent-sightings-container">
                    <h2 className="title">
                        Recent Sightings
                    </h2>

                    <ul className="sighting-list">
                        {examples.map((sighting)=>(
                        <li key={sighting.id} className="sihting-row">
                            <p className="sighting-row__animal">{sighting.animal}</p>
                            <p className="sighting-row__details">
                                {sighting.date} · {sighting.location}
                            </p>
                        </li>
                        ))}
                    </ul>
                </section>


        </div>
    );
}