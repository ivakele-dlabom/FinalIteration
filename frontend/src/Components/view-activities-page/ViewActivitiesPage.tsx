import Navbar from '../navBar/NavBar.tsx';
import ActivityListWrapper from "../browse-activities/ActivityListWrapper.tsx";

export const ViewActivitiesPage = () => {
    return (
        <div className={"flex flex-col h-screen"}>
            <Navbar/>
            <section className={"flex min-h-0 overflow-hidden"}>
                <ActivityListWrapper className={"h-full"}/>
            </section>
        </div>
    )
}
