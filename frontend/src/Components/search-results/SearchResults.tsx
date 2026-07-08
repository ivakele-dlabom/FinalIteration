//Results table when searching
import {useState} from "react";

type Species = {
    name: string,
    scientificName: string,
}

const[items,setItems] =useState([]);

//Temporary list for now, will read from a file with database entries later
const setupList = () =>{

    //Temp values for testing
    const tempList =[
        {name: "Cape Weaver", scientificName: "Ploceus capensis"},
        {name: "Southern Masked Weaver", scientificName: "Ploceus velatus"},
        {name: "Spectacled Weaver", scientificName: "Ploceus ocularis"},
        {name: "Grey Heron", scientificName: "Ardea cineria"}];

        // @ts-ignore
        setItems((prevItems) => [...prevItems,...tempList]);
};

//Search result table
export default function SearchResults(query: string) {
    setupList();

    const filteredResults = items.filter((item:Species) => {
        item.name.toLowerCase().includes(query.toLowerCase())
    });

    //When user selects a view button Will load related species page
    function handleOnClick() {

    }

    return(
        <div className = "search_table">
        <ul>
        {filteredResults.map((item:Species, index) => (
            <li key = {index}>
            <span>{item.name} {item.scientificName} </span>
            <button key = {index} onClick = {handleOnClick}>View</button>
            </li>
        ))}
        </ul>
        </div>
    )
}

