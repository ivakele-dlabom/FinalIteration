import { useCallback, useEffect, useState } from "react";
import ActivitiesList, { type Activity } from "./ActivitiesList";
import ActivityDetailsWrapper from "@/Components/view-activity/ActivityDetailsWrapper";
import { toast } from "@/Components/ui/toast.tsx";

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
    const [discoverActivities, setDiscoverActivities] = useState<Activity[]>([]);
    const [selectedActivityId, setSelectedActivityId] = useState<string | null>(null);
    const [joiningActivityId, setJoiningActivityId] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState("");

    const mapActivity = (activity: ActivityResponse): Activity => ({
        id: String(activity.activityId),
        title: activity.title,
        date: activity.activityDate,
        time: activity.activityTime?.slice(0, 5),
    });

    const loadActivities = useCallback(async () => {
        try {
            const token = localStorage.getItem("token");
            const headers = { Authorization: `Bearer ${token}` };

            // Fetch the user's joined activities and all public activities in parallel.
            const [myRes, publicRes] = await Promise.all([
                fetch("http://localhost:8089/api/activities/my", { method: "GET", headers }),
                fetch("http://localhost:8089/api/activities", { method: "GET", headers }),
            ]);

            if (!myRes.ok) {
                setLoadError("Could not load activities.");
                return;
            }

            const myData: ActivityResponse[] = await myRes.json();
            const mappedMine = myData.map(mapActivity);
            setActivities(mappedMine);

            // Discoverable = public activities the user has NOT already joined.
            if (publicRes.ok) {
                const publicData: ActivityResponse[] = await publicRes.json();
                const joinedIds = new Set(myData.map((a) => a.activityId));
                const discoverable = publicData
                    .filter((a) => !joinedIds.has(a.activityId))
                    .map(mapActivity);
                setDiscoverActivities(discoverable);
            } else {
                setDiscoverActivities([]);
            }

            // Auto-view the first joined activity when browsing.
            setSelectedActivityId((current) => current ?? (mappedMine.length > 0 ? mappedMine[0].id : null));
        } catch (err) {
            setLoadError("Could not connect to the server.");
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadActivities();
    }, [loadActivities]);

    const handleView = (activityId: string) => {
        setSelectedActivityId(activityId);
    };

    const handleJoin = async (activityId: string) => {
        setJoiningActivityId(activityId);
        try {
            const token = localStorage.getItem("token");
            const response = await fetch(`http://localhost:8089/api/activities/${activityId}/join`, {
                method: "POST",
                headers: { Authorization: `Bearer ${token}` },
            });

            if (!response.ok) {
                const errData = await response.json().catch(() => null);
                throw new Error(errData?.error || "Failed to join activity");
            }

            toast.add({ type: "success", description: "You have joined the activity." });
            // Refresh both lists so the activity moves from Discover to Your Activities.
            await loadActivities();
            setSelectedActivityId(activityId);
        } catch (err: any) {
            console.error(err);
            toast.add({ type: "error", description: err.message || "Could not join the activity.", priority: "high" });
        } finally {
            setJoiningActivityId(null);
        }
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
        // Refresh so the activity reappears under Discover (if still public).
        loadActivities();
    };

    if (loading) {
        return <p>Loading activities...</p>;
    }

    if (loadError) {
        return <p>{loadError}</p>;
    }

    return (
        <>
            <ActivitiesList
                className={className + " flex-4/12"}
                selectedActivityId={selectedActivityId?? ""}
                activities={activities}
                onView={handleView}
                discoverActivities={discoverActivities}
                onJoin={handleJoin}
                joiningActivityId={joiningActivityId}
            />
            <ActivityDetailsWrapper
                className={"flex-8/12"}
                activityId={selectedActivityId}
                onActivityLeft={handleActivityLeft}
            />
        </>
    );
}
