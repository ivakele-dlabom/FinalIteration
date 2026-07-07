//
import NavBar from "./Components/NavBar.tsx";

function AnimalBlock(name: any)
{return(
    <header className="animalblock">{name}
        <div className = "block">
            <h1 className= "block_title">
                {name}
            </h1>
            <button aria-label = {"View " + name}> {"View " + name}</button>
        </div>
    </header>
)
}

function AnimalsMenu()
{
   return (
       <>
           <NavBar />
           <h1>Explore by animal type</h1>
           <div>
               <AnimalBlock name = "Mammals" />
                <AnimalBlock name = "Birds" />
               <AnimalBlock name = "Reptiles" />
               <AnimalBlock name = "Amphibians" />
           </div>
       </>
       )

}

export default AnimalsMenu;