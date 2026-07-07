//Final Page for View Life List
//User for current session. Displays related life list/Id goals

import Navbar from "../navBar/NavBar.tsx";
import LifeListContent from "./LifeListContent.tsx";
import GoalsList from "./GoalsList.tsx";

export default function LifeList()
{return(
        <div>
            <Navbar/>
            <div className = "life-list-content">
                <GoalsList />
                <LifeListContent/>
            </div>
        </div>
    )



}