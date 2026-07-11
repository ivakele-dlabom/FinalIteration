import Navbar from "../navBar/NavBar.tsx";
import SpeciesBlock from "./SpeciesBlock.tsx";
import SightingsList from "./SightingsList.tsx";
import "./ViewSightingPage.css"

type Sighting = {
    location: string,
    date : string,
}

const testList =[
    {location: "South Campus", date: "14 April 2026"},
    {location: "South Campus", date: "14 April 2026"},
    {location: "South Campus", date: "16 April 2026"},
    {location: "North Campus", date: "2 May 2026"},
    {location: "South Campus", date: "25 May 2026"},
]

export default function ViewSightingPage(sightings: Sighting[],species:string)
{
   return(
       <div className={"sightings-page"}>
           <Navbar />
          <div className={"sightings-container"}>
           {SpeciesBlock(species)}
           {SightingsList(sightings)}
          </div>
       </div>
   )
}