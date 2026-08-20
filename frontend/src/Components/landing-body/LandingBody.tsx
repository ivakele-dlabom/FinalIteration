import Navbar from "../navBar/NavBar.tsx";
import MiddleLandingTop from "./MiddleLandingTop.tsx";
import MiddleLandingSectionBottom from "./MiddleLandingSectionBottom.tsx";
import RightLandingSection from "./RightLandingSection.tsx";
import "./LandingBody.css";
import {LeftLandingSection} from "./LeftLandingSection.tsx";

export default function LandingBody() {
    return (
        <section className="mt-22">
            <Navbar/>
            <div className="landing-body-container">
                <LeftLandingSection/>
                <div className="middle-landing-column">
                    <MiddleLandingTop/>
                    <MiddleLandingSectionBottom/>
                </div>
                <RightLandingSection/>
            </div>
        </section>
    )
}
