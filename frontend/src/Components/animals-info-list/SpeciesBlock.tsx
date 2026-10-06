//Displays species block for animal info list
import {useNavigate} from "react-router-dom";
import AuthImage from "@/Components/common/AuthImage.tsx";

type SpeciesBlockProps = {
    speciesId: number;
    name: string;
    scientificName: string;
    type: string;
    hasImage: boolean;
    // The full ordered list of species ids on the animal info page, used by the
    // species info page to offer prev/next navigation that matches the list order.
    orderedSpeciesIds?: number[];
}

export default function SpeciesBlock(species: SpeciesBlockProps) {
    const navigate = useNavigate();

    function handleClick() {
        navigate(`/species-info/${species.speciesId}`, {
            state: {orderedSpeciesIds: species.orderedSpeciesIds},
        });
    }

    return (
        <div className={"species-block"}>
            {species.hasImage && (
                <AuthImage
                    className={"species-block-img"}
                    path={`/api/species/${species.speciesId}/photos/first`}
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
