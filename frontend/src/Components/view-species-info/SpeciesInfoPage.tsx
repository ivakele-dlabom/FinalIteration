import Navbar from "../navBar/NavBar.tsx";
import "./SpeciesInfoPage.css"
import {useState} from "react";

type SpeciesResponse ={
    animalID: number;
    commonName: string,
    scientificName: string,
    generalInfo: string,
    sizeInfo: string;
    voiceInfo: string;
    dietInfo: string;
    habitatInfo: string;
    generalHabitsInfo: string;
    featuresInfo: string;
    breedingInfo: string;
    similarSpecies: string[];
    rangeInfo: string;
    iUCNStatus: string;
    animalType: string;
    speciesImageURL: string;
    rangeMapURL: string;
}

export default function SpeciesInfoPage() {
    const[species, setSpecies] = useState<SpeciesResponse>()

    //Todo link up to logic. get corresponding animalID, fetch from database and reload page
    const getPrevSpeciesPage ={

    }

    const getNextSpeciesPage ={

    }

    const leftSpeciesPage = () =>
        {return(
            <div className={"left-species-info-body"}>
                <h2 className = {"species-page-title"}>{species.commonName.toUpperCase()}</h2>
                <img className = {"species-page-icon"} src={species.speciesImageURL}  alt={species.commonName}/>
                <h2 className={"species-information-title"}>INFORMATION</h2>
                    <div className={"species-info-block"}>
                        <p className={"species-info-title"}>Common name: <span className={"species-info-content"}>{species.commonName}</span></p>
                        <p className={"species-info-title"}>Scientific name: <span className={"species-info-content"}>{species.scientificName}</span></p>
                        <p className={"species-info-title"}>Size: <span className={"species-info-content"}>{species.sizeInfo}</span></p>
                        <p className={"species-info-title"}>Voice: <span className={"species-info-content"}>{species.voiceInfo}</span></p>
                        <p className={"species-info-title"}>Breeding: <span className={"species-info-content"}>{species.breedingInfo}</span></p>
                    </div>
                <button className = {"previous-species-button"}>PREVIOUS SPECIES</button>
            </div>
        )
        }

    const middleSpeciesPage = () =>{
        return(
            <div className={"middle-species-info-body"}>
                <div className={"species-log-sighting-container"}>
                    <h2 className={"species-log-title"}>IS THIS YOUR {species.animalType}?</h2>
                    <button className = {"species-page-log-button"}>LOG SIGHTING</button>
                </div>
                <div className={"general-info-block"}>
                    <p className={"species-info-title"}>General Info: <span className={"species-info-content"}>{species.generalInfo}</span></p>
                </div>
                <div className={"identifying-features-block"}>
                    <p className={"species-info-title"}>Identifying features: <span className={"species-info-content"}>{species.featuresInfo}</span></p>
                </div>
                <div className={"habitat-block"}>
                    <p className={"species-info-title"}>Habitat: <span className={"species-info-content"}>{species.habitatInfo}</span></p>
                </div>
                <div className={"general-habits-info"}>
                    <p className={"species-info-title"}>General Habits: <span className={"species-info-content"}>{species.generalHabitsInfo}</span></p>
                </div>

                <div className={"similar-species-block"}>
                    <p className={"similar-species-title"}>Similar species: </p>
                    {species.similarSpecies.map(similarSpecies =>(
                        <span className = {"similar-species-item"}>{similarSpecies}, </span>
                    ))}
                </div>

            </div>
        )
    }

    const rightSpeciesPage = () =>{
        return(
            <div className={"right-species-info-body"}>
                <h2 className={"distribution-title"}>DISTRIBUTION MAP</h2>
                <img className = {"range-map"} src={species.rangeMapURL} alt={"range-map"} />
                <h2 className={"range-title"}>RANGE</h2>
                <p className={"range-info-content"}>{species.rangeInfo}</p>
                <button className={"next-species-button"}>NEXT SPECIES</button>
            </div>
        )
    }

    return (
    <div className={"species-info-page"}>
        <Navbar/>
        <div className={"species-info-container"}>
            {leftSpeciesPage()}
            {middleSpeciesPage()}
            {rightSpeciesPage()}
        </div>
    </div>
    )

}