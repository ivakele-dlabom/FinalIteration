import React, { useState } from "react";
import { X, Users, Camera, Pencil, Calendar, Copy, Check } from "lucide-react";
import "./ManageChatGroup.css";
import {useModal} from "@/context/ModalContext.tsx";
import {toast} from "@/Components/ui/toast.tsx";

export interface ManageChatGroupProps {
    groupName: string;
    memberCount: number;
    avatarUrl?: string;
    aboutText: string;
    createdBy: string;
    createdOn: string;
    groupLink: string;
    onClose?: () => void;
    onEditName?: () => void;
    onEditAbout?: () => void;
    onChangeAvatar?: () => void;
    onCopyLink?: () => void;
    onLeaveGroup?: () => void;
    isLeaving?: boolean;
}

const ManageChatGroup: React.FC<ManageChatGroupProps> = ({
                                                 groupName,
                                                 memberCount,
                                                 avatarUrl,
                                                 aboutText,
                                                 createdBy,
                                                 createdOn,
                                                 groupLink,
                                                 onClose,
                                                 onEditName,
                                                 onEditAbout,
                                                 onChangeAvatar,
                                                 onCopyLink,
                                                 onLeaveGroup,
                                                 isLeaving = false,
                                             }) => {
    const [copied, setCopied] = useState(false);
    const { manageChatGroup} = useModal();

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(groupLink);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        } catch {
            // clipboard access may be unavailable; fail silently
            toast.add({type: "warning", description: "Copy no working, please copy the link manually"})
        }
        onCopyLink?.();
    };

    return (
        <div className={`group-info ${manageChatGroup? "": " hidden"}`}>
            <div className="group-info__header">
                <h2 className="group-info__title">Group Info</h2>
                <button
                    type="button"
                    className="group-info__close-btn"
                    onClick={onClose}
                    aria-label="Close"
                >
                    <X size={22} />
                </button>
            </div>

            <div className="group-info__avatar-section">
                <div className="group-info__avatar-wrap">
                    <div
                        className="group-info__avatar"
                        style={avatarUrl ? { backgroundImage: `url(${avatarUrl})` } : undefined}
                    >
                        {!avatarUrl && <Users size={40} strokeWidth={1.5} />}
                    </div>
                    <button
                        type="button"
                        className="group-info__avatar-camera"
                        onClick={onChangeAvatar}
                        aria-label="Change group photo"
                    >
                        <Camera size={14} />
                    </button>
                </div>

                <div className="group-info__name-row">
                    <h3 className="group-info__name">{groupName}</h3>
                    <button
                        type="button"
                        className="group-info__edit-icon-btn"
                        onClick={onEditName}
                        aria-label="Edit group name"
                    >
                        <Pencil size={14} />
                    </button>
                </div>
                <p className="group-info__member-count">{memberCount} members</p>
            </div>

            <div className="group-info__section">
                <div className="group-info__section-header">
                    <h4 className="group-info__section-title">About</h4>
                    <button
                        type="button"
                        className="group-info__edit-link"
                        onClick={onEditAbout}
                    >
                        edit
                    </button>
                </div>
                <p className="group-info__about-text">{aboutText}</p>

                <div className="group-info__created-row">
                    <Calendar size={16} className="group-info__created-icon" />
                    <div className="group-info__created-text">
                        <span>Created by {createdBy}</span>
                        <span>on {createdOn}</span>
                    </div>
                </div>
            </div>

            <div className="group-info__section group-info__section--no-border">
                <h4 className="group-info__section-title">Group link</h4>
                <div className="group-info__link-row">
                    <input
                        type="text"
                        className="group-info__link-input"
                        value={groupLink}
                        readOnly
                    />
                    <button
                        type="button"
                        className="group-info__copy-btn"
                        onClick={handleCopy}
                    >
                        {copied ? <Check size={16} /> : <Copy size={16} />}
                        {copied ? "Copied" : "Copy"}
                    </button>
                </div>
                <button
                    className={"mt-6 flex items-center text-white bg-red-500 py-4 font-xl font-bold text-bold px-20 rounded-sm"}
                    onClick={onLeaveGroup}
                    disabled={isLeaving}
                >
                    {isLeaving ? "Leaving..." : "Leave group"}
                </button>
            </div>
        </div>
    );
};

export default ManageChatGroup;