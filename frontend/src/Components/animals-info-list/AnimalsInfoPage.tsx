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

function List<SpeciesByAnGroupResponse>({title,items,renderItem}: ListProps<SpeciesByAnGroupResponse>) {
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
    }, [animalId]);

    if(loading){
        return <p>Now loading animals list...</p>
    }

    if(error || !speciesList){
        return <p>{error || "Species list not found"}</p>
    }

    function loadReptiles(): ReactNode{
        if(!speciesList)
            return;

        const chameleons = speciesList.filter((item) => item.type === "Chameleon")
        const geckos = speciesList.filter((item) => item.type === "Gecko")
        const skinks = speciesList.filter((item) => item.type === "Skink")
        const snakes = speciesList.filter((item) => item.type === "Snake")
        const tortoises = speciesList.filter((item) => item.type === "Tortoise")
        const turtles = speciesList.filter((item) => item.type === "Turtle")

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
        const smallAntelope = speciesList.filter((item) => item.type === "Small antelope")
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
                        title = "Dassie"
                        items = {dassie}
                        renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                    <List
                        title = "Small Buck"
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

    function loadBirds(): ReactNode{
        if(!speciesList)
            return;

        return(
            <div className={"lists-container"}>
                <List
                    title = "Apalis, Prinia and Wagtails"
                    items = {speciesList.filter((item) => item.type === "Apalis" || item.type === "Prinia" || item.type === "Wagtail")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Bee-eaters"
                    items = {speciesList.filter((item) => item.type === "Bee-eater")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Bishops"
                    items = {speciesList.filter((item) => item.type === "Bishop")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Bokmakierie"
                    items = {speciesList.filter((item) => item.type === "Bushshrike")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Boubous"
                    items = {speciesList.filter((item) => item.type === "Boubou")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Bulbuls"
                    items = {speciesList.filter((item) => item.type === "Bulbul")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Canaries"
                    items = {speciesList.filter((item) => item.type === "Canary")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Cisticolas"
                    items = {speciesList.filter((item) => item.type === "Cisticola")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Coots"
                    items = {speciesList.filter((item) => item.type === "Coot")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Cormorants"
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
                    title = "Doves and Pigeons"
                    items = {speciesList.filter((item) => item.type === "Dove" || item.type ==="Pigeon")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Drongos"
                    items = {speciesList.filter((item) => item.type === "Drongo")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Ducks, Geese, Shovellers and Teals"
                    items = {speciesList.filter((item) => item.type === "Duck" || item.type === "Goose" || item.type == "Shoveller" || item.type === "Teal")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Egrets, Herons and Storks"
                    items = {speciesList.filter((item) => item.type === "Egret" || item.type === "Heron" || item.type === "Stork")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Flycatchers"
                    items = {speciesList.filter((item) => item.type === "Flycatcher")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Grassbirds"
                    items = {speciesList.filter((item) => item.type === "Grassbird")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Gulls and Terns"
                    items = {speciesList.filter((item) => item.type === "Gull" || item.type ==="Tern")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Hammerkop"
                    items = { speciesList.filter((item) => item.type === "Hammerkop")}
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
                    title = "Kingfishers"
                    items = {speciesList.filter((item) => item.type === "Kingfisher")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Raptors"
                    items = {speciesList.filter((item) =>
                        item.type === "Buzzard" || item.type ==="Eagle"||item.type === "Falcon" || item.type === "Goshawk" ||
                        item.type === "Harrier" || item.type === "Harrier-Hawk" ||item.type === "Kestrel" || item.type === "Kite" || item.type === "Sparrowhawk")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title = "Moorhen"
                    items = {speciesList.filter((item) => item.type === "Moorhen")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title= "Mousebirds"
                    items = {speciesList.filter((item) => item.type ==="Mousebird")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title={"Nightjars"}
                    items={speciesList.filter((item) => item.type ==="Nightjar")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title={"Orioles"}
                    items={speciesList.filter((item) => item.type ==="Oriole")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title={"Owls"}
                    items={speciesList.filter((item) => item.type ==="Owl")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title={"Penguins"}
                    items={speciesList.filter((item) => item.type ==="Penguin")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title={"Plovers and Lapwings and Thick-knees"}
                    items={speciesList.filter((item) => item.type ==="Plover" || item.type ==="Lapwing" || item.type ==="Thick-knee")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title={"Robin-Chats"}
                    items={speciesList.filter((item) => item.type ==="Robin-chat")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                      title={"Secretarybird"}
                      items={speciesList.filter((item) => item.type === "Secretarybird")}
                      renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title={"Sparrows"}
                    items={speciesList.filter((item) => item.type === "Sparrow")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title={"Spurfowl and Guineafowl"}
                    items={speciesList.filter((item) => item.type === "Spurfowl" || item.type === "Guineafowl")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title={"Starlings"}
                    items={speciesList.filter((item) => item.type === "Starling")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title={"Sunbirds"}
                    items={speciesList.filter((item) => item.type === "Sunbird")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title={"Swallows, Swifts and Martins"}
                    items={speciesList.filter((item) => item.type === "Swallow" || item.type ==="Swift" || item.type ==="Martin")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title={"Thrushes"}
                    items={speciesList.filter((item) => item.type === "Thrush")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title={"Warblers"}
                    items={speciesList.filter((item) => item.type === "Warbler")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title={"Waxbills"}
                    items={speciesList.filter((item) => item.type === "Waxbill")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title={"Weavers"}
                    items={speciesList.filter((item) => item.type === "Weaver")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title={"White-eyes"}
                    items={speciesList.filter((item) => item.type === "White-eye")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                <List
                    title={"Whydahs"}
                    items={speciesList.filter((item) => item.type === "Whydah")}
                    renderItem = {(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
            </div>
        )
    }

    function loadContent(): ReactNode{
        const groupName = anName?.toLowerCase();

        if (groupName === "reptiles")
            return loadReptiles();

        if (groupName === "birds")
            return loadBirds();

        if (groupName === "amphibians")
            return loadAmphibians();

        if (groupName === "mammals")
            return loadMammals();
    }

  return (
   <div className={"animal-list-content-container"}>
       <Navbar/>
       <h1 className = "animals-page-heading">{anName}</h1>
       <div className={"animal-list-container"}>
           {loadContent()}
       </div>
   </div>
  )
}


