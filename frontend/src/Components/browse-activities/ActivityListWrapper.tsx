import ActivitiesList, {type Activity } from "./ActivitiesList";

interface Props {
    className?: string
}

export default function ActivityListWrapper({className}: Props) {
    const sampleActivities: Activity[] = [
        {
            id: "1",
            title: "Bird watching",
            date: "Wednesday, 31 Jan",
            time: "13:00",
        },
        {
            id: "2",
            title: "Bird watching",
            date: "Wednesday, 31 Jan",
            time: "13:00",
        },
        {
            id: "3",
            title: "Bird watching",
            date: "Wednesday, 31 Jan",
            time: "13:00",
        },
    ];
    const handleView = (activityId: string) => {
        // Navigate to the activity detail page, e.g. via react-router
        console.log("View activity", activityId);
    };

    return (
        <ActivitiesList className={className} activities={sampleActivities} onView={handleView} />
    );
}