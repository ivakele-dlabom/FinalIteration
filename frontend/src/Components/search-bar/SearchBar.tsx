import React, {useEffect, useState} from 'react';
import "./SearchBar.css"
import {Search} from "lucide-react";
import {useNavigate} from "react-router-dom";

type SpeciesSearchResponse ={
    speciesId: number;
    name: string;
    scientificName: string;
}

    const SearchBar = () => {
        //Data pulled from the database
        const[speciesList, setSpeciesList] = useState<SpeciesSearchResponse[]>([]);

        //Navigation and error/loading handling
        const navigate = useNavigate();
        const[loading, setLoading] = useState(true);
        const [loadError, setLoadError] = useState("");

        //Search suggestion list
        const[filteredSuggestions, setFilteredSuggestions] = useState<SpeciesSearchResponse[]>([]);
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
                const response = await fetch("http://localhost:8089/api/species/search-list", {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    }
                });

                if(!response.ok){
                    setLoadError(`Could not load the search bar list. ${response.status}`);
                    return;
                }

                const data: SpeciesSearchResponse[] = await response.json()
                setSpeciesList(data);
            }
            catch (err){
                setLoadError("Could not connect to the server" + err +"\n");
                console.error(err);
            }
            finally
               {setLoading(false)}
            };
            fetchSpeciesList();
        },[]);

        if(loading) {
           return <p>Loading search bar</p>
        }

        if(loadError || ! speciesList)
            return <p>{loadError}</p>

        //Search logic
        //Update search query
        const handleChange = (event:any) => {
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
        const handleSelect = (value:SpeciesSearchResponse) => {
            setInputValue(value.name)
            setFilteredSuggestions([]);
            navigate(`/species-info/${value.speciesId}`)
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
                    {
                        filteredSuggestions.map((suggestion, index) => (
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

