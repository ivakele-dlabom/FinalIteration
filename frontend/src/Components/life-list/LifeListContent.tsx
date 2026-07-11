//List of all observations for a given user


//type Species =
 //   {name: string,
 //    observations: string
 //   }

//Temporary array for testing displays
const testingList = [
    {name: "Animal A",
        observations: "1 observation",},

    {name: "Animal B",
        observations: "3 observation",},

    {name: "Animal C",
        observations: "2 observation",}]

export default function LifeListContent()
{//View button clicked, display corresponding sighting page
    const handleClick = (selected:any) => {
        //setSelectedSpecies(selected)
        console.log(selected);
    }

    //Update list from database based on entries for current user


        //To be updated with database content based on userID
        //Sighting entry
        // [speciesList, setSpeciesList] = useState<Species[]>()

        //When an entry is selected, use for loading correct page
       // const [selectedSpecies, setSelectedSpecies] = useState<Species[]>()


    return (
        <div className={"list_content"}>
        <h2 className= "list_title">YOUR LIFE LIST</h2>
            {testingList.map((species, index) => (
             <ol key={index}>
                 <p className = "entry_name">{index +1}. {species.name}</p>
                 <div className = "bottom-container">
                 <p className="entry_count">{species.observations}</p>
                 <button key = {index} className = "view_button"
                         onClick={handleClick}>View</button>
                 </div>
             </ol>
            ))
            }

        </div>
    )
}


