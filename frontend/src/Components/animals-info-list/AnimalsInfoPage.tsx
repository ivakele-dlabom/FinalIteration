//List of species under the selected animal type from the animal list page
import "./AnimalInfoPage.css"
import Navbar from "../navBar/NavBar.tsx";
import {useParams} from "react-router-dom";
import FetchSpeciesForAnimal from "@/Components/animals-info-list/FetchSpeciesForAnimal.tsx";
import LoadContent from "@/Components/animals-info-list/LoadContent.tsx";


export default function AnimalsInfoPage(){
const {anName, animalId} = useParams();

  return (
   <div className={"container"}><Navbar/>
       <h1 className = "page-heading">{anName}</h1>
       <div className={"animal-list-container"}>
      {LoadContent(anName as string)}
    </div>
   </div>
  )
}


