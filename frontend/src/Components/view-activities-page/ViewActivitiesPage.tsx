import Navbar from '../navBar/NavBar.tsx';
import ActivityListWrapper from "../browse-activities/ActivityListWrapper.tsx";
import EventDetailWrapper from "../view-activity/EventDetailsWrapper.tsx";

export const ViewActivitiesPage = () => {
    return (
        <>
            <Navbar/>
        <section className={"flex"}>
            <ActivityListWrapper className={"flex-1"}/>
            <EventDetailWrapper className={"flex-3"}/>

        </section>
        </>
    )
}
