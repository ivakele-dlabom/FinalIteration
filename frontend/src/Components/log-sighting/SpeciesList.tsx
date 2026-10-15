import {Search, Image as ImageIcon, X} from "lucide-react";
import {useState, useEffect} from "react";
import {useAuthImage} from "@/lib/useAuthImage.ts";

type SpeciesSearchResponse ={
    speciesId: number;
    name: string;
    scientificName: string;
    animalType: string;
}

type SelectedSpeciesProps ={
    value: number;
    onChange: (speciesId: number) => void;
}

// Row that can toggle an inline species image open/closed.
function SpeciesRow({item, isSelected, onSelect}: {
    item: SpeciesSearchResponse;
    isSelected: boolean;
    onSelect: (item: SpeciesSearchResponse) => void;
}) {
    const [showImage, setShowImage] = useState(false);
    const imageSrc = useAuthImage(showImage ? `/api/species/${item.speciesId}/photos/first` : null);

    const toggleImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        setShowImage(prev => !prev);
    };

    return (
        <li
            className={isSelected ? "species-item species-item-selected" : "species-item"}
            onClick={() => onSelect(item)}>
            <div className="species-item-row">
                <div className="species-item-text">
                    <p className="log-species-list-name">{item.name}</p>
                    <p className="log-species-list-scientific-name">{item.scientificName}</p>
                </div>
                <button
                    type="button"
                    className="species-view-image-button"
                    aria-label={showImage ? "Hide image" : "View image"}
                    onClick={toggleImage}>
                    {showImage ? <X className="h-5 w-5"/> : <ImageIcon className="h-5 w-5"/>}
                </button>
            </div>
            {showImage && imageSrc && (
                <img className="species-item-image" src={imageSrc} alt={item.name}/>
            )}
        </li>
    );
}

export default function SpeciesBlock({value, onChange}:SelectedSpeciesProps)
{const[filteredSuggestions, setFilteredSuggestions] = useState<SpeciesSearchResponse[]>([]);
 const[inputValue, setInputValue] = useState('');
 const[speciesList,setSpeciesList] = useState<SpeciesSearchResponse[] | []>([]); //Species list fetched from database
 const[loading,setLoading] = useState(true);
 const[error, setError] = useState("");
 // Tracks the last species we auto-prefilled so we don't override the user's typing.
 const[prefilledId, setPrefilledId] = useState(0);

 //Fetch speciesList
    useEffect(() => {
        const token = localStorage.getItem("token");
        const fetchSpeciesList = async () =>{
            try{
              const response = await fetch (`http://localhost:8089/api/species/search-list`,{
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

              const data: SpeciesSearchResponse[] = await response.json();
              setSpeciesList(data);}
            catch (err)
            {setError("Could not connect to the server:" + err +"\n");
            console.error(err);}
            finally{
                setLoading(false);}
        };

        fetchSpeciesList()
    }, []);

    // When a species is selected/preselected (via the value prop) and the list is
    // loaded, show its common name in the search bar and narrow the list to it.
    useEffect(() => {
        if(value && value !== prefilledId && speciesList.length > 0) {
            const selected = speciesList.find(item => item.speciesId === value);
            if(selected) {
                setInputValue(selected.name);
                setFilteredSuggestions([selected]);
                setPrefilledId(value);
            }
        }
    }, [value, speciesList, prefilledId]);

    if(loading){
        return <p className={"loading-page"}>Now loading species list...</p>
    }

    if(error || !speciesList){
        return <p className={"error-page"}>{error || "Species list not found"}</p>
    }

    if(speciesList)
    {speciesList.sort((a,b) => a.name.localeCompare(b.name))}

 //Search functions
 const handleChange = (event:any) =>{
     const inputValue = event.target.value;

     //Empty query
     if(inputValue === "")
     {setFilteredSuggestions([]);
     setInputValue("");}

     setInputValue(inputValue);

     //Filter on common name or animal type
     const filteredSuggestions = speciesList.filter((suggestion) =>
         suggestion.name.toLowerCase().includes(inputValue.toLowerCase()) || suggestion.animalType.toLowerCase().includes(inputValue.toLowerCase())
     );

  setFilteredSuggestions(filteredSuggestions);
 }

const handleSelect = (selected: SpeciesSearchResponse) => {
    // Clicking the already-selected item deselects it: reset the selection,
    // clear the search text and show the whole unfiltered list again.
    if (selected.speciesId === value) {
        onChange(0);
        setInputValue("");
        setFilteredSuggestions([]);
        setPrefilledId(0);
        return;
    }

    onChange(selected.speciesId);
    setInputValue(selected.name);
    setFilteredSuggestions([selected]);
    setPrefilledId(selected.speciesId);
}

const displayList = (list:SpeciesSearchResponse[]) =>{
     return (
         <ul className={"species-list"}>
             {list.map((item:SpeciesSearchResponse) => (
                 <SpeciesRow
                     key={item.speciesId}
                     item={item}
                     isSelected={item.speciesId === value}
                     onSelect={handleSelect}
                 />
             ))}
         </ul>
     )
}

return (
    <div className = "species-container">
      <h2 className={"select-species-title"}>*SELECT SPECIES</h2>
        {/*Species Select*/}
        <form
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
            </div>
        </form>
        {/*Species List*/}
       <div className={"species-list-container"}>
        <h2 className={"species-list-title"}>SPECIES LIST</h2>
           <div className={"species-list"}>
        {filteredSuggestions.length > 0  ?
            (displayList(filteredSuggestions)):
                (displayList(speciesList))}</div>
       </div>
    </div>
)

}
