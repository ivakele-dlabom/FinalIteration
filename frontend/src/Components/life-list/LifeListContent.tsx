//List of all observations for a given user


// Species =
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
        <div>

        <h3 className= "list-title">Your Life List</h3>
            {testingList.map((species, index) => (
             <div key={index}>
                 <span className = "entry-name">{species.name}</span>
                 <span className="entry-count">{species.observations}</span>
                 <button key = {index} name = "view-button"
                         onClick={handleClick}>View</button>
             </div>
            ))
            }

        </div>
    )
}


