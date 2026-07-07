//Displays species block for animal info list

export default function SpeciesBlock(name:string,species[]) {

    //Need to add image for block

    return(
        <div className={"species-block"}>
            <h2 className={"species-title"}>{name}</h2>
        </div>
    )
}

//Each individual entry for a block
function speciesEntry(species: string[]) {

}