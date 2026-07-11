//List of species under the selected animal type from the animal list page
import LoadContent from "./LoadContent.tsx";
import "./AnimalInfoPage.css"
import Navbar from "../navBar/NavBar.tsx";

export default function AnimalsInfoPage(type: string){
  return (
   <div className={"container"}><Navbar/>
       <h1 className = "page-heading">{type}</h1>
       <div className={"animal-list-container"}>
      {LoadContent(type)}
    </div>
   </div>
  )
}


