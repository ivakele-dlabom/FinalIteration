type Species = {
    name: string,
    scientificName: string,
}

//Temp list for now
const tempList = [
    {name: "Southern Dwarf Chameleon",
        scientificName: "Bradypodion ventrale"},
    {name: "Spotted thick-toed gecko",
        scientificName: "Pachydactylus maculatus"},
    {name: "Angulate tortoise",
        scientificName: "Chersina angulata"},
    {name: "Parrot-beaked tortoise",
        scientificName: "Homopus angulata"},
    {name: "Algoa dwarf burrowing skink",
        scientificName: "Sceltoes anguina"},
    {name: "Mole Snake",
        scientificName: "Pseudaspis cana",
    },
    {name: "Helmeted Turtle",
        scientificName: "Pelomedusa subrufa",}
]

tempList.sort((a, b) => a.name.localeCompare(b.name))

export default function SpeciesList(){

    return (
        <div className={"species-list"}>
            <h2 className={"list-title"}>SPECIES LIST</h2>
            {tempList.map((item:Species, index) => (
                <div key={index}>
                    <p className = "entry_name">{item.name}</p>
                    <p className = "scientific-name">{item.scientificName}</p>
                </div>
            ))}
        </div>
    )
}