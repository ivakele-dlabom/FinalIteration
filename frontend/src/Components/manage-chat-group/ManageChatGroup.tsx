import React, { useEffect, useRef, useState } from "react";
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
    canEdit?: boolean;
    isSaving?: boolean;
    onClose?: () => void;
    onSave?: (changes: { name: string; about: string; photo: File | null }) => void;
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
                                                 canEdit = false,
                                                 isSaving = false,
                                                 onClose,
                                                 onSave,
                                                 onCopyLink,
                                                 onLeaveGroup,
                                                 isLeaving = false,
                                             }) => {
    const [copied, setCopied] = useState(false);
    const { manageChatGroup} = useModal();

    // Local editable state, seeded from props
    const [name, setName] = useState(groupName);
    const [about, setAbout] = useState(aboutText);
    const [editingName, setEditingName] = useState(false);
    const [editingAbout, setEditingAbout] = useState(false);
    const [photoFile, setPhotoFile] = useState<File | null>(null);
    const [photoPreview, setPhotoPreview] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Re-seed local state whenever the group being managed changes
    useEffect(() => {
        setName(groupName);
        setAbout(aboutText);
        setEditingName(false);
        setEditingAbout(false);
        setPhotoFile(null);
        setPhotoPreview((prev) => {
            if (prev) URL.revokeObjectURL(prev);
            return null;
        });
    }, [groupName, aboutText]);

    const hasChanges =
        name.trim() !== groupName ||
        about !== aboutText ||
        photoFile !== null;

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(groupLink);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        } catch {
            toast.add({type: "warning", description: "Copy no working, please copy the link manually"})
        }
        onCopyLink?.();
    };

    const handlePhotoClick = () => {
        if (!canEdit) return;
        fileInputRef.current?.click();
    };

    const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file || !file.type.startsWith("image/")) return;
        setPhotoFile(file);
        setPhotoPreview((prev) => {
            if (prev) URL.revokeObjectURL(prev);
            return URL.createObjectURL(file);
        });
    };

    const handleSave = () => {
        if (!name.trim()) {
            toast.add({ type: "error", description: "Group name cannot be empty" });
            return;
        }
        onSave?.({ name: name.trim(), about, photo: photoFile });
        setEditingName(false);
        setEditingAbout(false);
    };

    const displayAvatar = photoPreview ?? avatarUrl;

    return (
        <div className={`group-info 
        absolute top-33 right-0 h-182 w-75 bg-gray-800
          transition-transform duration-300 ease-in-out
          z-100
          ${manageChatGroup? 'translate-x-0' : 'translate-x-full'}
        ` + " absolute"}>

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
                        style={displayAvatar ? { backgroundImage: `url(${displayAvatar})` } : undefined}
                    >
                        {!displayAvatar && <Users size={40} strokeWidth={1.5} />}
                    </div>
                    {canEdit && (
                        <button
                            type="button"
                            className="group-info__avatar-camera"
                            onClick={handlePhotoClick}
                            aria-label="Change group photo"
                        >
                            <Camera size={14} />
                        </button>
                    )}
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        className="group-info__file-input"
                        onChange={handlePhotoChange}
                    />
                </div>

                <div className="group-info__name-row">
                    {editingName ? (
                        <input
                            type="text"
                            className="group-info__name-input"
                            value={name}
                            maxLength={50}
                            autoFocus
                            onChange={(e) => setName(e.target.value)}
                            onBlur={() => setEditingName(false)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") setEditingName(false);
                            }}
                        />
                    ) : (
                        <h3 className="group-info__name">{name}</h3>
                    )}
                    {canEdit && !editingName && (
                        <button
                            type="button"
                            className="group-info__edit-icon-btn"
                            onClick={() => setEditingName(true)}
                            aria-label="Edit group name"
                        >
                            <Pencil size={14} />
                        </button>
                    )}
                </div>
                <p className="group-info__member-count">{memberCount} members</p>
            </div>

            <div className="group-info__section">
                <div className="group-info__section-header">
                    <h4 className="group-info__section-title">About</h4>
                    {canEdit && (
                        <button
                            type="button"
                            className="group-info__edit-link"
                            onClick={() => setEditingAbout((v) => !v)}
                        >
                            {editingAbout ? "done" : "edit"}
                        </button>
                    )}
                </div>
                {editingAbout ? (
                    <textarea
                        className="group-info__about-input"
                        value={about}
                        maxLength={1000}
                        rows={4}
                        autoFocus
                        onChange={(e) => setAbout(e.target.value)}
                    />
                ) : (
                    <p className="group-info__about-text">{about}</p>
                )}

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

                {canEdit && (
                    <button
                        type="button"
                        className={"mt-4 flex items-center justify-center text-white bg-green-600 disabled:opacity-50 py-3 font-bold w-full rounded-sm"}
                        onClick={handleSave}
                        disabled={isSaving || !hasChanges}
                    >
                        {isSaving ? "Saving..." : "Save changes"}
                    </button>
                )}

                <button
                    className={"mt-6 flex items-center justify-center text-white bg-red-500 py-4 font-xl font-bold text-bold w-full rounded-sm"}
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
