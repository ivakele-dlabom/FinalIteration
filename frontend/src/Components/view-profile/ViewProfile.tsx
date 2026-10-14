import React from "react";
import { Mail, Users, Award, MessageSquare, Trophy, Star } from "lucide-react";
import "./ViewProfile.css";
import Navbar from "../navBar/NavBar.tsx";
import {useNavigate} from "react-router-dom";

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

export interface ViewProfileProps {
    name: string;
    role: string;
    email: string;
    bio: string;
    avatarUrl: string;
    coverUrl: string;
    stats: ProfileStats;
    achievements: Achievement[];
    onEditProfile?: () => void;
    onDeleteProfile?: () => void;
}

const ViewProfile: React.FC<ViewProfileProps> = ({
                                                     name,
                                                     role,
                                                     email,
                                                     bio,
                                                     avatarUrl,
                                                     coverUrl,
                                                     stats,
                                                     achievements,
                                                     onEditProfile,
                                                     onDeleteProfile,
                                                 }) => {
    const navigate = useNavigate();
    return (
        <>
            <Navbar/>
    <div className="view-profile w-3/4 mx-auto rounded-md font-agrandir">
        <div
            className="view-profile__cover"
            style={{ backgroundImage: `url(${coverUrl})` }}
        >
            <div className="view-profile__cover-overlay" />
            <button
                type="button"
                className="view-profile__edit-btn font-agrandir"
                onClick={onEditProfile}
            >
                Edit Profile
            </button>

            <div className="view-profile__avatar-wrap">
                <img src={avatarUrl} alt={`${name}'s avatar`} className="view-profile__avatar" />
                <div className={"flex-col w-fit ml-4"}>
                    <h2 className="view-profile__name w-fit font-agrandir-narrow">{name}</h2>
                    <p className="view-profile__role w-fit">{role}</p>
                    <a href={`mailto:${email}`} className="view-profile__email font-agrandir-narrow">
                        <Mail size={16} className="view-profile__email-icon" />
                        {email}
                    </a>
                </div>
            </div>
        </div>

        <div className="view-profile__body">
            <div className="view-profile__header">

                <p className="view-profile__bio font-agrandir-narrow">{bio}</p>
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
                <div className="view-profile__section-title font-agrandir-narrow">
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
                                onClick={() => { navigate(`/badges`)}}
                            >
                                View Badge
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            <div className="view-profile__footer">
                <button
                    type="button"
                    className="view-profile__delete-btn font-agrandir"
                    onClick={onDeleteProfile}
                >
                    Delete Profile
                </button>
            </div>
        </div>
    </div>
        </>
    );
};

export default ViewProfile;
