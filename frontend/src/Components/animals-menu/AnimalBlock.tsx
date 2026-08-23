//Displays block component for the animal lists
import {useNavigate} from "react-router-dom";

export default function AnimalBlock(name: String, animalId: number)
{
    const onAnimalGroupNavigate = () =>{
    const navigate = useNavigate();

    navigate(`/animal-info/${name}/${animalId}/`);
    }

    return (
        //Load images for left and right of block

        <div className="animal-block">
            <h2 className={"block-title"}>{name}</h2>
            <button type = "submit" className = {"view-button"} onClick={onAnimalGroupNavigate}>View {name}</button>
        </div>
    )

}