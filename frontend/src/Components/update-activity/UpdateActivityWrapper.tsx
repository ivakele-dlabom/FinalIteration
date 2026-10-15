import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import UpdateActivity from "./UpdateActivity.tsx";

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

export default function UpdateActivityWrapper() {
    const { activityId } = useParams<{ activityId: string }>();
    const navigate = useNavigate();
    const [activity, setActivity] = useState<ActivityResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState("");

    useEffect(() => {
        if (!activityId) return;

        const fetchActivity = async () => {
            try {
                const token = localStorage.getItem("token");
                const response = await fetch(`http://localhost:8089/api/activities/${activityId}`, {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                if (!response.ok) {
                    setLoadError("Could not load this activity.");
                    return;
                }

                const data: ActivityResponse = await response.json();
                setActivity(data);
            } catch (err) {
                setLoadError("Could not connect to the server.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchActivity();
    }, [activityId]);

    if (loading) {
        return <p>Loading activity...</p>;
    }

    if (loadError || !activity) {
        return <p>{loadError || "Activity not found."}</p>;
    }

    return (
        <UpdateActivity
            activityId={activity.activityId}
            initialTitle={activity.title}
            initialDate={activity.activityDate}
            initialTime={activity.activityTime?.slice(0, 5)}
            initialLocation={activity.location}
            initialDescription={activity.description ?? ""}
            initialVisibility={activity.visibility === "public" ? "public" : "private"}
            onUpdated={() => navigate("/activities")}
            onDeleted={() => navigate("/activities")}
            onCancel={() => navigate("/activities")}
        />
    );
}