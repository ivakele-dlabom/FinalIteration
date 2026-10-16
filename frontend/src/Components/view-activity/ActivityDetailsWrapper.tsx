import { useCallback, useEffect, useState } from "react";
import EventDetail from "./EventDetails.tsx";
import Cover from "./assets/cover.png";
import { fetchData } from "@/lib/utils.ts";
import { toast } from "@/Components/ui/toast.tsx";
import SendFriendRequestModalWrapper from "@/Components/send-friend-request-modal/SendFriendRequestWrapper.tsx";
import { useUser } from "@/context/UserContext.tsx";

interface Props {
    className?: string;
    activityId?: string | null;
    onActivityLeft?: (activityId: string) => void;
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

type ActivityMember = {
    userId: number;
    username: string;
    email: string;
    isAdmin: boolean;
};

export default function ActivityDetailsWrapper({ className, activityId, onActivityLeft }: Props) {
    const { user } = useUser();
    const [activity, setActivity] = useState<ActivityResponse | null>(null);
    const [members, setMembers] = useState<ActivityMember[]>([]);
    const [loading, setLoading] = useState(false);
    const [showFriendModal, setShowFriendModal] = useState(false);
    const [requestSent, setRequestSent] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);

    const loadMembers = useCallback(async () => {
        if (!activityId) return;
        try {
            const membersRes = await fetchData("GET", `/api/activities/${activityId}/members`);
            if (membersRes.ok) {
                const membersData: ActivityMember[] = await membersRes.json();
                setMembers(membersData);
            } else {
                setMembers([]);
            }
        } catch (err) {
            console.error(err);
            setMembers([]);
        }
    }, [activityId]);

    // Silent refresh of the activity + its members, used by the background poll.
    // Unlike the initial load it does not toggle the loading spinner or clear
    // state on error, so polling never flashes the UI.
    const loadActivity = useCallback(async () => {
        if (!activityId) return;
        try {
            const [activityRes, membersRes] = await Promise.all([
                fetchData("GET", `/api/activities/${activityId}`),
                fetchData("GET", `/api/activities/${activityId}/members`),
            ]);

            if (activityRes.ok) {
                const activityData: ActivityResponse = await activityRes.json();
                setActivity(activityData);
            }

            if (membersRes.ok) {
                const membersData: ActivityMember[] = await membersRes.json();
                setMembers(membersData);
            }
        } catch (err) {
            console.error(err);
        }
    }, [activityId]);

    useEffect(() => {
        if (!activityId) {
            setActivity(null);
            setMembers([]);
            return;
        }

        const fetchActivity = async () => {
            setLoading(true);
            try {
                const [activityRes, membersRes] = await Promise.all([
                    fetchData("GET", `/api/activities/${activityId}`),
                    fetchData("GET", `/api/activities/${activityId}/members`),
                ]);

                if (!activityRes.ok) {
                    throw new Error("Failed to load activity details");
                }
                const activityData: ActivityResponse = await activityRes.json();
                setActivity(activityData);

                if (membersRes.ok) {
                    const membersData: ActivityMember[] = await membersRes.json();
                    setMembers(membersData);
                } else {
                    setMembers([]);
                }
            } catch (err) {
                console.error(err);
                toast.add({
                    type: "error",
                    description: "Could not load activity details.",
                    priority: "high",
                });
                setActivity(null);
                setMembers([]);
            } finally {
                setLoading(false);
            }
        };

        fetchActivity();
    }, [activityId]);

    // Poll the activity details so changes (members joining/leaving, edits)
    // show up without a manual refresh. Mirrors the message polling in the
    // chat groups view.
    useEffect(() => {
        if (!activityId) return;

        const interval = setInterval(() => {
            if (document.hidden) return; // don't poll in background tabs
            loadActivity();
        }, 3000);

        return () => clearInterval(interval);
    }, [activityId, loadActivity]);

    const handleAddFriend = () => {
        setShowFriendModal(true);
    };

    const handleLeaveActivity = async () => {
        if (!activityId || isProcessing) return;
        setIsProcessing(true);
        try {
            const res = await fetchData("DELETE", `/api/activities/${activityId}/leave`);
            if (!res.ok) {
                const errorData = await res.json().catch(() => null);
                throw new Error(errorData?.error || "Failed to leave activity");
            }

            toast.add({ type: "success", description: "You have left the activity." });
            await loadMembers();
            onActivityLeft?.(activityId);
        } catch (err: any) {
            console.error(err);
            toast.add({
                type: "error",
                description: err.message || "Could not leave the activity. Please try again.",
                priority: "high",
            });
        } finally {
            setIsProcessing(false);
        }
    };

    const handleJoinActivity = async () => {
        if (!activityId || isProcessing) return;
        setIsProcessing(true);
        try {
            const res = await fetchData("POST", `/api/activities/${activityId}/join`);
            if (!res.ok) {
                const errorData = await res.json().catch(() => null);
                throw new Error(errorData?.error || "Failed to join activity");
            }

            toast.add({ type: "success", description: "You have joined the activity." });
            await loadMembers();
        } catch (err: any) {
            console.error(err);
            toast.add({
                type: "error",
                description: err.message || "Could not join the activity. Please try again.",
                priority: "high",
            });
        } finally {
            setIsProcessing(false);
        }
    };

    if (!activityId) {
        return (
            <div className={"event-detail h-full overflow-y-auto " + (className ?? "")}>
                <p style={{ padding: "24px", color: "#628553" }}>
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

    const admin = members.find((m) => m.isAdmin);
    const organiserName = admin?.username ?? "Unknown organiser";
    const adminEmail = admin?.email ?? "";
    const isMember = !!user && members.some((m) => m.email === user.email);

    return (
        <>
            <EventDetail
                className={"h-full overflow-y-auto " + (className ?? "")}
                activityId={activityId}
                coverImageUrl={Cover}
                title={activity.title}
                date={activity.activityDate}
                memberCount={String(members.length)}
                timeRange={activity.activityTime?.slice(0, 5) ?? ""}
                organiser={{
                    userId: admin?.userId? "": String(admin?.userId),
                    name: organiserName,
                    role: activity.visibility === "public" ? "Public activity" : "Private activity",
                    avatarInitial: organiserName.charAt(0).toUpperCase(),
                }}
                description={activity.description}
                isFriend={false}
                isMember={isMember}
                isProcessing={isProcessing}
                onAddFriend={handleAddFriend}
                onLeaveActivity={handleLeaveActivity}
                onJoinActivity={handleJoinActivity}
            />
            {requestSent && (
                <p className="text-white text-center mt-4">Friend request sent!</p>
            )}
            <SendFriendRequestModalWrapper
                isOpen={showFriendModal}
                recipientName={organiserName}
                recipientEmail={adminEmail}
                onClose={() => setShowFriendModal(false)}
                onRequestSent={() => {
                    setRequestSent(true);
                }}
            />
        </>
    );
}
