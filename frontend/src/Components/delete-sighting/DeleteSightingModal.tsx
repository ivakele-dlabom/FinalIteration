import "./deleteSightingModal.css"

type Sighting = {
    species: string;
    location: string;
    date: string;
    entryNum: number;
}

interface DeleteSightingProps {
    onClose: () => void;
    onConfirm: () => void;
    sightingEntry: Sighting;
}

export default function deleteSightingModal({sightingEntry, onClose, onConfirm}: DeleteSightingProps) {
    const speciesEntry =
        <div className={"modal-species-entry"}>
         <h2 className={"modal-entry-title"}>{sightingEntry.species}</h2>
            <p className = {"modal-sighting-location"}>{sightingEntry.entryNum}. {sightingEntry.location}</p>
            <p className={"modal-sighting-date"}>{sightingEntry.date}</p>
        </div>;

    const buttons =
        <span className={"modal-delete-buttons"}>
          <button
              className = {"modal-delete-button"}
              onClick = {onConfirm}
              >DELETE</button>
          <button
              className = {"modal-cancel-button"}
              onClick = {onClose}
              >CANCEL</button>
        </span>;

    return (
        <div className={"species-delete-modal-container"}>
      <div className = {"modal-overlay"}></div>
        <div className = "delete-sighting-modal">
            <h2 className = "delete-sighting-title" >ARE YOU SURE YOU WANT TO DELETE THE FOLLOWING SIGHTING?</h2>
             {speciesEntry}
             {buttons}
      </div>
        </div>
    )
}