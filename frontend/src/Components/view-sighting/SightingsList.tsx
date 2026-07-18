import React, {useState} from "react";
import {Trash2} from "lucide-react";

type Sighting = {
    location: string;
    date: string;
}

export default function SightingsList(sightings: Sighting[],
                                      handleCloseModal,
                                      handleDeleteSighting,
                                      handleEditOpen,
                                      handleShowModal) {

    return (
        <div className="sightings-list">
            <h2 className={"sightings-title"}>RECORDED SIGHTINGS</h2>
            {sightings.map((sightings,index) => (
                <div key = {index}>
                    <p className={"sighting-location"}>{index +1}. {sightings.location}</p>
                   <div className={"sighting-bottom"}>
                    <p className={"sighting-date"}>{sightings.date}</p>
                       <div className={"buttons"}>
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