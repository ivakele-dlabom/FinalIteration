import { useState, useEffect, useCallback } from "react";
import type { DragEvent, ChangeEvent } from "react";
import "./MultiPhotoUpload.css";

type MultiPhotoUploadProps = {
    value: File[];
    onChange: (files: File[]) => void;
    inputId?: string;
};

type PhotoPreview = {
    file: File;
    src: string;
};

export default function MultiPhotoUpload({ value, onChange, inputId = "multi-photo-upload-input" }: MultiPhotoUploadProps) {
    const [previews, setPreviews] = useState<PhotoPreview[]>([]);
    const [isDragging, setIsDragging] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (value.length === 0) {
            setPreviews([]);
            return;
        }
        let cancelled = false;
        Promise.all(
            value.map(
                (file) =>
                    new Promise<PhotoPreview>((resolve) => {
                        const reader = new FileReader();
                        reader.onload = () => resolve({ file, src: reader.result as string });
                        reader.readAsDataURL(file);
                    })
            )
        ).then((results) => {
            if (!cancelled) setPreviews(results);
        });
        return () => {
            cancelled = true;
        };
    }, [value]);

    const addFiles = useCallback((fileList: FileList | null) => {
        if (!fileList) return;
        const validFiles = Array.from(fileList).filter((file) => file.type.startsWith("image/"));
        if (validFiles.length !== fileList.length) {
            setError("Some files were skipped because they were not images.");
        } else {
            setError("");
        }
        if (validFiles.length > 0) {
            onChange([...value, ...validFiles]);
        }
    }, [value, onChange]);

    const removeFile = useCallback((index: number) => {
        onChange(value.filter((_, i) => i !== index));
    }, [value, onChange]);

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
        addFiles(e.dataTransfer.files);
    }, [addFiles]);

    const handleFileSelect = useCallback((e: ChangeEvent<HTMLInputElement>) => {
        addFiles(e.target.files);
        e.target.value = ""; // allows re-selecting the same file again later
    }, [addFiles]);

    return (
        <div className="multi-photo-upload-container">
            <div className="multi-photo-upload-grid">
                {previews.map((preview, index) => (
                    <div key={index} className="multi-photo-upload-thumb">
                        <img src={preview.src} alt={`Selected ${index + 1}`} className="multi-photo-upload-preview" />
                        <button
                            type="button"
                            className="multi-photo-upload-remove"
                            onClick={() => removeFile(index)}
                            aria-label="Remove photo"
                        >
                            ×
                        </button>
                    </div>
                ))}

                <label
                    htmlFor={inputId}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className="multi-photo-upload-add"
                    style={{ border: isDragging ? "3px dashed #3C502E" : "3px solid #3C502E" }}
                >
                    <div className="multi-photo-upload-add-text">+ Add</div>
                </label>
            </div>

            <input
                id={inputId}
                type="file"
                accept="image/*"
                multiple
                style={{ display: "none" }}
                onChange={handleFileSelect}
            />
            {error && <p className="multi-photo-upload-error">{error}</p>}
        </div>
    );
}