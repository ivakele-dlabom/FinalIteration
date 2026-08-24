import SpeciesBlock from "./SpeciesBlock.tsx";
import React, {type ReactNode, useEffect, useState} from "react";

//Temp list for now
const animalList = [
    {type: "Chameleons",
        name: "Southern Dwarf Chameleon",
        scientificName: "Bradypodion ventrale"},
    {type: "Geckos",
        name: "Spotted thick-toed gecko",
        scientificName: "Pachydactylus maculatus"},
    {type: "Tortoises",
        name: "Angulate tortoise",
        scientificName: "Chersina angulata"},
    {type: "Tortoises",
        name: "Parrot-beaked tortoise",
        scientificName: "Homopus angulata"},
    {type: "Skinks",
        name: "Algoa dwarf burrowing skink",
        scientificName: "Sceltoes anguina"},
    {type: "Snakes",
        name: "Mole Snake",
        scientificName: "Pseudaspis cana",
    },
    {type: "Turtles",
        name: "Helmeted Turtle",
        scientificName: "Pelomedusa subrufa",}
]



//type SpeciesEntry = {
//    type: string;
//    name: string;
//    scientificName: string;
//}



type ListProps<T> ={
    title: string,
    items: T[],
    renderItem: (item: T) => React.ReactNode,
};

//Render each list
function List<T>({title,items,renderItem}: ListProps<T>) {
    return(
        <div style={{ marginBottom: "1rem"}} className="list">
            <h3 className={"list-title"}>{title}</h3>
            <ul className={"animals-list"}>
                {items.map((item, index) => (
                    <li key={index} className={"list-item"}>{renderItem(item)}</li>
                ))}
            </ul>
        </div>
    )
}

function loadReptiles(): ReactNode{
    const chameleons = animalList.filter((item) => item.type === "Chameleons")
    const geckos = animalList.filter((item) => item.type === "Geckos")
    const skinks = animalList.filter((item) => item.type === "Skinks")
    const snakes = animalList.filter((item) => item.type === "Snakes")
    const tortoises = animalList.filter((item) => item.type === "Tortoises")
    const turtles = animalList.filter((item) => item.type === "Turtles")

    return (
        <div className={"lists-container"}>
            <List
                title = "Chameleons"
                items = {chameleons}
                renderItem = {(item: SpeciesEntry) => SpeciesBlock(item)}/>

            <List
                title = "Geckos"
                items = {geckos}
                renderItem = {(item: SpeciesEntry) => SpeciesBlock(item)}/>

            <List
                title= "Skinks"
                items = {skinks}
                renderItem = {(item: SpeciesEntry) => SpeciesBlock(item)}/>

            <List
                title="Snakes"
                items = {snakes}
                renderItem = {(item: SpeciesEntry) => SpeciesBlock(item)}/>

            <List title = "Tortoises"
                  items = {tortoises}
                  renderItem = {(item: SpeciesEntry) => SpeciesBlock(item)}/>

            <List title = "Turtles"
                  items = {turtles}
                  renderItem = {(item: SpeciesEntry) => SpeciesBlock(item)}/>
        </div>
    )
}

