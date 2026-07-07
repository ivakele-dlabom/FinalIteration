import Navbar from "../navBar/NavBar.tsx";
import SpeciesBlock from "./SpeciesBlock.tsx";
import SightingsList from "./SightingsList.tsx";

type Sighting = {
    location: string,
    date : string,
}

export default function ViewSightingPage(sightings: Sighting[],species:string)
{
   return(
       <div className={"sightings-page"}>
           <Navbar />
           {SpeciesBlock(species)}
           {SightingsList(sightings)}
       </div>
   )
}