import Navbar from "../navBar/NavBar.tsx";
import SelectSpeciesBlock from "./SelectSpeciesBlock.tsx";
import InfoFields from "./InfoFields.tsx";

type Species ={
    name: string
    scientificName: string
}

//Temp values for testing
const tempList: Species[] = [
    {name: "Cape Weaver", scientificName: "Ploceus capensis"},
    {name: "Southern Masked Weaver", scientificName: "Ploceus velatus"},
    {name: "Spectacled Weaver", scientificName: "Ploceus ocularis"},
    {name: "Grey Heron", scientificName: "Ardea cineria"}];

export default function LogSightingPage() {
    const buttons =
        <span className={"buttons"}>
          <button className = {"log-button"}>LOG SIGHTING</button>
          <button className = {"cancel-button"}>CANCEL</button>
        </span>;


   return (
       <div className={"log-container"}>
           <Navbar />
           <h2 className={"log-title"}>LOG YOUR SIGHTING</h2>
           <span className={"info-text"}>*indicates required field</span>
           <div className = "log-components">
               {SelectSpeciesBlock(tempList)}
               <InfoFields />
               {buttons}
           </div>

       </div>
   )
}