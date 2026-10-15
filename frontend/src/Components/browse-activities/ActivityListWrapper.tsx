import { useEffect, useState } from "react";
import ActivitiesList, { type Activity } from "./ActivitiesList";
import ActivityDetailsWrapper from "@/Components/view-activity/ActivityDetailsWrapper";

interface Props {
    className?: string
}

type ActivityResponse = {
    activityId: number;
    title: string;
    description: string;
    location: string;
    activityDate: string;
    activityTime: string;
    visibility: "public" | "private";
    roomId: number | null;
};

export default function ActivityListWrapper({className}: Props) {
    const [activities, setActivities] = useState<Activity[]>([]);
    const [selectedActivityId, setSelectedActivityId] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState("");

    useEffect(() => {
        const fetchActivities = async () => {
            try {
                const token = localStorage.getItem("token");
                const response = await fetch("http://localhost:8089/api/activities/my", {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                if (!response.ok) {
                    setLoadError("Could not load activities.");
                    return;
                }

                const data: ActivityResponse[] = await response.json();
                const mapped: Activity[] = data.map((activity) => ({
                    id: String(activity.activityId),
                    title: activity.title,
                    date: activity.activityDate,
                    time: activity.activityTime?.slice(0, 5),
                }));
                setActivities(mapped);

                // Auto-view the first activity when browsing
                if (mapped.length > 0) {
                    setSelectedActivityId(mapped[0].id);
                }
            } catch (err) {
                setLoadError("Could not connect to the server.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchActivities();
    }, []);

    const handleView = (activityId: string) => {
        setSelectedActivityId(activityId);
    };

    const handleActivityLeft = (leftActivityId: string) => {
        setActivities((prev) => {
            const remaining = prev.filter((a) => a.id !== leftActivityId);
            // If the activity we left was selected, select the first remaining one (or none)
            setSelectedActivityId((currentSelected) =>
                currentSelected === leftActivityId
                    ? (remaining.length > 0 ? remaining[0].id : null)
                    : currentSelected
            );
            return remaining;
        });
    };

    if (loading) {
        return <p>Loading activities...</p>;
    }

    if (loadError) {
        return <p>{loadError}</p>;
    }

    return (
        <>
            <ActivitiesList className={className + " flex-4/12"} selectedActivityId={selectedActivityId?? ""} activities={activities} onView={handleView} />
            <ActivityDetailsWrapper
                className={"flex-8/12"}
                activityId={selectedActivityId}
                onActivityLeft={handleActivityLeft}
            />
        </>
    );
}
