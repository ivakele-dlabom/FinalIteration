import martialTest from "../../assets/Martial_Test.jpg";
import "./RightLandingSection.css"
import {useNavigate} from "react-router-dom";

export default function RightLandingSection()
{const navigate = useNavigate();


    return (
        <div className={"right-landing-section"}>
            <h2 className={"sighting-title"}>Seen Something New?</h2>
            <button name = "log" type = "submit" onClick={() =>navigate("/log-sighting")}>+Log Sighting</button>
            <h2 className={"fact-title"}>Today's Fun Fact</h2>
            <img className="fact-img" src={martialTest} alt="martialTest"/>
            <div className="fact-info-box">
                <span className={"fact-title"}>Martial Eagle</span>
                <p className={"fact-info-text"}>Example text</p>
            </div>
        </div>
    )

}
