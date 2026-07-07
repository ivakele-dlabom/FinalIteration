import Navbar from "../navBar/NavBar.tsx";
import MiddleLandingTop from "./MiddleLandingTop.tsx";
import MiddleLandingSectionBottom from "./MiddleLandingSectionBottom.tsx";
import RightLandingSection from "./RightLandingSection.tsx";
import "./LandingBody.css";


export default function LandingBody()
{return(
<>
    <Navbar/>
    <div className = "landing-body-container">
        <div className = "middle-body">
    <MiddleLandingTop />
    <MiddleLandingSectionBottom />
        </div>
    <RightLandingSection />
</div>
</>
)
}