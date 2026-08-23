import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ActivitiesList, { type Activity } from "./ActivitiesList";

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
    const navigate = useNavigate();
    const [activities, setActivities] = useState<Activity[]>([]);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState("");

    useEffect(() => {
        const fetchActivities = async () => {
            try {
                const token = localStorage.getItem("token");
                const response = await fetch("http://localhost:8089/api/activities", {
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
        navigate(`/join-activity/${activityId}`);
    };

    if (loading) {
        return <p>Loading activities...</p>;
    }

    if (loadError) {
        return <p>{loadError}</p>;
    }

    return (
        <ActivitiesList className={className} activities={activities} onView={handleView} />
    );
}