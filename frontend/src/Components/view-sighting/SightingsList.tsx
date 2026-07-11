import type {JSX} from "react";

type Sighting = {
    location: string,
    date : string,
}

export default function SightingsList(sightings: Sighting[]): JSX.Element {

    return (
        <div className="sightings-list">
            <h2 className={"sightings-title"}>RECORDED SIGHTINGS</h2>
            {sightings.map((sightings,index) => (
                <div key = {index}>
                    <p className={"sighting-location"}>{index +1}. {sightings.location}</p>
                   <div className={"sighting-bottom"}>
                    <p className={"sighting-date"}>{sightings.date}</p>
                    <button key = {index} className = {"edit-button"}>Edit</button>
                    </div>
                </div>

            ))}
        </div>
    )
}