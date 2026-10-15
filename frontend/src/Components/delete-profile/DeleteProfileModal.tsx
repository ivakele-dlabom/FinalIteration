import React, { useState } from "react";
import { Trash2, AlertTriangle } from "lucide-react";
import "./DeleteProfileModal.css";

export interface DeleteProfileModalProps {
    isOpen: boolean;
    onConfirm: () => void;
    onCancel: () => void;
    title?: string;
    description?: string;
}

const DeleteProfileModal: React.FC<DeleteProfileModalProps> = ({
                                                                   isOpen,
                                                                   onConfirm,
                                                                   onCancel,
                                                                   title = "Delete Your Profile?",
                                                                   description = "This action is permanent and cannot be undone. All your data, progress, achievement will be permanently deleted.",
                                                               }) => {
    const [understood, setUnderstood] = useState(false);

    if (!isOpen) return null;

    const handleConfirm = () => {
        if (!understood) return;
        onConfirm();
    };

    return (
        <div className="delete-profile-modal__overlay" role="presentation" onClick={onCancel}>
            <div
                className="delete-profile-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="delete-profile-title"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="delete-profile-modal__icon-wrap">
                    <div className="delete-profile-modal__icon-circle">
                        <Trash2 size={40} strokeWidth={1.75} />
                    </div>
                    <AlertTriangle className={"absolute right-[2px] bottom-[2px] w-8 h-8  flex items-center justify-center"} size={14} fill="red" color="white" strokeWidth={2} />
                </div>

                <h2 id="delete-profile-title" className="delete-profile-modal__title font-agrandir">
                    {title}
                </h2>

                <p className="delete-profile-modal__description font-agrandir text-black font-bold">{description}</p>

                <label className="delete-profile-modal__checkbox-row">
                    <input
                        type="checkbox"
                        className="delete-profile-modal__checkbox"
                        checked={understood}
                        onChange={(e) => setUnderstood(e.target.checked)}
                    />
                    <span className={"font-agrandir font-bold"}>I understand that this action is permanent.</span>
                </label>

                <div className="delete-profile-modal__footer">
                    <button
                        type="button"
                        className="delete-profile-modal__cancel-btn font-agrandir"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        className="delete-profile-modal__confirm-btn font-agrandir"
                        onClick={handleConfirm}
                        disabled={!understood}
                    >
                        <Trash2 size={16} />
                        Yes, delete my profile
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DeleteProfileModal;