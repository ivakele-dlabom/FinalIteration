import AnimalBlock from "./AnimalBlock.tsx";

export default function AnimalsMenu() {

    return (

        <div className="animals-menu">

        <h2 className={"page-heading"}>Explore By Animal Type</h2>
            {AnimalBlock("Mammals")}
            {AnimalBlock("Birds")}
            {AnimalBlock("Reptiles")}
            {AnimalBlock("Amphibians")}
        </div>
    )
};