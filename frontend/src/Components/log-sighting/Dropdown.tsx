import {useState, useEffect, type SetStateAction} from "react";

type DropdownProps ={
    value: string;
    onChange: (string: string) => void;
    inputId?: string;
}

//Todo update to fetch locations from database
export default function Dropdown({value, onChange, inputId}:DropdownProps) {
    let locations = ["Bird Street Campus", "George Campus", "Missionvale Campus", "North Campus", "Ocean Sciences Campus", "Second Avenue Campus", "South Campus"]

    const [dropdown, setDropdown] = useState<string[]>([]);

    function loadLocations() {
        setDropdown(locations);
    }

    useEffect(() => {
        loadLocations()
    }, [value]);


    const handleChange = (e: { target: { value: SetStateAction<string>; }; }) => {
        onChange(e.target.value.toString())
    };

    return(
        <div className="dropdown">
            <select
            className={inputId}
            value ={value}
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