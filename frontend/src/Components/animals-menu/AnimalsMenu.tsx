import animalIcons from "./AnimalIcons.tsx"
import "./AnimalsMenu.css"
import Navbar from "../navBar/NavBar.tsx";
import {useState, useEffect} from "react";
import {useNavigate} from "react-router-dom";

type AnimalGroupResponse ={
    animalID: number;
    anName: string;
    anDescription: string;
}

export default function AnimalsMenu() {
const [animalGroups, setAnimalGroups] = useState<AnimalGroupResponse[]>([]);
const [loading, setLoading] = useState(true)
const [error, setError] = useState("");
    const navigate = useNavigate();

        useEffect(() => {
            async function fetchAnimalGroups() {
               const token = localStorage.getItem("token");
                try {
                    const response = await fetch("http://localhost:8089/api/animal-group",{
                        method: "GET",
                        headers: {
                            Authorization: `Bearer ${token}`,
                        }
                    });

                    if (!response.ok) {
                       setError("Could not load animal group list ${response.status}");
                       return;
                    }

                    const data: AnimalGroupResponse[] = await response.json();
                    setAnimalGroups(data);
                } catch (err:any) {
                    setError("Could not connect to the server: " + err.message);
                } finally {
                    setLoading(false);
                }
            }

            fetchAnimalGroups();
            console.log(animalGroups);
        }, []);

        if(loading){
            return <p>Now loading animals list...</p>
        }

        if(error || !animalGroups){
            return <p>{error || "Species list not found"}</p>
        }

    const onAnimalGroupNavigate = (name: string, animalId: number) =>{
        navigate(`/animal-info/${name}/${animalId}/`);
    }

    function AnimalBlock(anName: string, animalId: number) {
            return(
                <div className="animal-block">
                    <h2 className={"block-title"}>{anName}</h2>
                    <button type = "submit" className = {"view-button"} onClick={() =>navigate((`/animals-info/${anName}/${animalId}`))}>VIEW {anName}</button>
                </div>
            )
    }


    return (
    <div className="menu-container">
        <Navbar />
        <div className="animals-menu">
        <h1 className={"page-heading"}>Explore By Animal Type</h1>
           <span className={"mammals-block"} onClick={() =>onAnimalGroupNavigate(animalGroups[0].anName,animalGroups[0].animalID)}>
                <img src = {animalIcons.mongoose_icon} className={"mongoose-img"} alt={"mongoose-icon"}/>
                <img src = {animalIcons.zebra_icon} className={"zebra-img"} alt={"zebra-icon"}/>
                {AnimalBlock(animalGroups[0].anName, animalGroups[0].animalID)}
                <img src = {animalIcons.mouse_icon} className={"mouse-img"} alt={"mouse-icon"}/>
                <img src = {animalIcons.monkey_icon} className={"monkey-img"} alt={"monkey-icon"}/>
           </span>
            <span className={"birds-block"} onClick={() =>onAnimalGroupNavigate(animalGroups[1].anName,animalGroups[1].animalID)}>
                <img src = {animalIcons.eagle_icon} className={"eagle-img"} alt={"eagle-icon"}/>
               <img src = {animalIcons.heron_icon} className={"heron-img"} alt={"heron-icon"}/>
               <img src = {animalIcons.owl_icon} className={"owl-img"} alt={"owl-icon"}/>
                {AnimalBlock(animalGroups[1].anName, animalGroups[1].animalID)}
               <img src = {animalIcons.goose_icon} className={"goose-img"} alt={"goose-icon"}/>
               <img src = {animalIcons.swift_icon} className={"swift-img"} alt={"swift-icon"}/>
               <img src = {animalIcons.bird_icon} className={"bird-img"} alt={"bird-icon"}/>
            </span>
           <span className={"reptiles-block"} onClick={() =>onAnimalGroupNavigate(animalGroups[2].anName,animalGroups[2].animalID)}>
               <img src = {animalIcons.chameleon_icon} className={"chameleon-img"} alt={"chameleon-icon"}/>
               <img src = {animalIcons.snake_icon} className={"snake-img"} alt={"snake-icon"}/>
               {AnimalBlock(animalGroups[2].anName,animalGroups[2].animalID)}
               <img src = {animalIcons.tortoise_icon} className={"tortoise-img"} alt={"tortoise-icon"}/>
               <img src = {animalIcons.gecko_icon} className={"gecko-img"} alt={"gecko-icon"}/>
           </span>
           <span className={"amphibians-block"} onClick={() =>onAnimalGroupNavigate(animalGroups[3].anName,animalGroups[3].animalID)}>
              <img src = {animalIcons.frog_icon} className={"frog-img"} alt={"frog-icon"}/>
              {AnimalBlock(animalGroups[3].anName,animalGroups[3].animalID)}
               <img src={animalIcons.toad_icon} className={"toad-img"} alt={"toad-icon"}/>
           </span>
        </div>
    </div>
    )
}