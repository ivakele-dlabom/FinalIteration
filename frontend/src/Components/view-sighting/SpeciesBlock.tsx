
export default function SpeciesBlock(species: string)
{//View related species info page
    function handleOnCLick()
    {}

    return(
    <div className={"species-block"}>
        <h2 className={"species-title"}>{species}</h2>
        {/*Image of species here*/}
        <div className={"view-info"}>
            <h2 className={"info-page-title"}>VIEW INFO PAGE FOR {species}</h2>
            <button type={"submit"} onClick={{handleOnCLick}} className={"view-button"}>SPECIES INFO PAGE</button>
        </div>
    </div>
)
}