//Todo get mammal list first
function loadMammals(): ReactNode{

return(
    <div>

    </div>
)
}
//Todo summarise into better groups based on shape, especially one item groups i.e. Ducks, Geese and shovelers. Group together based on shape then subgroup.
// Will Write code after finishing summarizing.
function loadBirds(): ReactNode{
const apalis = animalList.filter((item) => item.type === "Apalis")
const beeEaters = animalList.filter((item) => item.type === "BeeEaters")
const bishops = animalList.filter((item) => item.type === "Bishops")
const bokmakierie = animalList.filter((item) => item.type === "Bokmakierie")
const boubou  = animalList.filter((item) => item.type === "Boubous")
const bulbul = animalList.filter((item) => item.type === "Bulbuls")
const buzzard = animalList.filter((item) => item.type === "Buzzards")
const canaries = animalList.filter((item) => item.type === "Canaries")
const cisticolas = animalList.filter((item) => item.type === "Cisticolas")
const coots = animalList.filter((item) => item.type === "Coots")
const cormerants = animalList.filter((item) => item.type === "Cormerants")
const cougals = animalList.filter((item) => item.type === "Cougals")
const cranes = animalList.filter((item) => item.type === "Cranes")
const crows = animalList.filter((item) => item.type === "Crows")
const cuckoos = animalList.filter((item) => item.type === "Cuckoos")
const doves = animalList.filter((item) => item.type === "Doves")
const drongos = animalList.filter((item) => item.type === "Drongos")
const ducks = animalList.filter((item) => item.type === "Ducks")
const eagles = animalList.filter((item) => item.type === "Eagles")
const egrets = animalList.filter((item) => item.type === "Egrets")
const falcons = animalList.filter((item) => item.type === "Falcons")
const flycatchers = animalList.filter((item) => item.type === "Flycatchers")
const geese = animalList.filter((item) => item.type === "Geese")
const goshawks = animalList.filter((item) => item.type === "Goshawks")
const grassbirds = animalList.filter((item) => item.type === "Grassbirds")
const guneafowl = animalList.filter((item) => item.type === "Guneafowl")
const gulls = animalList.filter((item) => item.type === "Gulls")
const hammerkop = animalList.filter((item) => item.type === "Hammerkop")
const harriers = animalList.filter((item) => item.type === "Harriers")
const harrierHawks = animalList.filter((item) => item.type === "Harrier-Hawks")
const herons = animalList.filter((item) => item.type === "Herons")
const hoopoes = animalList.filter((item) => item.type === "Hoopoe")
const hornbills = animalList.filter((item) => item.type === "Hornbills")
const ibis = animalList.filter((item) => item.type === "Ibis")
const kestrels = animalList.filter((item) => item.type === "Kestrels")
const kingfishers = animalList.filter((item) => item.type === "Kighfishers")
const kites = animalList.filter((item) => item.type === "Kites")
const martins = animalList.filter((item) => item.type === "Martins")
const moorhens = animalList.filter((item) => item.type === "Moorhens")
const mousebirds = animalList.filter((item) => item.type === "Mousebirds")
const Neddicky = animalList.filter((item) => item.type === "Neddicky")
const nightjars = animalList.filter((item) => item.type === "Nightjars")
const orioles = animalList.filter((item) => item.type === "Orioles")
const owls = animalList.filter((item) => item.type === "Owls")
const pigeons = animalList.filter((item) => item.type === "Pigeons")
const plovers = animalList.filter((item) => item.type === "Plovers")
const prinias = animalList.filter((item) => item.type === "Prinias")
const robins = animalList.filter((item) => item.type === "Robins")
const secretarybird = animalList.filter((item) => item.type === "Secretarybird")
const shoveller = animalList.filter((item) => item.type === "Shovellers")
const shrikes = animalList.filter((item) => item.type === "Shrikes")
const sparrows = animalList.filter((item) => item.type === "Sparrows")
const sparrowhawks = animalList.filter((item) => item.type === "Sparrowhawks")
const spurfowls = animalList.filter((item) => item.type === "Spurfowls")
const starlings = animalList.filter((item) => item.type === "Starlings")
const storks = animalList.filter((item) => item.type === "Storks")
const sunbirds = animalList.filter((item) => item.type === "Sunbirds")
const swallows = animalList.filter((item) => item.type === "Swallows")
const swifts = animalList.filter((item) => item.type === "Swifts")
const teals = animalList.filter((item) => item.type === "Teals")
const terns = animalList.filter((item) => item.type === "Terns")
const thickKnees = animalList.filter((item) => item.type === "Thick-Knees")
const thrushes = animalList.filter((item) => item.type === "Thrushes")
const wagtails = animalList.filter((item) => item.type === "Wagtails")
const warblers = animalList.filter((item) => item.type === "Warblers")
const waxbills = animalList.filter((item) => item.type === "Waybills")
const whiteEyes = animalList.filter((item) => item.type === "White-eyes")
const weavers = animalList.filter((item) => item.type === "Weavers")
const wydahs = animalList.filter((item) => item.type === "Wydahs")

    return(
        <div>

        </div>
    )
}

function loadAmphibians(): ReactNode{
    const frogs = animalList.filter((item) => item.type === "Frogs")
    const toads = animalList.filter((item) => item.type === "Toads")

    return(
        <div>
        <List
            title= "Frogs"
            items = {frogs}
            renderItem={(item: SpeciesEntry)=> SpeciesBlock(item)}/>
        <List
            title= "Toads"
            items = {toads}
            renderItem={(item: SpeciesEntry)=> SpeciesBlock(item)}/>/
        </div>
    )
}

//Load correct corresponding list
export default function LoadContent({animalId: number}): React.ReactNode
{if(type == "Reptiles")
{return loadReptiles()}

    if (type == "Birds")
    {return loadBirds()}

    if (type == "Amphibians")
    {return loadAmphibians()}

    if (type == "Mammals")
    {return loadMammals()}

return (<h2>Error loading lists</h2>)
}