import AnimalBlock from "./AnimalBlock.tsx";
import animalIcons from "./AnimalIcons.tsx"
import "./AnimalsMenu.css"
import Navbar from "../navBar/NavBar.tsx";
import {useState, useEffect} from "react";

export default function AnimalsMenu() {
const [animalGroups, setAnimalGroups] = useState([]);
const [loading, setLoading] = useState(true)
const [error, setError] = useState(null);
const getAnNameAtIndex = <T,> (arr: T[], index:number): T | undefined =>{
    if(!Array.isArray(arr))
        throw new Error ("Error with input array");

    if(index < 0 || index >= length)
    {console.warn(`Index ${index} is out of bounds`)
    return undefined;}

    return arr[index];
}

        useEffect(() => {
            async function fetchAnimalGroups() {
                try {
                    const response = await fetch("/api/animal-groups");

                    if (!response.ok) {
                        throw new Error("Failed to fetch animal groups");
                    }

                    const data = await response.json();
                    setAnimalGroups(data);
                } catch (err:any) {
                    setError(err.message);
                } finally {
                    setLoading(false);
                }
            }

            fetchAnimalGroups();
        }, []);

//Todo link to pulled animal groups
    return (
    <div className="menu-container">
        <Navbar />
        <div className="animals-menu">
        <h1 className={"page-heading"}>Explore By Animal Type</h1>
           <span className={"mammals-block"}>
                <img src = {animalIcons.mongoose_icon} className={"mongoose-img"} alt={"mongoose-icon"}/>
                <img src = {animalIcons.zebra_icon} className={"zebra-img"} alt={"zebra-icon"}/>
                {AnimalBlock("Mammals")}
                <img src = {animalIcons.mouse_icon} className={"mouse-img"} alt={"mouse-icon"}/>
                <img src = {animalIcons.monkey_icon} className={"monkey-img"} alt={"monkey-icon"}/>
           </span>
            <span className={"birds-block"}>
                <img src = {animalIcons.eagle_icon} className={"eagle-img"} alt={"eagle-icon"}/>
               <img src = {animalIcons.heron_icon} className={"heron-img"} alt={"heron-icon"}/>
               <img src = {animalIcons.owl_icon} className={"owl-img"} alt={"owl-icon"}/>
                {AnimalBlock("Birds")}
               <img src = {animalIcons.goose_icon} className={"goose-img"} alt={"goose-icon"}/>
               <img src = {animalIcons.swift_icon} className={"swift-img"} alt={"swift-icon"}/>
               <img src = {animalIcons.bird_icon} className={"bird-img"} alt={"bird-icon"}/>
            </span>
           <span className={"reptiles-block"}>
               <img src = {animalIcons.chameleon_icon} className={"chameleon-img"} alt={"chameleon-icon"}/>
               <img src = {animalIcons.snake_icon} className={"snake-img"} alt={"snake-icon"}/>
               {AnimalBlock("Reptiles")}
               <img src = {animalIcons.tortoise_icon} className={"tortoise-img"} alt={"tortoise-icon"}/>
               <img src = {animalIcons.gecko_icon} className={"gecko-img"} alt={"gecko-icon"}/>
           </span>
           <span className={"amphibians-block"}>
              <img src = {animalIcons.frog_icon} className={"frog-img"} alt={"frog-icon"}/>
              {AnimalBlock("Amphibians")}
               <img src={animalIcons.toad_icon} className={"toad-img"} alt={"toad-icon"}/>
           </span>
        </div>
    </div>
    )
};