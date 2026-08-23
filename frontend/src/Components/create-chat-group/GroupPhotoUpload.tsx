import { useState, useEffect, useCallback } from "react";
import type { DragEvent, ChangeEvent } from "react";
import { UserCircle, Camera } from "lucide-react";

type GroupPhotoUploadProps = {
    value: File | null;
    onChange: (file: File | null) => void;
    inputId?: string;
};

export default function GroupPhotoUpload({ value, onChange, inputId = "group-photo-input" }: GroupPhotoUploadProps) {
    const [imageSrc, setImageSrc] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState(false);

    useEffect(() => {
        if (!value) {
            setImageSrc(null);
            return;
        }
        const reader = new FileReader();
        reader.onload = () => setImageSrc(reader.result as string);
        reader.readAsDataURL(value);
    }, [value]);

    const processFile = useCallback((file: File | undefined) => {
        if (file && file.type.startsWith("image/")) {
            onChange(file);
        } else if (file) {
            alert("Invalid file type!");
        }
    }, [onChange]);

    const handleDragOver = useCallback((e: DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback(() => {
        setIsDragging(false);
    }, []);

    const handleDrop = useCallback((e: DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        setIsDragging(false);
        processFile(e.dataTransfer.files[0]);
    }, [processFile]);

    const handleFileSelect = useCallback((e: ChangeEvent<HTMLInputElement>) => {
        processFile(e.target.files?.[0]);
    }, [processFile]);

    return (
        <div className="group-photo-upload-container">
            <label
                htmlFor={inputId}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className="group-photo-upload-circle"
                style={{ opacity: isDragging ? 0.7 : 1 }}
            >
                {imageSrc ? (
                    <img src={imageSrc} alt="Group" className="group-photo-upload-preview" />
                ) : (
                    <UserCircle size={80} className="group-photo-upload-placeholder-icon" />
                )}
                <div className="group-photo-upload-camera-badge">
                    <Camera size={16} />
                </div>
            </label>

            <input
                id={inputId}
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                onChange={handleFileSelect}
            />

            <p className="group-photo-upload-text">Add a group photo</p>
            <p className="group-photo-upload-subtext">Click to add an image or drag image</p>
        </div>
    );
}