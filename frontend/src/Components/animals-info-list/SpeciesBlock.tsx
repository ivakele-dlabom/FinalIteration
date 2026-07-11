//Displays species block for animal info list

type Species ={
    name: string;
    scientificName: string;
}

//Todo redirect to species info page
function handleClick(e: React.MouseEvent<HTMLDivElement, MouseEvent>)
{


}

//todo pulls related species image for block
function getSpeciesImage(name: string)
{

}

export default function SpeciesBlock(species:Species) {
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