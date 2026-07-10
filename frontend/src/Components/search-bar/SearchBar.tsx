import React, { useState } from 'react';
import "./SearchBar.css"
import {Search} from "lucide-react";

type Species = {
    name: string,
    scientificName: string,
}

    const SearchBar = ({suggestions}) => {
        const[filteredSuggestions, setFilteredSuggestions] = useState<Species[]>([]);
        const[inputValue, setInputValue] = useState('');

        const handleSearch = (e: React.FormEvent) => {
            e.preventDefault();
            // TODO: wire up search logic
            console.log("searching for:",inputValue);

        };

        const handleChange = (event) => {
            const inputValue = event.target.value;


            if (inputValue === '')
            {setFilteredSuggestions([])
            setInputValue("")
            return}

            setInputValue(inputValue);

            const filteredSuggestions = suggestions.filter((suggestion) =>
            suggestion.name.toLowerCase().includes(inputValue.toLowerCase())
            );
            setFilteredSuggestions(filteredSuggestions);
        }

        //Select item and hide suggestions.
        //Todo call search function
        const handleSelect = (value:Species) => {
            setInputValue(value.name)
            setFilteredSuggestions([]);
        }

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

