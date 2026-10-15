import {useState, useEffect} from "react";
import type {FormEvent} from "react";
import {useNavigate} from "react-router-dom";
import "./RegisterAnimal.css"
import PhotoUpload from "./PhotoUpload.tsx";
import MultiPhotoUpload from "./MultiPhotoUpload.tsx";
import SearchExistingAnimals from "./SearchExistingAnimals.tsx";

type AnimalGroupOption = {
    animalID: number;
    anName: string;
    anDescription: string;
};
const ANIMAL_TYPES_BY_GROUP: Record<string, string[]> = {
    birds: [
        "Apalis", "Prinia", "Wagtail", "Bee-eater", "Bishop", "Bushshrike",
        "Boubou", "Bulbul", "Canary", "Cisticola", "Coot", "Cormorant",
        "Coucal", "Crane", "Crow", "Cuckoo", "Dove", "Pigeon", "Drongo",
        "Duck", "Goose", "Shoveller", "Teal", "Egret", "Heron", "Stork",
        "Flycatcher", "Grassbird", "Gull", "Tern", "Hammerkop", "Hoopoe",
        "Hornbill", "Ibis", "Kingfisher", "Buzzard", "Eagle", "Falcon",
        "Goshawk", "Harrier", "Harrier-Hawk", "Kestrel", "Kite",
        "Sparrowhawk", "Moorhen", "Mousebird", "Nightjar", "Oriole", "Owl",
        "Penguin", "Plover", "Lapwing", "Thick-knee", "Robin-chat",
        "Secretarybird", "Sparrow", "Spurfowl", "Guineafowl", "Starling",
        "Sunbird", "Swallow", "Swift", "Martin", "Thrush", "Warbler",
        "Waxbill", "Weaver", "White-eye", "Whydah",
    ],
    mammals: [
        "Monkey", "Mongoose", "Porcupine", "Sub-Ungulate", "Small antelope",
        "Rodent", "Ungulate",
    ],
    reptiles: [
        "Chameleon", "Gecko", "Skink", "Snake", "Tortoise", "Turtle",
    ],
    amphibians: [
        "Frog", "Toad",
    ],
};

