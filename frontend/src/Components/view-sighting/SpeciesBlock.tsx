import martialTest from "../../assets/Martial_Test.jpg";
export default function SpeciesBlock(species: string)
{//View related species info page
    //Todo view species page
    const handleClick = (selected:any) => {
        //setSelectedSpecies(selected)
        console.log(selected);
    }

    return(
    <div className={"species-block"}>
        <h2 className={"species-title"}>{species}</h2>
        <img className="sp-img" src={martialTest} alt="martialTest"/>
        <div className={"view-info"}>
            <h2 className={"info-page-title"}>VIEW INFO PAGE FOR {species.toUpperCase()}</h2>
            <button type={"submit"} onClick={handleClick} className={"view-button"}>SPECIES INFO PAGE</button>
        </div>
    </div>
)
}