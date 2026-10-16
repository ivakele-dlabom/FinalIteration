import "./ActivitiesList.css";
import {Plus} from "lucide-react";
import {useNavigate} from "react-router-dom";

export interface Activity {
  id: string;
  title: string;
  date: string;
  time: string;
  iconUrl?: string;
}

export interface ActivitiesListProps {
  heading?: string;
  activities: Activity[];
  onView?: (activityId: string) => void;
  className?: string;
  selectedActivityId: string;
  // Public activities the user has not joined yet (discoverable).
  discoverActivities?: Activity[];
  onJoin?: (activityId: string) => void;
  joiningActivityId?: string | null;
}

export default function ActivitiesList({
  heading = "Your Activities",
  activities,
  onView,
    className,
    selectedActivityId,
    discoverActivities = [],
    onJoin,
    joiningActivityId = null,
}: ActivitiesListProps) {
    const navigate = useNavigate();

  return (
    <div className={"activities-list h-full overflow-y-auto " + className}>
        <div className={"flex flex-row justify-between"}>
            <h1 className="activities-heading text-3xl font-agrandir font-bold">{heading}</h1>
            <button onClick={() => navigate("/create-activity")} className={"relative right-2 hover:cursor-pointer hover:scale-105 flex flex-row bg-[#7c9c6c] p-2 rounded-md  items-center justify-center gap-1 text-sm text-white h-10 mb-2 "}>
                <Plus className={"size-6 fill-amber-50"}/>
                <span className={"p-1/2 font-medium"}>Create activity</span>
            </button>
        </div>
      <hr className="activities-divider" />


      <ul className="activities-items">
        {activities.length === 0 ? (
          <li className="activities-empty">You haven't joined any activities yet.</li>
        ) : (
          activities.map((activity) => (
          <li className={`activity-row ${activity.id === selectedActivityId? " bg-[#82A071FF]": " bg-green" }`} key={activity.id}>
            <div className="activity-icon" aria-hidden="true">
              {activity.iconUrl ? (
                <img src={activity.iconUrl} alt="" />
              ) : (
                <span>🐦</span>
              )}
            </div>

            <div className="activity-info">
              <span className="activity-title font-agrandir">{activity.title}</span>
              <span className="activity-date">Date: {activity.date}</span>
              <span className="activity-time">Time: {activity.time}</span>
            </div>

            <button
              type="button"
              className="activity-view-btn"
              onClick={() => onView?.(activity.id)}
            >
              View
            </button>
          </li>
          ))
        )}
      </ul>

      {/* Discoverable public activities the user has not joined yet */}
      {discoverActivities.length > 0 && (
        <>
          <h2 className="activities-subheading text-2xl font-agrandir font-bold">Discover Public Activities</h2>
          <hr className="activities-divider" />
          <ul className="activities-items">
            {discoverActivities.map((activity) => (
              <li className="activity-row bg-green" key={activity.id}>
                <div className="activity-icon" aria-hidden="true">
                  {activity.iconUrl ? (
                    <img src={activity.iconUrl} alt="" />
                  ) : (
                    <span>🐦</span>
                  )}
                </div>

                <div className="activity-info">
                  <span className="activity-title font-agrandir">{activity.title}</span>
                  <span className="activity-date">Date: {activity.date}</span>
                  <span className="activity-time">Time: {activity.time}</span>
                </div>

                <button
                  type="button"
                  className="activity-join-btn"
                  disabled={joiningActivityId === activity.id}
                  onClick={() => onJoin?.(activity.id)}
                >
                  {joiningActivityId === activity.id ? "Joining..." : "Join"}
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
