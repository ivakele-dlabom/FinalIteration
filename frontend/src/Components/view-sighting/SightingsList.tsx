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
                    <span className={"sighting-location"}>{sightings.location}</span>
                    <span className={"sighting-date"}>{sightings.date}</span>
                    <button key = {index} className = {"edit-button"}>Edit</button>
                </div>
            ))}
        </div>
    )
}