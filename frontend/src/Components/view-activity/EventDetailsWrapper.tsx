import EventDetail from "./EventDetails.tsx";
import Cover from "./assets/cover.png";
interface Props {
    className?: string
}
export default function EventDetailWrapper({className}: Props) {
    const handleAddFriend = () => {
        // TODO:
        console.log("Add friend");
    };

    const handleLeaveGroup = () => {
        // TODO:
        // Confirm and remove the current user from this event's group
        console.log("Leave group");
    };

    return (
        <EventDetail
            className={className}
            coverImageUrl={Cover}
            title="Friday Afternoon Hike"
            date="31 Jan 2026"
            memberCount="1.2K"
            timeRange="13:00 - 15:00"
            organiser={{
                name: "Ivakele Dlabom",
                role: "Student",
                avatarInitial: "I",
            }}
            description="Kick off your Friday with a refreshing hike through scenic trails, surrounded by nature and great company. Perfect for all fitness levels—come unwind, explore, and start your weekend on a high note."
            isFriend={false}
            onAddFriend={handleAddFriend}
            onLeaveGroup={handleLeaveGroup}
        />
    );
}