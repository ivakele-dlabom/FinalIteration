import {Trash2} from "lucide-react";
import {useEffect, useState} from "react";
import {useParams} from "react-router-dom";
import type {SightingsSummary} from "@/Components/view-sighting/SightingType.ts";

type Sighting = {
    location: string;
    date: string;
}


export default function SightingsList(
                                      handleCloseModal,
                                      handleDeleteSighting,
                                      handleEditOpen,
                                      handleShowModal) {

   const[sightings,setSightings] = useState<SightingsSummary[]>([]);
   const {userId, speciesId} = useParams<{userId: string, speciesId:string}>();

    useEffect(() => {
        fetch(`http://localhost:8080/api/life-list/${userId}/species/${speciesId}`)
            .then(response => response.json())
            .then(data => setSightings(data));
    }, [userId,speciesId]);

    return (
        <div className="sightings-list">
            <h2 className={"sightings-title"}>RECORDED SIGHTINGS</h2>
            {sightings.map((sightings,index) => (
                <div key = {index}>
                    <p className={"sighting-location"}>{index +1}. {sightings.location}</p>
                   <div className={"sighting-bottom"}>
                    <p className={"sighting-date"}>{sightings.sightingDate}</p>
                       <div className={"buttons"}>
                           {sightings.pictureURL && (
                               <div>
                                   <strong>Your picture:</strong><br/>
                                   <img src = {`data:image/png;base64,${sightings.pictureURL}`}
                                        alt = "SightingImg"/>
                               </div>
                           )}
                           <button className = {"sighting-edit-button"}
                                   value={index}
                                   onClick ={handleEditOpen}>Edit</button>
                           <button className = {"sighting-delete-button"}
                                   onClick = {handleShowModal}
                                   value = {index}> <Trash2 className = "sighting-delete-symbol"/></button>
                       </div>
                    </div>
                </div>
            ))}
        </div>
    )
}