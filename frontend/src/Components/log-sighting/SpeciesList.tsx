import {Search} from "lucide-react";
import {useState} from "react";

type Species ={
    name: string
    scientificName: string
}



const [query, setQuery] = useState("");
const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: wire up search logic
    console.log("searching for:", query);

};

function SearchBar()
{return (
<div className = {"search-options"}>
    <h2 className = {"search-title"}>*SELECT SPECIES</h2>
    <form
        onSubmit={handleSearch}
        className="flex-1 max-w-md hidden sm:block"
    >
        <div className="flex items-center gap-3 rounded-full bg-white px-5 py-2.5 shadow-sm">
            <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for animal..."
                className="w-full bg-transparent text-neutral-700 placeholder:text-neutral-400 outline-none text-sm"
            />
            <button
                type="submit"
                aria-label="Search"
                className="shrink-0 text-neutral-700 hover:text-neutral-900"
            >
                <Search className="h-5 w-5" />
            </button>
        </div>
    </form>
</div>
    )
}

export default function SpeciesList(speciesList: Species[]) {

    return(
     <div className={"species-fields"}>
         <SearchBar/>
         <div className = {"species-list"}>
         <h2 className="list-title">SPECIES LIST</h2>
         {speciesList.map((species,index) => (
             <li key={index}>
              <p className={"species-name"}>{species.name}</p>
              <p className={"scientific-name"}>{species.scientificName}</p>
             </li>

         ))};
         </div>
     </div>
    )
}