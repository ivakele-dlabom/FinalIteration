import Navbar from "../navBar/NavBar.tsx";
import SpeciesBlock from "./SpeciesBlock.tsx";
import SightingsList from "./SightingsList.tsx";
import DeleteSightingModal from "../delete-sighting/DeleteSightingModal.tsx"
import "./ViewSightingPage.css"
import {useState} from "react";

type Sighting = {
    location: string;
    date: string;
}

type SightingEntry = {
    species: string;
    location: string;
    date: string;
    entryNum: number;
}

const testList =[
    {location: "South Campus", date: "14 April 2026" },
    {location: "South Campus", date: "14 April 2026"},
    {location: "South Campus", date: "16 April 2026"},
    {location: "North Campus", date: "2 May 2026"},
    {location: "South Campus", date: "25 May 2026"},
]

export default function ViewSightingPage(sightings: Sighting[],species:string)
{ //Delete confirmation modal logic
    const[isModalOpen, setIsModalOpen] = useState<boolean>(false);

    const handleShowModal = () => {
        setIsModalOpen(true);
    }

    const handleCloseModal = () => {
        setIsModalOpen(false);
    }

    //Todo navigate to edit sighting page
    const handleEditOpen = () =>{

    }

    //todo wire up to delete logic
    const handleDeleteSighting = () =>{

    }

    const sightingTest: SightingEntry ={
        species: "MartialEagle",
        location: "South Campus",
        date: "14 April 2026",
        entryNum: 1
    }

   return(
       <div className={"sightings-page"}>
           {isModalOpen && <DeleteSightingModal sightingEntry = {sightingTest} onClose = {handleCloseModal} onConfirm={handleDeleteSighting} />}
           <Navbar />
          <div className={"sightings-container"}>
           {SpeciesBlock(species)}
           {SightingsList(sightings,handleCloseModal,handleDeleteSighting,handleEditOpen,handleShowModal)}
          </div>
       </div>
   )
}