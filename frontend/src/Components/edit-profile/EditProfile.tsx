import React, { useState } from "react";
import { Camera, Pencil } from "lucide-react";
import { z } from "zod";
import "./EditProfile.css";

export interface EditProfileFormData {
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

const editProfileSchema = z.object({
    username: z
        .string()
        .min(3, "Username must be at least 3 characters")
        .max(50, "Username must be at most 50 characters"),
    email: z.string().email("Please enter a valid email address"),
    bio: z.string().max(1000, "Bio must be at most 1000 characters"),
});

type FieldErrors = Partial<Record<keyof EditProfileFormData, string>>;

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
    const [errors, setErrors] = useState<FieldErrors>({});

    const handleChange = (field: keyof EditProfileFormData) => (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    };

    // Clear a field's error as soon as the user focuses it to correct it
    const handleFocus = (field: keyof EditProfileFormData) => () => {
        setErrors((prev) => {
            if (!prev[field]) return prev;
            const next = { ...prev };
            delete next[field];
            return next;
        });
    };

    const handleSave = () => {
        const result = editProfileSchema.safeParse(formData);
        if (!result.success) {
            const fieldErrors: FieldErrors = {};
            for (const issue of result.error.issues) {
                const field = issue.path[0] as keyof EditProfileFormData;
                if (field && !fieldErrors[field]) {
                    fieldErrors[field] = issue.message;
                }
            }
            setErrors(fieldErrors);
            return;
        }

        setErrors({});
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
              onFocus={handleFocus("bio")}
              rows={3}
          />
                    <Pencil size={14} className="edit-profile__bio-icon" />
                </div>
                {errors.bio && (
                    <span className="edit-profile__error">{errors.bio}</span>
                )}

                <div className="edit-profile__section">
                    <h3 className="edit-profile__section-title">Personal Information</h3>

                    <div className="edit-profile__grid">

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
                                onFocus={handleFocus("username")}
                            />
                            {errors.username && (
                                <span className="edit-profile__error">{errors.username}</span>
                            )}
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
                                onFocus={handleFocus("email")}
                            />
                            {errors.email && (
                                <span className="edit-profile__error">{errors.email}</span>
                            )}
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
