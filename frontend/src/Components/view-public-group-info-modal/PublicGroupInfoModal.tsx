import {useModal} from "../view-expert-info/ExpertModalContext.tsx";
import React from "react";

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
    description: string;
    memberCount: string;
    messagesPerDay: string;
    createdOn: string;
    features: GroupFeature[];
    onClose?: () => void;
    onJoin?: () => void;
    onCancel?: () => void;
}

const PublicGroupInfoModal: React.FC<GroupDescModalProps> = ({
                                            isOpen,
                                            groupName,
                                            isPublic,
                                            iconUrl,
                                            description,
                                            memberCount,
                                            messagesPerDay,
                                            createdOn,
                                            features,
                                            onClose,
                                            onJoin,
                                        }:GroupDescModalProps) =>{

    if(!isOpen)
        return null;

    return(
        <div className={"public-group-modal-container"} role = "presentation" onClick={onClose}>
            <div className={"public-group-modal-overlay"} onClick={onClose}></div>
            <div className = {"public-group-info-modal"} onClick={(e) => e.stopPropagation}>
                <h2 className={"group-info-modal-title"}>PUBLIC GROUP INFO</h2>
            </div>
        </div>
    )
}
