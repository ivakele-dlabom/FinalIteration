import AnimalBlock from "./AnimalBlock.tsx";

export default function AnimalsMenu() {

    return (

        <div className="animals-menu">
        <h1 className={"page-heading"}>Explore By Animal Type</h1>
        <AnimalBlock name = {"Mammals"}/>
        <AnimalBlock name = {"Birds"}/>
        <AnimalBlock name = {"Reptiles"} />
        <AnimalBlock name = {"Amphibians"}/>
        </div>
    )

};