import Navbar from "../navBar/NavBar.tsx";
import InfoFields from "../log-sighting/InfoFields.tsx";
import SpeciesList from "../log-sighting/SpeciesList.tsx";
import "./UpdateSightingsPage.css"

export default function UpdateSightingPage() {
    const buttons =
        <span className={"buttons"}>
          <button className = {"update-button"}>UPDATE SIGHTING</button>
          <button className = {"cancel-button"}>CANCEL</button>
        </span>;

    return(
        <div className = "update-sighting-page">
            <Navbar />
            <div className="update-sighting-container">
                    <h2 className={"update-sighting-title"}>UPDATE YOUR SIGHTING</h2>
                <div className = "log-components">
                    <SpeciesList />
                    <div className={"right-content"}>
                        <InfoFields />
                        {buttons}</div>
                </div>
            </div>
        </div>
    )
}