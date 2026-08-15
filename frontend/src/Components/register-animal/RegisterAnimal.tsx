import {useState} from "react";
import type {FormEvent} from "react";
import "./RegisterAnimal.css"
import PhotoUpload from "./PhotoUpload.tsx";
import MultiPhotoUpload from "./MultiPhotoUpload.tsx";
import Navbar from "../navBar/NavBar.tsx";

type Animal = {group: string; comName: string; sciName: string; size: string; voice: string; food: string; breeding: string; idFeatures: string; habitat:string; genHabits:string; similarSpecies: string; range: string; IUCN:string; photos:File[]; distributionMap:File|null; }

export default function RegisterAnimal(){
    const[animalGroup, setGroup]=useState("");
    const[animalComName, setComName] = useState("");
    const[animalSciName, setSciName]=useState("");
    const[animalSize, setSize] = useState("");
    const[animalVoice, setVoice]=useState("");
    const[animalFood, setFood] = useState("");
    const[animalBreeding, setBreeding]=useState("");
    const[animalIdFeatures, setIdFeatures] = useState("");
    const[animalHabitat, setHabitat]=useState("");
    const[animalGenHabits, setGenHabits] = useState("");
    const[animalSimilarSpecies, setSimilarSpecies]=useState("");
    const[animalRange, setRange] = useState("");
    const[animalIUCN, setIUCN]=useState("");
    const[animalPhotos, setPhotos] = useState<File[]>([]);
    const[animalDistributionMap, setDistributionMap] = useState<File|null>(null);
    const[error, setError] = useState("");

    function handleCancel(){
        console.log("Cancelled");
    }
    function handleSave(e: FormEvent){
        e.preventDefault();
        if (!animalGroup || !animalComName.trim() || !animalSciName.trim() || !animalIUCN) {
                setError("Please fill in all fields.");
                return;
            }
        if (animalPhotos.length === 0) {
                setError("Please upload at least one photo.");
                return;
            }
        setError("");

        const animal: Animal= {group:animalGroup,comName:animalComName,sciName:animalSciName,size:animalSize, voice:animalVoice,food:animalFood, breeding:animalBreeding,idFeatures:animalIdFeatures, habitat:animalHabitat, genHabits:animalGenHabits, similarSpecies:animalSimilarSpecies, range:animalRange, IUCN:animalIUCN, photos:animalPhotos,distributionMap:animalDistributionMap};
        console.log("Animal Saved ", animal);
    }

    return(
        <>
        <Navbar/>
        <div className = "register-animal-body">
            <form className = "register-animal-page" onSubmit = {handleSave}>
                <div className = "register-animal-heading">
                <h1>REGISTER ANIMAL </h1>
                </div>
                <div className="register-animal">
                    <div className="register-animal-col1">
                        <label>Animal Group: </label>
                        <select name="group" value={animalGroup} onChange={event => setGroup(event.target.value)}>
                            <option value="">Select Group...</option>
                            <option value="Mammal">Mammal</option>
                            <option value="Bird">Bird</option>
                        </select>

                        <label>Common Name:</label>
                        <input id ="common-name" className="register-animal-input" type="text" value={animalComName} onChange={(e)=> setComName(e.target.value)}/>

                        <label>Scientific Name:</label>
                        <input id ="scientific-name" className="register-animal-input" type="text" value={animalSciName} onChange={(e)=> setSciName(e.target.value)}/>

                        <label>Size:</label>
                        <input id ="size" className="register-animal-input" type="text" value={animalSize} onChange={(e)=> setSize(e.target.value)}/>
                        <label>Voice:</label>
                        <input id ="voice" className="register-animal-input" type="text" value={animalVoice} onChange={(e)=> setVoice(e.target.value)}/>


                    </div>
                    <div className="register-animal-col2">


                        <label>Food:</label>
                        <input id ="food" className="register-animal-input" type="text" value={animalFood} onChange={(e)=> setFood(e.target.value)}/>
                        <label>Breeding:</label>
                        <input id ="breeding" className="register-animal-input" type="text" value={animalBreeding} onChange={(e)=> setBreeding(e.target.value)}/>

                        <label>Identifying Features:</label>
                        <input id ="identifying-features" className="register-animal-input" type="text" value={animalIdFeatures} onChange={(e)=> setIdFeatures(e.target.value)}/>

                        <label>Habitat:</label>
                        <input id ="habitat" className="register-animal-input" type="text" value={animalHabitat} onChange={(e)=> setHabitat(e.target.value)}/>


                    </div>
                    <div className="register-animal-col3">
                        <label>General Habits:</label>
                        <input id ="general-habits" className="register-animal-input" type="text" value={animalGenHabits} onChange={(e)=> setGenHabits(e.target.value)}/>

                        <label>Similar Species:</label>
                        <input id ="similar-species" className="register-animal-input" type="text" value={animalSimilarSpecies} onChange={(e)=> setSimilarSpecies(e.target.value)}/>

                        <label>Range:</label>
                        <input id ="range" className="register-animal-input" type="text" value={animalRange} onChange={(e)=> setRange(e.target.value)}/>
                        <label>IUCN Status: </label>
                        <select name="IUCN" value={animalIUCN} onChange={event => setIUCN(event.target.value)}>
                            <option value="">Select Status...</option>
                            <option value="EX">EX</option>
                            <option value="EW">EW</option>
                            <option value="CR">CR</option>
                            <option value="EN">EN</option>
                            <option value="VU">VU</option>
                            <option value="NT">NT</option>
                            <option value="LC">LC</option>
                            <option value="DD">DD</option>
                            <option value="NE">NE</option>
                        </select>
                    </div>
                    <div className="register-animal-col4">
                       <label className="animal">Photo:</label>
                       <MultiPhotoUpload value={animalPhotos} onChange={setPhotos} inputId="animal-photos-input"/>
                       <label className="animal">Distribution Map:</label>
                       <PhotoUpload value={animalDistributionMap} onChange={setDistributionMap} inputId="animal-distribution-map-input"/>
                    </div>
                </div>
                {error && <p className="register-animal-error">{error}</p>}
                <div className="register-animal-buttons">
                    <button className="register-animal-btn-save" type="submit">SAVE</button>
                    <button className="register-animal-btn-cancel" type="button" onClick={handleCancel}>CANCEL</button>
                </div>

            </form>
        </div>
        </>
    )



}
