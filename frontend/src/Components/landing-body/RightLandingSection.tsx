import martialTest from "../../assets/Martial_Test.jpg";
import "./RightLandingSection.css"
export default function RightLandingSection()
{
    return (
        <div className={"right-landing-section"}>
            <h2 className={"sighting-title"}>Seen Something New?</h2>
            <button name = "log" >+Log Sighting</button>
            <h2 className={"fact-title"}>Today's Fun Fact</h2>
            <img className="fact-img" src={martialTest} alt="martialTest"/>
            <div className="fact-info-box">
                <span className={"fact-title"}>Martial Eagle</span>
                <p className={"fact-info-text"}>Example text</p>
            </div>
        </div>
    )

}
