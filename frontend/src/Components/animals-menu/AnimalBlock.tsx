//Displays block component for the animal lists
export default function AnimalBlock(name: any)
{
    return (
        //Load images for left and right of block

        <div className="animal-block">
            <h2 className={"block-title"}>{name}</h2>
            <button type = "submit" className = {"view-button"} >View {name}</button>
        </div>
    )

}