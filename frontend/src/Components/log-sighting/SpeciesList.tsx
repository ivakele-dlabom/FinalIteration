import {Search} from "lucide-react";
import {useState, useEffect} from "react";

type SpeciesSearchResponse ={
    speciesId: number;
    name: string;
    scientificName: string;
}

type SelectedSpeciesProps ={
    value: number;
    onChange: (speciesId: number) => void;
}

export default function SpeciesBlock({value, onChange}:SelectedSpeciesProps)
{const[filteredSuggestions, setFilteredSuggestions] = useState<SpeciesSearchResponse[]>([]);
 const[inputValue, setInputValue] = useState('');
 const[speciesList,setSpeciesList] = useState<SpeciesSearchResponse[] | []>([]); //Species list fetched from database
 const[loading,setLoading] = useState(true);
 const[error, setError] = useState("");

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
    }, [value]);

    if(loading){
        return <p>Now loading species list...</p>
    }

    if(error || !speciesList){
        return <p>{error || "Species list not found"}</p>
    }

    if(speciesList)
    {speciesList.sort((a,b) => a.name.localeCompare(b.name))}

 //Search functions
    const handleSearchSelect = (e: React.FormEvent) => {
        e.preventDefault();
        // TODO: wire up search logic. Display selected species in list

        console.log("searching for:",inputValue);

    };

 const handleChange = (event:any) =>{
     const inputValue = event.target.value;

     //Empty query
     if(inputValue === "")
     {setFilteredSuggestions([]);
     setInputValue("");}

     setInputValue(inputValue);

     //Filter on common name or scientific name
     const filteredSuggestions = speciesList.filter((suggestion) =>
         suggestion.name.toLowerCase().includes(inputValue.toLowerCase()) || suggestion.scientificName.toLowerCase().includes(inputValue.toLowerCase));

  setFilteredSuggestions(filteredSuggestions);
 }

const handleSelect = (value: SpeciesSearchResponse) => {
     setInputValue(value.name)
    setFilteredSuggestions([])
    setFilteredSuggestions([value]);//Set filtered suggestions list to given item
    onChange(value.speciesId);
}

const displayList = (list:SpeciesSearchResponse[]) =>{

     return (
         <ul className={"species-list"}>
             {list.map((item:SpeciesSearchResponse) => (
                 <li key={item.scientificName} className={"species-item"}
                 onClick={() => handleSelect(item)}>
                     <p className = "species-list-name">{item.name}</p>
                     <p className={"species-list-scientific-name"}>{item.scientificName}</p>
                 </li>
             ))}
         </ul>
     )
}

return (
    <div className = "species-container">
      <h2 className={"select-species-title"}>*SELECT SPECIES</h2>
        {/*Species Select*/}
        <form
            onSubmit = {handleSearchSelect}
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