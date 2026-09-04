import { useState, useEffect, useCallback } from "react";
import type { DragEvent, ChangeEvent } from "react";
import "./PhotoUpload.css";

type PhotoUploadProps = {
    value: File | null;
    onChange: (file: File | null) => void;
    inputId?: string;
};

export default function PhotoUpload({ value, onChange, inputId = "photo-upload-input" }: PhotoUploadProps) {
    const [imageSrc, setImageSrc] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [error, setError] = useState("");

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
            setError("");
            onChange(file);
        } else if (file) {
            setError("Please select an image file.");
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
        <div className="photo-upload-container">
            <label
                htmlFor={inputId}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className="photo-upload-input"
                style={{ border: isDragging ? "3px dashed #3C502E" : "3px solid #3C502E" }}
            >
                {imageSrc ? (
                    <img src={imageSrc} alt="Selected" className="photo-upload-preview" />
                ) : (
                    <div className="photo-upload-text">Upload Image</div>
                )}
            </label>

            <input
                id={inputId}
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                onChange={handleFileSelect}
            />
            {error && <p className="photo-upload-error">{error}</p>}
        </div>
    );
}