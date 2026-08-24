import Navbar from "../navBar/NavBar.tsx";
import SpeciesBlock from "./SpeciesBlock.tsx";
import SightingsList from "./SightingsList.tsx";
import DeleteSightingModal from "../delete-sighting/DeleteSightingModal.tsx"
import "./ViewSightingPage.css"
import {useState} from "react";
import {useNavigate} from "react-router-dom";


type SightingEntry = {
    species: string;
    location: string;
    date: string;
    entryNum: number;
}

//const testList =[
//    {location: "South Campus", date: "14 April 2026" },
//    {location: "South Campus", date: "14 April 2026"},
//    {location: "South Campus", date: "16 April 2026"},
//    {location: "North Campus", date: "2 May 2026"},
//    {location: "South Campus", date: "25 May 2026"},
//]

export default function ViewSightingPage()
{ //Delete confirmation modal logic
    const[isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const navigate = useNavigate();

    const handleShowModal = () => {
        setIsModalOpen(true);
    }

    const handleCloseModal = () => {
        setIsModalOpen(false);
    }

    //Todo navigate to edit sighting page
    const handleEditOpen = () =>{
       // navigate(`/update-sighting/${sightingId}`)
    }

    //todo wire up to delete logic
    const handleDeleteSighting = () =>{
        //navigate({"/{speciesId}"})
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
           {SpeciesBlock(sightingTest.species)}
           {SightingsList(handleEditOpen,handleShowModal)}
          </div>
       </div>
   )
}