export default function RegisterAnimal(){
    const navigate = useNavigate();

    const[animalGroups, setAnimalGroups] = useState<AnimalGroupOption[]>([]);
    const[groupsLoading, setGroupsLoading] = useState(true);

    const[animalGroupId, setAnimalGroupId]=useState("");
    const[animalTypeField, setAnimalTypeField] = useState("");
    const[animalComName, setComName] = useState("");
    const[animalSciName, setSciName]=useState("");
    const[animalSize, setSize] = useState("");
    const[animalVoice, setVoice]=useState("");
    const[animalFood, setFood] = useState("");
    const[animalBreeding, setBreeding]=useState("");
    const[animalIdFeatures, setIdFeatures] = useState("");
    const[animalHabitat, setHabitat]=useState("");
    const[animalGeneralInfo, setGeneralInfo] = useState("");
    const[animalSimilarSpecies, setSimilarSpecies]=useState("");
    const[animalRange, setRange] = useState("");
    const[animalIUCN, setIUCN]=useState("");
    const[animalPhotos, setPhotos] = useState<File[]>([]);
    const[animalDistributionMap, setDistributionMap] = useState<File|null>(null);
    const[error, setError] = useState("");
    const[saving, setSaving] = useState(false);
    const [showSuccessModal, setShowSuccessModal] = useState(false);

    const[animalGeneralHabits, setGeneralHabits] = useState("");

    useEffect(() => {
        async function fetchAnimalGroups() {
            try {
                const token = localStorage.getItem("token");
                const response = await fetch("http://localhost:8089/api/animal-group", {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                if (!response.ok) {
                    throw new Error("Failed to fetch animal groups");
                }

                const data: AnimalGroupOption[] = await response.json();
                setAnimalGroups(data);
            } catch (err) {
                console.error(err);
                setError("Could not load animal groups.");
            } finally {
                setGroupsLoading(false);
            }
        }

        fetchAnimalGroups();
    }, []);

    useEffect(() => {
        setAnimalTypeField("");
    }, [animalGroupId]);

    useEffect(() => {
        if (showSuccessModal) {
            const timer = setTimeout(() => {
                navigate("/admin");
            }, 2000);

            return () => clearTimeout(timer);
        }
    }, [showSuccessModal]);

    const selectedGroup = animalGroups.find(g => g.animalID === Number(animalGroupId));
    const availableTypes = selectedGroup
        ? ANIMAL_TYPES_BY_GROUP[selectedGroup.anName.toLowerCase()] ?? []
        : [];

    function handleCancel(){
        setAnimalGroupId("");
        setAnimalTypeField("");
        setComName("");
        setSciName("");
        setSize("");
        setVoice("");
        setFood("");
        setBreeding("");
        setIdFeatures("");
        setHabitat("");
        setGeneralInfo("");
        setSimilarSpecies("");
        setRange("");
        setIUCN("");
        setPhotos([]);
        setDistributionMap(null);
        setError("");
        setGeneralHabits("");
    }

    async function handleSave(e: FormEvent){
        e.preventDefault();

        if (
            !animalGroupId ||
            !animalTypeField ||
            !animalComName.trim() ||
            !animalSciName.trim() ||
            !animalIUCN ||
            !animalGeneralInfo.trim() ||
            !animalSize.trim() ||
            !animalVoice.trim() ||
            !animalFood.trim() ||
            !animalHabitat.trim() ||
            !animalBreeding.trim() ||
            !animalIdFeatures.trim() ||
            !animalSimilarSpecies.trim() ||
            !animalRange.trim()
        ) {
            setError("Please fill in all fields.");
            return;
        }
        if (!availableTypes.includes(animalTypeField)) {
            setError("Please select a valid animal type for the chosen group.");
            return;
        }
        if (animalPhotos.length === 0) {
            setError("Please upload at least one photo.");
            return;
        }
        if (!animalDistributionMap) {
            setError("Please upload a distribution map.");
            return;
        }
        setError("");
        setSaving(true);

        const formData = new FormData();
        formData.append("animalId", animalGroupId);
        formData.append("scientificName", animalSciName);
        formData.append("commonName", animalComName);
        formData.append("iucnStatus", animalIUCN);
        formData.append("animalType", animalTypeField);
        formData.append("generalInfo", animalGeneralInfo);
        formData.append("size", animalSize);
        formData.append("voice", animalVoice);
        formData.append("diet", animalFood);
        formData.append("habitat", animalHabitat);
        formData.append("breeding", animalBreeding);
        formData.append("identifyingFeatures", animalIdFeatures);
        formData.append("similarSpecies", animalSimilarSpecies);
        formData.append("rangeDesc", animalRange);
        formData.append("generalHabits", animalGeneralHabits);
        formData.append("rangeMapFile", animalDistributionMap);
        animalPhotos.forEach(photo => {
            formData.append("photos", photo);
        });

        try {
            const token = localStorage.getItem("token");
            const response = await fetch("http://localhost:8089/api/species", {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body: formData,
            });

            if (!response.ok) {
                let message = "Failed to save animal.";
                try {
                    const errData = await response.json();
                    message = errData.error ?? message;
                } catch {
                }
                setError(message);
                return;
            }

            const savedSpecies = await response.json();
            console.log("Animal saved:", savedSpecies);
            setShowSuccessModal(true);
        } catch (err) {
            setError("Could not connect to the server.");
            console.error(err);
        } finally {
            setSaving(false);
        }
    }

    return(
        <>
 <div className="register-animal-page-wrapper">
        <div className="register-animal-layout">
         <button className="back-button" onClick={() => navigate("/admin")}>←</button>
            <div className="register-animal-search-column">
                <SearchExistingAnimals/>
            </div>

            <div className = "register-animal-body">
                <form className = "register-animal-page" onSubmit = {handleSave}>
                    <div className = "register-animal-heading">
                    <h1>REGISTER ANIMAL </h1>
                    </div>
                    <div className="register-animal">
                        <div className="register-animal-col1">
                            <label>*Animal Group: </label>
                            <select name="group" value={animalGroupId} onChange={event => setAnimalGroupId(event.target.value)}>
                                <option value="">{groupsLoading ? "Loading..." : "Select Group..."}</option>
                                {animalGroups.map(group => (
                                    <option key={group.animalID} value={group.animalID}>{group.anName}</option>
                                ))}
                            </select>

                            <label>*Animal Type:</label>
                            <select
                                name="animalType"
                                value={animalTypeField}
                                disabled={!animalGroupId}
                                onChange={(e) => setAnimalTypeField(e.target.value)}
                            >
                                <option value="">
                                    {!animalGroupId ? "Select group first..." : "Select Type..."}
                                </option>
                                {availableTypes.map(type => (
                                    <option key={type} value={type}>{type}</option>
                                ))}
                            </select>

                            <label>*Common Name:</label>
                            <input id ="common-name" className="register-animal-input" type="text" value={animalComName} onChange={(e)=> setComName(e.target.value)}/>

                            <label>*Scientific Name:</label>
                            <input id ="scientific-name" className="register-animal-input" type="text" value={animalSciName} onChange={(e)=> setSciName(e.target.value)}/>

                            <label>*Size:</label>
                            <input id ="size" className="register-animal-input" type="text" value={animalSize} onChange={(e)=> setSize(e.target.value)}/>



                        </div>
                        <div className="register-animal-col2">

<label>*Voice:</label>
                            <input id ="voice" className="register-animal-input" type="text" value={animalVoice} onChange={(e)=> setVoice(e.target.value)}/>
                            <label>*Food:</label>
                            <input id ="food" className="register-animal-input" type="text" value={animalFood} onChange={(e)=> setFood(e.target.value)}/>
                            <label>*Breeding:</label>
                            <input id ="breeding" className="register-animal-input" type="text" value={animalBreeding} onChange={(e)=> setBreeding(e.target.value)}/>

                            <label>*Identifying Features:</label>
                            <textarea id="identifying-features" className="register-animal-input" value={animalIdFeatures} onChange={(e)=> setIdFeatures(e.target.value)}/>

                            <label>*Habitat:</label>
                            <input id ="habitat" className="register-animal-input" type="text" value={animalHabitat} onChange={(e)=> setHabitat(e.target.value)}/>



                        </div>
                        <div className="register-animal-col3">
                        <label>*General Habits:</label>
                <input id="general-habits" className="register-animal-input" type="text" value={animalGeneralHabits} onChange={(e)=> setGeneralHabits(e.target.value)}/>
                            <label>*General Info:</label>
                            <textarea id="general-info" className="register-animal-input" value={animalGeneralInfo} onChange={(e)=> setGeneralInfo(e.target.value)}/>

                            <label>*Similar Species:</label>
                                                        <input id ="similar-species" className="register-animal-input" type="text" value={animalSimilarSpecies} onChange={(e)=> setSimilarSpecies(e.target.value)}/>
                            <label>*Range:</label>
                            <input id ="range" className="register-animal-input" type="text" value={animalRange} onChange={(e)=> setRange(e.target.value)}/>
                            <label>*IUCN Status: </label>
                            <select name="IUCN" value={animalIUCN} onChange={event => setIUCN(event.target.value)}>
                                <option value="">Select Status...</option>
                                <option value="Extinct">Extinct</option>
                                <option value="Critically Endangered">Critically Endangered</option>
                                <option value="Endangered">Endangered</option>
                                <option value="Vulnerable">Vulnerable</option>
                                <option value="Near Threatened">Near Threatened</option>
                                <option value ="Least Concerned">Least Concern</option>
                            </select>
                        </div>
                        <div className="register-animal-col4">
                           <label className="animal">*Photo:</label>
                           <MultiPhotoUpload value={animalPhotos} onChange={setPhotos} inputId="animal-photos-input"/>
                           <label className="animal">*Distribution Map:</label>
                           <PhotoUpload value={animalDistributionMap} onChange={setDistributionMap} inputId="animal-distribution-map-input"/>
                        </div>
                    </div>
                    {error && <p className="register-animal-error">{error}</p>}
                    <div className="register-animal-buttons">
                        <button className="register-animal-btn-save" type="submit" disabled={saving}>{saving ? "SAVING..." : "SAVE"}</button>
                        <button className="register-animal-btn-cancel" type="button" onClick={handleCancel}>CANCEL</button>
                    </div>

                </form>
                </div>
            </div>
        </div>
        {showSuccessModal && (
            <div className="toast-success">
                <span>Animal successfully registered!</span>
                <button
                    className="toast-close"
                    onClick={() => setShowSuccessModal(false)}
                    aria-label="Close"
                >
                    ×
                </button>
            </div>
        )}
        </>
    )
}