//Displays species block for animal info list
import {useNavigate} from "react-router-dom";

type SpeciesByAnGroupResponse = {
    speciesId: number;
    name: string;
    scientificName: string;
    type: string;
    image: string;
}

export default function SpeciesBlock(species: SpeciesByAnGroupResponse) {
    const navigate = useNavigate();

    function handleClick() {
        navigate(`/species-info/${species.speciesId}`);
    }

    if(species == null)
        return

    return (
        <div className={"species-block"}>
            {species.image && (
                <img
                    className={"species-block-img"}
                    src={`data:image/png;base64,${species.image}`}
                    alt={species.name}
                />
            )}
            <div className={"species-block-info"}>
                <p className={"list-species-name"}>{species.name}</p>
                <p className={"list-species-scientific-name"}>{species.scientificName}</p>
                <button className="view-button" onClick={handleClick}>VIEW ENTRY</button>
            </div>
        </div>
    );
}
