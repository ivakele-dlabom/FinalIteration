import React from "react";
import {Globe, Users, MessageSquare, CalendarDays} from "lucide-react";
import {useAuthImage} from "@/lib/useAuthImage.ts";
import "./PublicGroupInfoModal.css";

export interface GroupFeature {
    id: string;
    icon: React.ReactNode;
    title: string;
    description: string;
}

export interface GroupDescModalProps {
    isOpen: boolean;
    groupName: string;
    isPublic: boolean;
    iconUrl?: string;
    adminName?: string;
    description: string;
    memberCount: string;
    messagesPerDay: string;
    createdOn: string;
    features: GroupFeature[];
    onClose?: () => void;
    onJoin?: () => void;
    onCancel?: () => void;
    joining?: boolean;
}

const PublicGroupInfoModal: React.FC<GroupDescModalProps> = ({
                                            isOpen,
                                            groupName,
                                            isPublic,
                                            iconUrl,
                                            adminName,
                                            description,
                                            memberCount,
                                            messagesPerDay,
                                            createdOn,
                                            features,
                                            onClose,
                                            onJoin,
                                            onCancel,
                                            joining = false,
                                        }: GroupDescModalProps) => {

    const groupImage = useAuthImage(iconUrl ?? null);

    if (!isOpen)
        return null;

    return (
        <div className={"public-group-modal-container"} role="presentation" onClick={onClose}>
            <div className={"public-group-modal-overlay"}></div>
            <div className={"public-group-info-modal"} onClick={(e) => e.stopPropagation()}>
                <h2 className={"group-info-modal-title"}>PUBLIC GROUP INFO</h2>

                {/* Header: image + name + status + admin */}
                <div className={"group-info-header"}>
                    <div className={"group-info-image-wrapper"}>
                        {groupImage ? (
                            <img className={"group-info-image"} src={groupImage} alt={groupName}/>
                        ) : (
                            <div className={"group-info-image group-info-image--placeholder"}/>
                        )}
                    </div>
                    <div className={"group-info-heading"}>
                        <h3 className={"group-info-name"}>{groupName?.toUpperCase()}</h3>
                        <p className={"group-info-status"}>
                            <Globe className={"group-info-status-icon"}/>
                            {isPublic ? "Public room" : "Private room"}
                        </p>
                        <p className={"group-info-admin"}>Created by: {adminName || "Unknown"}</p>
                    </div>
                </div>

                {/* Description */}
                <p className={"group-info-description"}>{description}</p>

                {/* Stats row */}
                <div className={"group-info-stats"}>
                    <div className={"group-info-stat"}>
                        <Users className={"group-info-stat-icon"}/>
                        <span className={"group-info-stat-value"}>{memberCount}</span>
                        <span className={"group-info-stat-label"}>Members</span>
                    </div>
                    <div className={"group-info-stat"}>
                        <MessageSquare className={"group-info-stat-icon"}/>
                        <span className={"group-info-stat-value"}>{messagesPerDay}</span>
                        <span className={"group-info-stat-label"}>Messages per day</span>
                    </div>
                    <div className={"group-info-stat"}>
                        <CalendarDays className={"group-info-stat-icon"}/>
                        <span className={"group-info-stat-value"}>Created</span>
                        <span className={"group-info-stat-label"}>{createdOn}</span>
                    </div>
                </div>

                {/* Feature rows */}
                <div className={"group-info-features"}>
                    {features.map((feature) => (
                        <div className={"group-info-feature"} key={feature.id}>
                            <div className={"group-info-feature-icon"}>{feature.icon}</div>
                            <div className={"group-info-feature-text"}>
                                <p className={"group-info-feature-title"}>{feature.title}</p>
                                <p className={"group-info-feature-desc"}>{feature.description}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Buttons */}
                <div className={"group-info-buttons"}>
                    <button className={"group-info-join-button"} type={"button"} onClick={onJoin} disabled={joining}>
                        {joining ? "JOINING..." : "JOIN GROUP"}
                    </button>
                    <button className={"group-info-cancel-button"} type={"button"} onClick={onCancel ?? onClose}>
                        CANCEL
                    </button>
                </div>
            </div>
        </div>
    )
}

export default PublicGroupInfoModal;
