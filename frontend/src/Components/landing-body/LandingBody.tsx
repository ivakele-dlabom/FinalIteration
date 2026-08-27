import Navbar from "../navBar/NavBar.tsx";
import MiddleLandingTop from "./MiddleLandingTop.tsx";
import MiddleLandingSectionBottom from "./MiddleLandingSectionBottom.tsx";
import RightLandingSection from "./RightLandingSection.tsx";
import "./LandingBody.css";
import {LeftLandingSection} from "./LeftLandingSection.tsx";
import {useUser} from "../../context/UserContext.tsx";


export default function LandingBody() {
    const { user } = useUser();

    return (
        <section className="mt-22">
            <Navbar/>
            <div className="landing-body-background">
                <div className="landing-body-container">
                    <LeftLandingSection/>
                    <div className="middle-landing-column">
                        <MiddleLandingTop username={user?.username}/>
                        <MiddleLandingSectionBottom/>
                    </div>
                    <RightLandingSection/>
                </div>
            </div>
        </section>
    )
}