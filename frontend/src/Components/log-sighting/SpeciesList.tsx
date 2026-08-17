import {Search} from "lucide-react";
import {useState, useEffect} from "react";

type Species = {
    name: string,
    scientificName: string,
}
//Temp list for now
const tempList: Species[] = [
    {name: "Cape Weaver", scientificName: "Ploceus capensis"},
    {name: "Southern Masked Weaver", scientificName: "Ploceus velatus"},
    {name: "Spectacled Weaver", scientificName: "Ploceus ocularis"},
    {name: "Southern Dwarf Chameleon", scientificName: "Bradypodion ventrale"},
    {name: "Spotted thick-toed gecko", scientificName: "Pachydactylus maculatus"},
    {name: "Angulate tortoise", scientificName: "Chersina angulata"},
    {name: "Parrot-beaked tortoise", scientificName: "Homopus angulata"},
    {name: "Algoa dwarf burrowing skink", scientificName: "Sceltoes anguina"},
    {name: "Mole Snake", scientificName: "Pseudaspis cana",},
    {name: "Helmeted Turtle", scientificName: "Pelomedusa subrufa",}
]

tempList.sort((a, b) => a.name.localeCompare(b.name));


export default function SpeciesBlock()
{const[filteredSuggestions, setFilteredSuggestions] = useState<Species[]>([]);
 const[inputValue, setInputValue] = useState('');
 const[speciesList,setSpeciesList] = useState<Species[]>([]);
 const[loading,setLoading] = useState(true);
 const[error, setError] = useState(null);

 useEffect(() =>{
     async function fetchSpecies(){
         try{
             const response = await fetch("/api/species/species-search")

             if(!response.ok)
                 throw new Error("Failed to fetch species");

             const data = await response.json();
             setSpeciesList(data);
         }
         catch(err:any)
         {setError(err.message);}
         finally {
             setLoading(false)
         }
     }

     fetchSpecies();
 },[]);

 if(loading)
     return <p>Loading species list...</p>;

    if(error)
        return <p>Error: {error}</p>

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        // TODO: wire up search logic
        console.log("searching for:",inputValue);

    };

 const handleChange = (event:any) =>{
     const inputValue = event.target.value;

     //Empty query
     if(inputValue === "")
     {setFilteredSuggestions([]);
     setInputValue("");}

     setInputValue(inputValue);

     const filteredSuggestions = tempList.filter((suggestion) =>
         suggestion.name.toLowerCase().includes(inputValue.toLowerCase()));

  setFilteredSuggestions(filteredSuggestions);
 }

const handleSelect = (value: Species) => {
     setInputValue(value.name)
    setFilteredSuggestions([])
}

const displayList = (list:Species[]) =>{

    const toggleSelected = {}

     return (
         <ul className={"species-list"}>
             {list.map((item:Species, index) => (
                 <li key={index} className={"species-item"}
                 onClick={() => toggleSelected}
                 >
                     <p className = "species-name">{item.name}</p>
                     <p className={"species-scientific-name"}>{item.scientificName}</p>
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