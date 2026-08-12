import React, { useState } from "react";
import { Camera, Pencil } from "lucide-react";
import "./EditProfile.css";
import { useUser } from "../../context/UserContext";

export interface EditProfileFormData {
    fullName: string;
    username: string;
    email: string;
    bio: string;
}

export interface EditProfileProps {
    initialData: EditProfileFormData;
    avatarUrl: string;
    coverUrl: string;
    onSave?: (data: EditProfileFormData) => void;
    onCancel?: () => void;
    onChangeAvatar?: () => void;
    onChangeCover?: () => void;
}

const EditProfile: React.FC<EditProfileProps> = ({
                                                     initialData,
                                                     avatarUrl,
                                                     coverUrl,
                                                     onSave,
                                                     onCancel,
                                                     onChangeAvatar,
                                                     onChangeCover,
                                                 }) => {
    const [formData, setFormData] = useState<EditProfileFormData>(initialData);

    const {user} = useUser();
    const handleChange = (field: keyof EditProfileFormData) => (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    };

    const handleSave = () => {
        onSave?.(formData);
    };

    return (
        <div className="edit-profile rounded-md">
            <div
                className="edit-profile__cover"
                style={{ backgroundImage: `url(${coverUrl})` }}
            >
                <div className="edit-profile__cover-overlay" />

                <button
                    type="button"
                    className="edit-profile__cover-camera"
                    onClick={onChangeCover}
                    aria-label="Change cover photo"
                >
                    <Camera size={18} />
                </button>

                <div className="edit-profile__avatar-wrap">
                    <img src={avatarUrl} alt="Avatar" className="edit-profile__avatar" />
                    <button
                        type="button"
                        className="edit-profile__avatar-camera"
                        onClick={onChangeAvatar}
                        aria-label="Change avatar photo"
                    >
                        <Camera size={14} />
                    </button>
                </div>
            </div>

            <div className="edit-profile__body">
                <div className="edit-profile__bio-row">
          <textarea
              className="edit-profile__bio rounded-md border border-[#F4F7F259]"
              value={formData.bio}
              onChange={handleChange("bio")}
              rows={3}
          />
                    <Pencil size={14} className="edit-profile__bio-icon" />
                </div>

                <div className="edit-profile__section">
                    <h3 className="edit-profile__section-title">Personal Information</h3>

                    <div className="edit-profile__grid">
                        <div className="edit-profile__field">
                            <label className="edit-profile__label" htmlFor="fullName">
                                Full name
                            </label>
                            <input
                                id="fullName"
                                type="text"
                                className="edit-profile__input"
                                value={formData.fullName}
                                onChange={handleChange("fullName")}
                            />
                        </div>

                        <div className="edit-profile__field">
                            <label className="edit-profile__label" htmlFor="username">
                                Username
                            </label>
                            <input
                                id="username"
                                type="text"
                                className="edit-profile__input"
                                value={formData.username}
                                onChange={handleChange("username")}
                            />
                        </div>

                        <div className="edit-profile__field">
                            <label className="edit-profile__label" htmlFor="email">
                                Email
                            </label>
                            <input
                                id="email"
                                type="email"
                                className="edit-profile__input"
                                value={formData.email}
                                onChange={handleChange("email")}
                            />
                        </div>
                    </div>
                </div>

                <div className="edit-profile__footer">
                    <button
                        type="button"
                        className="edit-profile__cancel-btn"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        className="edit-profile__save-btn"
                        onClick={handleSave}
                    >
                        Save
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EditProfile;
