//List of species under the selected animal type from the animal list page
import "./AnimalInfoPage.css"
import Navbar from "../navBar/NavBar.tsx";
import {useParams} from "react-router-dom";
import React, {type ReactNode, useEffect, useState} from "react";
import SpeciesBlock from "@/Components/animals-info-list/SpeciesBlock.tsx";

type SpeciesByAnGroupResponse ={
    speciesId: number;
    name: string;
    scientificName: string;
    type: string;
    image: string;
}

type ListProps<T> ={
    title: string,
    items: T[],
    renderItem: (item: T) => React.ReactNode,
};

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

export default function AnimalsInfoPage(){
const {anName, animalId} = useParams();
const[speciesList, setSpeciesList] = useState<SpeciesByAnGroupResponse[]>();
const [loading, setLoading] = useState(true)
const [error, setError] = useState("");

    useEffect(() => {
        async function  fetchSpeciesList(){
            const token = localStorage.getItem("token");
            try {
                const response = await fetch(`http://localhost:8089/api/species/by-animal-group/${animalId}`,{
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    }
                });

                console.log(response.status);
                if(!response.ok){
                    setError(`Could not load the species list. ${response.status}`)
                    return;
                }
                const data: SpeciesByAnGroupResponse[] = await response.json();
                setSpeciesList(data);}
            catch (err)
            {setError("Could not connect to the server:" + err +"\n");
                console.error(err);}
            finally{
                setLoading(false);}
        }

        fetchSpeciesList();
    }, [speciesList]);

    if(loading){
        return <p>Now loading animals list...</p>
    }

    if(error || !speciesList){
        return <p>{error || "Species list not found"}</p>
    }

    function loadReptiles(): ReactNode{
        if(!speciesList)
            return;

        const chameleons = speciesList.filter((item) => item.type === "Chameleons")
        const geckos = speciesList.filter((item) => item.type === "Geckos")
        const skinks = speciesList.filter((item) => item.type === "Skinks")
        const snakes = speciesList.filter((item) => item.type === "Snakes")
        const tortoises = speciesList.filter((item) => item.type === "Tortoises")
        const turtles = speciesList.filter((item) => item.type === "Turtles")

        return (
            <div className={"lists-container"}>
                <List
                    title = "Chameleons"
                    items = {chameleons}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>

                <List
                    title = "Geckos"
                    items = {geckos}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>

                <List
                    title= "Skinks"
                    items = {skinks}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>

                <List
                    title="Snakes"
                    items = {snakes}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>

                <List title = "Tortoises"
                      items = {tortoises}
                      renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>

                <List title = "Turtles"
                      items = {turtles}
                      renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
            </div>
        )
    }

    function loadMammals(): ReactNode{
        if(!speciesList)
            return;

        const monkey = speciesList.filter((item) => item.type === "Monkey")
        const mongoose = speciesList.filter((item) => item.type === "Mongoose")
        const porcupine = speciesList.filter((item) => item.type === "Porcupine")
        const dassie = speciesList.filter((item) => item.type === "Sub-Ungulate")
        const smallAntelope = speciesList.filter((item) => item.type === "Small-antelope")
        const rodent = speciesList.filter((item) => item.type === "Rodent")
        const ungulate = speciesList.filter((item) => item.type === "Ungulate")

            return(
                <div className={"lists-container"}>
                    <List
                        title = "Monkeys"
                        items = {monkey}
                        renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                    <List
                        title = "Mongooses"
                        items = {mongoose}
                        renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                    <List
                        title = "Porcupine"
                        items = {porcupine}
                        renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                    <List
                        title = "Sub-ungulate"
                        items = {dassie}
                        renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                    <List
                        title = "Small Antelopes"
                        items = {smallAntelope}
                        renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                    <List
                        title = "Rodents"
                        items = {rodent}
                        renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                    <List
                        title = "Ungulates"
                        items = {ungulate}
                        renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                </div>
            )
    }

    function loadAmphibians():ReactNode{
        if(!speciesList)
            return;

        const frogs = speciesList.filter((item) => item.type === "Frog");
        const toads = speciesList.filter((item) => item.type === "Toad");

        return(
            <div className={"lists-container"}>
                <List
                    title = "Frogs"
                    items = {frogs}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Toads"
                    items = {toads}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
            </div>
        )
    }


    //Todo finish in a more efficient format
    function loadBirds(): ReactNode{
        if(!speciesList)
            return;

        const mousebirds = speciesList.filter((item) => item.type === "Mousebird")
        const nightjars = speciesList.filter((item) => item.type === "Nightjar")
        const orioles = speciesList.filter((item) => item.type === "Oriole")
        const owls = speciesList.filter((item) => item.type === "Owl")
        const pigeons = speciesList.filter((item) => item.type === "Pigeon")
        const plovers = speciesList.filter((item) => item.type === "Plover")
        const prinias = speciesList.filter((item) => item.type === "Prinia")
        const robins = speciesList.filter((item) => item.type === "Robin")
        const secretarybird = speciesList.filter((item) => item.type === "Secretarybird")
        const shoveller = speciesList.filter((item) => item.type === "Shoveller")
        const shrikes = speciesList.filter((item) => item.type === "Shrike")
        const sparrows = speciesList.filter((item) => item.type === "Sparrow")
        const sparrowhawks = speciesList.filter((item) => item.type === "Sparrowhawk")
        const spurfowls = speciesList.filter((item) => item.type === "Spurfowl")
        const starlings = speciesList.filter((item) => item.type === "Starling")
        const storks = speciesList.filter((item) => item.type === "Stork")
        const sunbirds = speciesList.filter((item) => item.type === "Sunbird")
        const swallows = speciesList.filter((item) => item.type === "Swallow")
        const swifts = speciesList.filter((item) => item.type === "Swift")
        const teals = speciesList.filter((item) => item.type === "Teal")
        const terns = speciesList.filter((item) => item.type === "Tern")
        const thickKnees = speciesList.filter((item) => item.type === "Thick-Knee")
        const thrushes = speciesList.filter((item) => item.type === "Thrushe")
        const wagtails = speciesList.filter((item) => item.type === "Wagtail")
        const warblers = speciesList.filter((item) => item.type === "Warbler")
        const waxbills = speciesList.filter((item) => item.type === "Waybill")
        const whiteEyes = speciesList.filter((item) => item.type === "White-eye")
        const weavers = speciesList.filter((item) => item.type === "Weaver")
        const wydahs = speciesList.filter((item) => item.type === "Wydah")

        return(
            <div className={"lists-container"}>
                <List
                    title = "Apalis"
                    items = {speciesList.filter((item) => item.type === "Apalis")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Bee-eaters"
                    items = {speciesList.filter((item) => item.type === "BeeEater")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Bishops"
                    items = {speciesList.filter((item) => item.type === "Bishop")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Bokmakierie"
                    items = {speciesList.filter((item) => item.type === "Bokmakierie")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Boubous"
                    items = {speciesList.filter((item) => item.type === "Boubou")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Bul buls"
                    items = {speciesList.filter((item) => item.type === "Bulbul")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Buzzards"
                    items = {speciesList.filter((item) => item.type === "Buzzard")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Canaries"
                    items = {speciesList.filter((item) => item.type === "Canary")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Cisticola"
                    items = {speciesList.filter((item) => item.type === "Cisticola")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Coots"
                    items = {speciesList.filter((item) => item.type === "Coot")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Cormerants"
                    items = {speciesList.filter((item) => item.type === "Cormorant")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Coucals"
                    items = {speciesList.filter((item) => item.type === "Coucal")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Cranes"
                    items = { speciesList.filter((item) => item.type === "Crane")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Crows"
                    items = {speciesList.filter((item) => item.type === "Crow")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Cuckoos"
                    items = {speciesList.filter((item) => item.type === "Cuckoo")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Doves"
                    items = {speciesList.filter((item) => item.type === "Dove")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Drongos"
                    items = {speciesList.filter((item) => item.type === "Drongo")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Ducks"
                    items = {speciesList.filter((item) => item.type === "Duck")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Eagles"
                    items = {speciesList.filter((item) => item.type === "Eagle")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Egrets"
                    items = {speciesList.filter((item) => item.type === "Egret")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Falcons"
                    items = {speciesList.filter((item) => item.type === "Falcon")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Flycatchers"
                    items = {speciesList.filter((item) => item.type === "Flycatcher")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Geese"
                    items = {speciesList.filter((item) => item.type === "Goose")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Goshawks"
                    items = {speciesList.filter((item) => item.type === "Goshawk")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Grassbirds"
                    items = {speciesList.filter((item) => item.type === "Grassbird")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Guineafowl"
                    items = {speciesList.filter((item) => item.type === "Guineafowl")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Gulls"
                    items = {speciesList.filter((item) => item.type === "Gull")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Hammerkop"
                    items = { speciesList.filter((item) => item.type === "Hammerkop")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Harriers"
                    items = { speciesList.filter((item) => item.type === "Harrier")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Harrier-Hawks"
                    items = {speciesList.filter((item) => item.type === "Harrier-Hawk")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Herons"
                    items = {speciesList.filter((item) => item.type === "Heron")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Hoopoe"
                    items = {speciesList.filter((item) => item.type === "Hoopoe")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Hornbills"
                    items = {speciesList.filter((item) => item.type === "Hornbill")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Ibis"
                    items = {speciesList.filter((item) => item.type === "Ibis")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Kestrels"
                    items = {speciesList.filter((item) => item.type === "Kestrel")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Kingfishers"
                    items = {speciesList.filter((item) => item.type === "Kingfisher")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Kites"
                    items = {speciesList.filter((item) => item.type === "Kite")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Martins"
                    items = { speciesList.filter((item) => item.type === "Martin")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Moorhen"
                    items = {speciesList.filter((item) => item.type === "Moorhen")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>


            </div>
        )
    }

    function loadContent(): ReactNode{
        if(animalId == "3")
        {return loadReptiles()}

        if (animalId == "2")
        {return loadBirds()}

        if (animalId == "4")
        {return loadAmphibians()}

        if (animalId == "1")
        {return loadMammals()}
    }

  return (
   <div className={"container"}><Navbar/>
       <h1 className = "page-heading">{anName}</h1>
       <div className={"animal-list-container"}>
           {loadContent()}
    </div>
   </div>
  )
}


