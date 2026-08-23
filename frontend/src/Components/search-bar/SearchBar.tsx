import React, {useEffect, useState} from 'react';
import "./SearchBar.css"
import {Search} from "lucide-react";
import type {SpeciesDetails} from "SearchEntryDetails.ts"
import {useNavigate} from "react-router-dom";

type SpeciesResponse = {
    name: string,
    scientificName: string,
}

//Empty default item
const emptySpecies: SpeciesDetails ={
    commonName: "",
    scientificName: "",
}

    const SearchBar = () => {
        //Data pulled from the database
        const[speciesList, setSpeciesList] = useState<SpeciesResponse[]>([]);

        //Navigation and error/loading handling
        const navigate = useNavigate();
        const[loading, setLoading] = useState(true);
        const [loadError, setLoadError] = useState("");

        //Search suggestion list
        const[filteredSuggestions, setFilteredSuggestions] = useState<SpeciesResponse[] | null>([]);
        const[inputValue, setInputValue] = useState('');

        const handleSearch = (e: React.FormEvent) => {
            e.preventDefault();
            // TODO: wire up search logic
            console.log("searching for:",inputValue);

        };

        //Fetch search list data
        useEffect(() => {

            const fetchSpeciesList = async () => {
               try{
                const token = localStorage.getItem("token");
                const response = await fetch("http://localhost:8089/api/species/species-search", {
                    method: "GET",
                });

                if(!response.ok){
                    setLoadError("Failed to fetch the search list");
                    return;
                }

                const data: SpeciesResponse[] = await response.json()
                setSpeciesList(data);
            }
            catch (err){
                setLoadError("Could not connect to the database");
                console.error(err);
            }
            finally
               {setLoading(false)}
            };
            fetchSpeciesList();
        },speciesList);

        if(loading) {
           return <p>Loading search bar</p>
        }

        if(loadError)
            return <p>{loadError}</p>

        //Search logic
        //Update search query
        const handleChange = (event) => {
            const inputValue = event.target.value;

            if (inputValue === '')
            {setFilteredSuggestions([])
            setInputValue("")
            return}

            setInputValue(inputValue);

            const filteredSuggestions = speciesList.filter((suggestion) =>
            suggestion.name.toLowerCase().includes(inputValue.toLowerCase())
            );
            setFilteredSuggestions(filteredSuggestions);
        }

        //Select item and hide suggestions.
        //Todo call search function
        const handleSelect = (value:SpeciesResponse) => {
            setInputValue(value.name)
            setFilteredSuggestions([]);
        }

        //Search bar
        return(
           <form
               onSubmit = {handleSearch}
           className="search-form">

            <div className = "searchbar-container"
            >
                <input
                    className = "searchbar-input"
                    type="text"
                    value={inputValue}
                    onChange={handleChange}
                    placeholder = "Search for animals..."/>
                <button
                    type="submit"
                    aria-label="Search"
                    className="shrink-0 text-neutral-700 hover:text-neutral-900"
                >
                    <Search className="h-5 w-5" />
                </button>
                <ul className = "suggestions-list">
                    {filteredSuggestions.map((suggestion, index) => (
                        <li key={index} className = "suggestion-item" onClick={() => handleSelect(suggestion)}>
                            <p className = "suggestion-name">{suggestion.name}</p>
                           <p className={"suggestion-scientific-name"}>{suggestion.scientificName}</p>
                        </li>
                    ))}
                </ul>
            </div>
           </form>
        )
    }
export default SearchBar;

