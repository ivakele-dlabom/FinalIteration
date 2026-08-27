//Displays species block for animal info list

type SpeciesByAnGroupResponse ={
    speciesId: number;
    name: string;
    scientificName: string;
    type: string;
    image: string;
}

//Todo redirect to species info page
function handleClick(e: React.MouseEvent<HTMLDivElement, MouseEvent>)
{


}

//todo pulls related species image for block
function getSpeciesImage(name: string)
{

}

export default function SpeciesBlock(species:SpeciesByAnGroupResponse) {
    //Individual block info for species
    return(
        <div className={"species-block"}>

            <p className={"species-name"}>{species.name}</p>
            <p className={"species-scientific-name"}>{species.scientificName}</p>
            <button className = {"view-button"}
                    onClick = {(e) => handleClick(e)}>VIEW ENTRY</button>
        </div>
    )
}