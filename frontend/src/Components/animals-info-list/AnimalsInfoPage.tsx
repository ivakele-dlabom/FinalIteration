//List of species under the selected animal type from the animal list page
import LoadContent from "./LoadContent.tsx";

export default function AnimalsInfoPage(type: string){
  return (
    <div>
      <h1 className = "page-heading">{type}</h1>
      {LoadContent(type)}
    </div>
  )
}


