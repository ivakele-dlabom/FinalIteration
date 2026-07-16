import "./deleteSightingModal.css"

type Sighting = {
    species: string;
    location: string;
    date: string;
    entryNum: number;
}

export default function deleteSightingModal(sightingEntry: Sighting) {

    const speciesEntry =
        <div className={"species-entry"}>
         <h2 className={"entry-title"}>{sightingEntry.species}</h2>
            <p className = {"sighting-location"}>{sightingEntry.entryNum}. {sightingEntry.location}</p>
            <p className={"sighting-date"}>{sightingEntry.date}</p>
        </div>;

    const buttons =
        <span className={"delete-buttons"}>
          <button className = {"delete-button"}>DELETE</button>
          <button className = {"cancel-button"}>CANCEL</button>
        </span>;

    return (
        <div className = "delete-sighting-modal">
            <h2 className = "delete-sighting-title" >ARE YOU SURE YOU WANT TO DELETE THE FOLLOWING SIGHTING?</h2>
             {speciesEntry}
             {buttons}
        </div>
    )
}