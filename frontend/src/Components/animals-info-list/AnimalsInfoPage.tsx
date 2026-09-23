//List of species under the selected animal type from the animal list page
import "./AnimalInfoPage.css"
import Navbar from "../navBar/NavBar.tsx";
import {useParams} from "react-router-dom";
import React, {type ReactNode, useEffect, useState} from "react";
import SpeciesBlock from "@/Components/animals-info-list/SpeciesBlock.tsx";

type SpeciesByAnGroupResponse ={
    speciesId: number;
    name: string;
    scientificName: string;
    type: string;
    image: string;
}

type ListProps<T> ={
    title: string,
    items: T[],
    renderItem: (item: T) => React.ReactNode,
};

function List<SpeciesByAnGroupResponse>({title,items,renderItem}: ListProps<SpeciesByAnGroupResponse>) {
    return(
        <div style={{ marginBottom: "1rem"}} className="list">
            <h3 className={"list-title"}>{title}</h3>
            <ul className={"animals-list"}>
                {items.map((item, index) => (
                    <li key={index} className={"list-item"}>{renderItem(item)}</li>
                ))}
            </ul>
        </div>
    )
}

export default function AnimalsInfoPage(){
const {anName, animalId} = useParams();
const[speciesList, setSpeciesList] = useState<SpeciesByAnGroupResponse[]>();
const [loading, setLoading] = useState(true)
const [error, setError] = useState("");
const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        async function  fetchSpeciesList(){
            const token = localStorage.getItem("token");
            try {
                const response = await fetch(`http://localhost:8089/api/species/by-animal-group/${animalId}`,{
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    }
                });

                console.log(response.status);
                if(!response.ok){
                    setError(`Could not load the species list. ${response.status}`)
                    return;
                }
                const data: SpeciesByAnGroupResponse[] = await response.json();
                setSpeciesList(data);
            }
            catch (err)
            {setError("Could not connect to the server:" + err +"\n");
                console.error(err);}
            finally{
                setLoading(false);}
        }

        fetchSpeciesList();
    }, [animalId]);

    if(loading){
        return <p>Now loading animals list...</p>
    }

    if(error || !speciesList){
        return <p>{error || "Species list not found"}</p>
    }

    // Each distinct type becomes a list titled with that type, sorted alphabetically.
    function loadContent(): ReactNode{
        if(!speciesList)
            return;

        //Sort alphabetical names
        speciesList.sort((a,b) => a.name.localeCompare(b.name));

        // Group species by their type value.
        const groupedByType = new Map<string, SpeciesByAnGroupResponse[]>();
        for(const species of speciesList){
            const existing = groupedByType.get(species.type);

            if(species.type != "N.A.")
            {
                if(existing)
                    existing.push(species);
                else
                    groupedByType.set(species.type, [species]);
            }
        }

        // Distinct types sorted alphabetically so lists display in order.
        const sortedTypes = Array.from(groupedByType.keys()).sort((a, b) => a.localeCompare(b));

        const query = searchQuery.trim().toLowerCase();

        return(
            <div className={"lists-container"}>
                {sortedTypes.map((type) => {
                    const items = groupedByType.get(type) ?? [];

                    // When searching, only show a list if one of its entries' names matches the query.
                    if(query !== "" && !items.some((item) => item.name.toLowerCase().includes(query)))
                        return null;

                    return (
                        <List
                            key={type}
                            title={type}
                            items={items}
                            renderItem={(item: SpeciesByAnGroupResponse) => SpeciesBlock(item)}/>
                    );
                })}
            </div>
        )
    }

  return (
   <div className={"animal-list-content-container"}>
       <Navbar/>

       <h1 className = "animals-page-heading">{anName}</h1>
       <div className={"animal-search-container"}>
           <input
               className={"animal-search-input"}
               type={"text"}
               value={searchQuery}
               placeholder={"Search for animals..."}
               onChange={(e) => setSearchQuery(e.target.value)}/>
       </div>
       <div className={"animal-list-container"}>
           {loadContent()}
       </div>
   </div>
  )
}
