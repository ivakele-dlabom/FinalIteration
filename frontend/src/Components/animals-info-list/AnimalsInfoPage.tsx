//List of species under the selected animal type from the animal list page
import "./AnimalInfoPage.css"
import Navbar from "../navBar/NavBar.tsx";
import {useParams} from "react-router-dom";
import React, {type ReactNode, useEffect, useState} from "react";
import SpeciesBlock from "@/Components/animals-info-list/SpeciesBlock.tsx";
import {Search} from "lucide-react";

type SpeciesByAnGroupResponse ={
    speciesId: number;
    name: string;
    scientificName: string;
    type: string;
    hasImage: boolean;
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
        return <p className={"loading-page"}>Now loading animals list...</p>
    }

    if(error || !speciesList){
        return <p className={"error-page"}>{error || "Species list not found"}</p>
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

        // Build the flattened, ordered list of species exactly as they appear on the page
        // (type lists alphabetical, species alphabetical within each) so the species page
        // can offer prev/next navigation that matches this order. When searching, this
        // only includes the visible (matching) species.
        const orderedSpeciesIds: number[] = [];
        for(const type of sortedTypes){
            const typeItems = groupedByType.get(type) ?? [];
            for(const item of typeItems){
                if(query === "" || item.name.toLowerCase().includes(query))
                    orderedSpeciesIds.push(item.speciesId);
            }
        }

        return(
            <div className={"lists-container"}>
                {sortedTypes.map((type) => {
                    const items = groupedByType.get(type) ?? [];

                    // When searching, only show entries whose name matches the query.
                    const visibleItems = query === ""
                        ? items
                        : items.filter((item) => item.name.toLowerCase().includes(query) || item.type.toLowerCase().includes(query));

                    // Hide the whole list when none of its entries match the query.
                    if(visibleItems.length === 0)
                        return null;

                    return (
                        <List
                            key={type}
                            title={type}
                            items={visibleItems}
                            renderItem={(item: SpeciesByAnGroupResponse) =>
                                <SpeciesBlock key={item.speciesId} {...item} orderedSpeciesIds={orderedSpeciesIds}/>}/>
                    );
                })}
            </div>
        )
    }

  return (
   <div className={"animal-list-content-container"}>
       <Navbar/>

       <h1 className = "animals-page-heading">{anName.toUpperCase()}</h1>

       <form
           className="animals-search-form">

           <div className = "animal-search-container">
               <input
                   className = "animal-search-input"
                   type="text"
                   value={searchQuery}
                   onChange={(e) => setSearchQuery(e.target.value)}
                   placeholder = "Search for animals..."/>
               <button
                   type="submit"
                   aria-label="Search"
                   className="shrink-0 text-neutral-700 hover:text-neutral-900">
                   <Search className="h-5 w-5" />
               </button>
           </div>
       </form>
       <div className={"animal-list-container"}>
           {loadContent()}
       </div>
   </div>
  )
}
