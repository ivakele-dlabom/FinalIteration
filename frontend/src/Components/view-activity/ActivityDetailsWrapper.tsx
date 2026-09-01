import { useEffect, useState } from "react";
import EventDetail from "./EventDetails.tsx";
import Cover from "./assets/cover.png";
import { fetchData } from "@/lib/utils.ts";
import { toast } from "@/Components/ui/toast.tsx";

interface Props {
    className?: string;
    activityId?: string | null;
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
    chatGroupName: string | null;
};

export default function ActivityDetailsWrapper({ className, activityId }: Props) {
    const [activity, setActivity] = useState<ActivityResponse | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!activityId) {
            setActivity(null);
            return;
        }

        const fetchActivity = async () => {
            setLoading(true);
            try {
                const response = await fetchData("GET", `/api/activities/${activityId}`);
                if (!response.ok) {
                    throw new Error("Failed to load activity details");
                }
                const data: ActivityResponse = await response.json();
                setActivity(data);
            } catch (err) {
                console.error(err);
                toast.add({
                    type: "error",
                    description: "Could not load activity details.",
                    priority: "high",
                });
                setActivity(null);
            } finally {
                setLoading(false);
            }
        };

        fetchActivity();
    }, [activityId]);

    const handleAddFriend = () => {
        console.log("Add friend");
    };

    const handleLeaveGroup = () => {
        console.log("Leave group");
    };

    if (!activityId) {
        return (
            <div className={"event-detail h-full overflow-y-auto " + (className ?? "")}>
                <p style={{ padding: "24px", color: "#f4f7f2" }}>
                    Select an activity to view its details.
                </p>
            </div>
        );
    }

    if (loading || !activity) {
        return (
            <div className={"event-detail h-full overflow-y-auto " + (className ?? "")}>
                <p style={{ padding: "24px", color: "#f4f7f2" }}>Loading activity...</p>
            </div>
        );
    }

    return (
        <EventDetail
            className={"h-full overflow-y-auto " + (className ?? "")}
            coverImageUrl={Cover}
            title={activity.title}
            date={activity.activityDate}
            memberCount={activity.chatGroupName ?? "—"}
            timeRange={activity.activityTime?.slice(0, 5) ?? ""}
            organiser={{
                name: activity.chatGroupName ?? "Organiser",
                role: activity.visibility === "public" ? "Public activity" : "Private activity",
                avatarInitial: (activity.title?.charAt(0) ?? "A").toUpperCase(),
            }}
            description={activity.description}
            isFriend={false}
            onAddFriend={handleAddFriend}
            onLeaveGroup={handleLeaveGroup}
        />
    );
}
