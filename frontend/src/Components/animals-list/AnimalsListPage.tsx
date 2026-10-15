import Navbar from "../navBar/NavBar.tsx";
import {useNavigate} from "react-router-dom";
import {useEffect, useState} from "react";
import "./AnimalsListPage.css";
import AnimalIcons from "./AnimalIcons.tsx";

type AnimalGroupResponse = {
    animalID: number;
    anName: string;
};

// Silhouette images to display on the left and right of each animal group block.
// Keyed by the lowercased animal group name.
const groupImages: Record<string, { left: string[]; right: string[] }> = {
    mammals: {
        left: [AnimalIcons.mongoose_icon, AnimalIcons.zebra_icon],
        right: [AnimalIcons.mouse_icon, AnimalIcons.monkey_icon],
    },
    birds: {
        left: [AnimalIcons.eagle_icon, AnimalIcons.heron_icon, AnimalIcons.owl_icon],
        right: [AnimalIcons.goose_icon, AnimalIcons.swift_icon, AnimalIcons.bird_icon],
    },
    reptiles: {
        left: [AnimalIcons.chameleon_icon, AnimalIcons.snake_icon],
        right: [AnimalIcons.tortoise_icon, AnimalIcons.gecko_icon],
    },
    amphibians: {
        left: [AnimalIcons.frog_icon],
        right: [AnimalIcons.toad_icon],
    },
};

export default function AnimalsListPage() {
    const navigate = useNavigate();
    const [animalGroups, setAnimalGroups] = useState<AnimalGroupResponse[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchAnimalGroups() {
            try {
                const token = localStorage.getItem("token");
                const response = await fetch("http://localhost:8089/api/animal-group", {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                if (!response.ok) {
                    setError(`Could not load animal groups. ${response.status}`);
                    return;
                }

                const data: AnimalGroupResponse[] = await response.json();
                setAnimalGroups(data);
            } catch (err) {
                setError("Could not connect to the server.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        }

        fetchAnimalGroups();
    }, []);

    if (loading) return <p className={"loading-page"}>Loading animal groups...</p>;
    if (error) return <p className={"error-page"}>{error}</p>;

    const renderImages = (images: string[], side: string) =>
        images.map((src, index) => (
            <img key={`${side}-${index}`} className="animal-group-image" src={src} alt="" aria-hidden="true"/>
        ));

    return (
        <div className="animals-list-page">
            <Navbar/>
            <h1 className="animals-list-title">EXPLORE BY ANIMAL TYPE</h1>
            <div className="animals-list-blocks">
                {animalGroups.map(group => {
                    const images = groupImages[group.anName.toLowerCase()] ?? {left: [], right: []};
                    return (
                        <div key={group.animalID} className="animal-group-block">
                            <div className="animal-group-images animal-group-images-left">
                                {renderImages(images.left, "left")}
                            </div>
                            <div className="animal-group-center">
                                <h2 className="animal-group-title">{group.anName.toUpperCase()}</h2>
                                <button
                                    className="animal-group-button"
                                    onClick={() => navigate(`/animals-info/${group.anName}/${group.animalID}`)}
                                >
                                    VIEW {group.anName.toUpperCase()}
                                </button>
                            </div>
                            <div className="animal-group-images animal-group-images-right">
                                {renderImages(images.right, "right")}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
