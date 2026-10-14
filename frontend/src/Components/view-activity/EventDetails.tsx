import "./EventDetail.css";
import {Calendar, Clock,  UserPlus, Users} from "lucide-react";
import {useUser} from "@/context/UserContext.tsx";
import {useNavigate} from "react-router-dom";

export interface EventOrganiser {
    userId: string;
    name: string;
    role: string;
    avatarUrl?: string;
    avatarInitial: string;
}

export interface EventDetailProps {
    coverImageUrl: string;
    title: string;
    date: string;
    memberCount: string;
    timeRange: string;
    organiser: EventOrganiser;
    description: string;
    isFriend?: boolean;
    isMember?: boolean;
    isProcessing?: boolean;
    onAddFriend?: () => void;
    onLeaveActivity?: () => void;
    onJoinActivity?: () => void;
    className?: string
    activityId: string
}

export default function EventDetail({
                                        coverImageUrl,
    activityId,
                                        title,
                                        date,
                                        memberCount,
                                        timeRange,
                                        organiser,
                                        description,
                                        isFriend = false,
                                        isMember = false,
                                        isProcessing = false,
                                        onAddFriend,
                                        onLeaveActivity,
                                        onJoinActivity,
                                        className,
                                    }: EventDetailProps) {
    const {user} = useUser();
    const navigate = useNavigate();
    return (
        <article className={"event-detail " + className}>
            <div className="event-cover h-100 p-2 rounded-md">
                <img src={coverImageUrl} alt={title} />
            </div>
            <div className={"p-4"}>
                <h1 className="event-title font-agrandir">{title}</h1>

                <div className="event-stats">
                    <div className="event-stat">
          <span className="event-stat-icon" aria-hidden="true">
              <Calendar/>
          </span>
                        <span className="event-stat-label">Date</span>
                        <span className="event-stat-value">{date}</span>
                    </div>
                    <div className="event-stat">
          <span className="event-stat-icon" aria-hidden="true">
              <Users />
          </span>
                        <span className="event-stat-label">{memberCount}</span>
                        <span className="event-stat-value">Members</span>
                    </div>
                    <div className="event-stat">
          <span className="event-stat-icon" aria-hidden="true">
              <Clock className={"bg-green"}/>
          </span>
                        <span className="event-stat-label">Time</span>
                        <span className="event-stat-value">{timeRange}</span>
                    </div>
                </div>

                <section className="event-organiser-section">
                    <h2 className="event-subheading font-agrandir">Organised by</h2>
                    <div className="event-organiser-row">
                        <div className="event-organiser-info">
                            <div className="event-avatar" aria-hidden="true">
                                {organiser.avatarUrl ? (
                                    <img src={organiser.avatarUrl} alt={organiser.name} />
                                ) : (
                                    <span>{organiser.avatarInitial}</span>
                                )}
                            </div>
                            <div className="event-organiser-text">
                                <span className="event-organiser-name">{organiser.name}</span>
                                <span className="event-organiser-role">{organiser.role}</span>
                            </div>
                        </div>
                        {(!isFriend && organiser.name != user?.username) && (
                            <button
                                type="button"
                                className="event-add-friend-btn"
                                onClick={onAddFriend}
                            >
                                <span aria-hidden="true"><UserPlus /></span> Add friend
                            </button>
                        )}
                    </div>
                </section>

                <section className="event-about-section">
                    <h2 className="event-subheading font-agrandir-narrow">About This Activity</h2>
                    <p className="event-description">{description}</p>
                </section>

                {isMember ? (
                    <button
                        type="button"
                        className="event-leave-btn font-agrandir-narrow"
                        onClick={onLeaveActivity}
                        disabled={isProcessing}
                    >
                        {isProcessing ? "Leaving..." : "Leave activity"}
                    </button>
                ) : (
                    <button
                        type="button"
                        className="event-join-btn font-agrandir-narrow"
                        onClick={onJoinActivity}
                        disabled={isProcessing}
                    >
                        {isProcessing ? "Joining..." : "Join activity"}
                    </button>
                )}
                {organiser.name == user?.username &&
                    <button
                        type="button"
                        className="event-join-btn font-agrandir-narrow mt-2"
                        onClick={() => navigate(`/update-activity/${activityId}`)}
                        disabled={isProcessing}
                    >
                        Update activity
                    </button>
                }
            </div>
        </article>
    );
}