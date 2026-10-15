import React from "react";
import {Mail, Users, Award, MessageSquare, Trophy, Star,  Plus} from "lucide-react";
import "./ViewOtherUserProfile.css";

export interface ProfileStats {
    friends: number;
    badges: number;
    chatRooms: number;
}

export interface Achievement {
    id: string;
    title: string;
    category: string;
    imageUrl?: string;
    icon?: React.ReactNode;
}

export interface ViewOtherUserProfileProps {
    name: string;
    role: string;
    email: string;
    bio: string;
    avatarUrl: string;
    coverUrl: string;
    stats: ProfileStats;
    achievements: Achievement[];
    isFriend?: boolean;
    onAddUser?: () => void;
    onDeleteProfile?: () => void;
    onViewBadge?: (achievementId: string) => void;
}

const ViewOtherUserProfile: React.FC<ViewOtherUserProfileProps> = ({
                                                     name,
                                                     role,
                                                     email,
                                                     bio,
                                                     avatarUrl,
                                                     coverUrl,
                                                     stats,
                                                     achievements,
                                                     isFriend = false,
                                                     onAddUser,
                                                     onViewBadge,
                                                 }) => {
    return (
        <>
            <div className="view-profile rounded-2xl font-agrandir">
                <div
                    className="view-profile__cover"
                    style={{ backgroundImage: `url(${coverUrl})` }}
                >
                    <button
                        type="button"
                        className={`view-profile__edit-btn flex-row ${isFriend ? "view-profile__edit-btn--disabled" : ""}`}
                        onClick={onAddUser}
                        disabled={isFriend}
                    >
                        <Plus className={"pr-2 size-8"}/>
                        <span className={"add-friend-btn"}>{isFriend ? "Friends" : "Add friend"}</span>
                    </button>

                    <div className="view-profile__avatar-wrap">
                        <img src={avatarUrl} alt={`${name}'s avatar`} className="view-profile__avatar" />
                        <div className={"flex-col w-fit ml-4"}>
                            <h2 className="view-profile__name w-fit">{name}</h2>
                            <p className="view-profile__role w-fit">{role}</p>
                            <a href={`mailto:${email}`} className="view-profile__email">
                                <Mail size={16} className="view-profile__email-icon font-agrandir-narrow" />
                                {email}
                            </a>
                        </div>
                    </div>
                </div>

                <div className="view-profile__body">
                    <div className="view-profile__header w-60">

                        <p className="view-profile__bio w-100 font-agrandir-narrow">{bio}</p>
                    </div>

                    <div className="view-profile__stats">
                        <div className="view-profile__stat">
                            <Users size={20} className="view-profile__stat-icon" />
                            <span className="view-profile__stat-value">{stats.friends}</span>
                            <span className="view-profile__stat-label">Friends</span>
                        </div>

                        <div className="view-profile__divider" />

                        <div className="view-profile__stat">
                            <Award size={20} className="view-profile__stat-icon" />
                            <span className="view-profile__stat-value">{stats.badges}</span>
                            <span className="view-profile__stat-label">Badges</span>
                        </div>

                        <div className="view-profile__divider" />

                        <div className="view-profile__stat">
                            <MessageSquare size={20} className="view-profile__stat-icon" />
                            <span className="view-profile__stat-value">{stats.chatRooms}</span>
                            <span className="view-profile__stat-label">Chat rooms</span>
                        </div>
                    </div>

                    <div className="view-profile__achievements">
                        <div className="view-profile__section-title">
                            <h3>Achievements</h3>
                            <Trophy size={18} />
                        </div>

                        <div className="view-profile__achievement-list">
                            {achievements.map((achievement) => (
                                <div key={achievement.id} className="view-profile__achievement-item">
                                    <div className="view-profile__achievement-icon">
                                        {achievement.imageUrl ? (
                                            <img
                                                src={achievement.imageUrl}
                                                alt={achievement.title}
                                                className="view-profile__achievement-img"
                                            />
                                        ) : (
                                            achievement.icon ?? <Star size={20} />
                                        )}
                                    </div>
                                    <div className="view-profile__achievement-info">
                  <span className="view-profile__achievement-title">
                    {achievement.title}
                  </span>
                                        <span className="view-profile__achievement-category">
                    <span className="view-profile__dot" />
                                            {achievement.category}
                  </span>
                                    </div>
                                    <button
                                        type="button"
                                        className="view-profile__view-btn"
                                        onClick={() => onViewBadge?.(achievement.id)}
                                    >
                                        View Badge
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="view-profile__footer">
                   </div>
                </div>
            </div>
        </>
    );
};

export default ViewOtherUserProfile;

