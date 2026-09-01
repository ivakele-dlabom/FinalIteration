import "./ActivitiesList.css";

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
}

export default function ActivitiesList({
  heading = "Your Activities",
  activities,
  onView,
    className,
}: ActivitiesListProps) {
  return (
    <div className={"activities-list h-full overflow-y-auto " + className}>
      <h1 className="activities-heading">{heading}</h1>
      <hr className="activities-divider" />

      <ul className="activities-items">
        {activities.map((activity) => (
          <li className="activity-row" key={activity.id}>
            <div className="activity-icon" aria-hidden="true">
              {activity.iconUrl ? (
                <img src={activity.iconUrl} alt="" />
              ) : (
                <span>🐦</span>
              )}
            </div>

            <div className="activity-info">
              <span className="activity-title">{activity.title}</span>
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
        ))}
      </ul>
    </div>
  );
}
