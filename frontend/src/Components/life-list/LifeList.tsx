//Final Page for View Life List
//User for current session. Displays related life list/Id goals

import Navbar from "../navBar/NavBar.tsx";
import LifeListContent from "./LifeListContent.tsx";
import GoalsList from "./GoalsList.tsx";
import "./LifeListContent.css"

export default function LifeList()
{return(
        <div className="container-body">
            <Navbar/>
            <div className = "life-list-container">
                <GoalsList />
                <LifeListContent/>
            </div>
        </div>
    )



}