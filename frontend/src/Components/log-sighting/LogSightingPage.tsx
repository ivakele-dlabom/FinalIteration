import Navbar from "../navBar/NavBar.tsx";
import SpeciesList from "./SpeciesList";
import InfoFields from "./InfoFields.tsx";

//Temp values for testing
const tempList =[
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
               {SpeciesList(tempList)}
               <InfoFields />
               {buttons}
           </div>

       </div>
   )
}