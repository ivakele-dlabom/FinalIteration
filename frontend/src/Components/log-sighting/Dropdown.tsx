import {useState,useEffect, type SetStateAction} from "react";

export default function Dropdown() {
    let locations = ["Bird Street Campus", "George Campus", "Missionvale Campus", "North Campus", "Ocean Sciences Campus", "Second Avenue Campus", "South Campus"]

    const [dropdown, setDropdown] = useState<string[]>([]);
    const [selected, setSelected] = useState("");

    function loadLocations() {
        setDropdown(locations);
    }

    useEffect(() => {
        loadLocations()
    }, []);

    const handleChange = (e: { target: { value: SetStateAction<string>; }; }) => {
        setSelected(e.target.value);
    };

    return(
        <div className="dropdown">
            <select
            className="dropdown-bar"
            value ={selected}
            onChange={handleChange}
            >
                <option disabled ={true}
                        value ="">Choose your location...</option>

                {dropdown.map((item) => (
                    <option>{item}</option>
                ))}

            </select>
        </div>
        )
}