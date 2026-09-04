import Navbar from "../navBar/NavBar.tsx";
import {useNavigate} from "react-router-dom";
import "./AnimalsListPage.css";

const animalGroups = [
    {id: 1, name: "Mammals"},
    {id: 2, name: "Birds"},
    {id: 3, name: "Reptiles"},
    {id: 4, name: "Amphibians"},
];

export default function AnimalsListPage() {
    const navigate = useNavigate();

    return (
        <div className="animals-list-page">
            <Navbar/>
            <h1 className="animals-list-title">EXPLORE BY ANIMAL TYPE</h1>
            <div className="animals-list-buttons">
                {animalGroups.map(group => (
                    <button
                        key={group.id}
                        className="animal-group-button"
                        onClick={() => navigate(`/animals-info/${group.name}/${group.id}`)}
                    >
                        {group.name.toUpperCase()}
                    </button>
                ))}
            </div>
        </div>
    );
}
