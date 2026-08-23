import { useState, useEffect, useCallback } from "react";
import type { DragEvent, ChangeEvent } from "react";

type PhotoUploadProps ={
    value: File|null;
    onChange: (File: File | null) => void;
}



export default function PhotoBlock({value, onChange}:PhotoUploadProps) {
 const[imageSrc, setImageSrc] = useState<string|null>(null);
 const[isDragging, setIsDragging] = useState(false);

 useEffect(()=>{
     if(!value) {
         setImageSrc(null)
         return;
     }

     const reader = new FileReader();
     reader.onload = () =>setImageSrc(reader.result as string);
     reader.readAsDataURL(value);
 }, [value]);

    const processFile = useCallback((file: File | undefined) => {
        if (file && file.type.startsWith("image/")) {
            onChange(file);
        } else if (file) {
            alert("Invalid file type!");
        }
    }, [onChange]);

 //Drag over event
    const handleDragOver = useCallback((e:DragEvent<HTMLLabelElement>) => {
        e.preventDefault();
        setIsDragging(true);
    },[]);

    //Drag event over
    const handleDragEnd = useCallback(() => {
        setIsDragging(false);
    },[])

    //Handle actual drop
    const handleDrop = useCallback((e:DragEvent<HTMLLabelElement>) =>{
        e.preventDefault();
        setIsDragging(false);
        processFile(e.dataTransfer.files[0]);

        const file = e.dataTransfer.files[0];
        if(file && file.type.startsWith("image/")){
            const reader = new FileReader();
            reader.onload = () => setImageSrc(reader.result as string)
            reader.readAsDataURL(file);
        }
        else
        {alert("Invalid file type!");}
    },[processFile]);

    const handleFileSelect = useCallback((e:ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if(file && file.type.startsWith("image/")){
            const reader = new FileReader();
            reader.onload = () => setImageSrc(reader.result as string)
        reader.readAsDataURL(file);
        }
        else
        {alert("Invalid file type!");}
    },[])

    return (
        <div className="photo-container">
            <label htmlFor = {"file-input"}
                   onDragOver={handleDragOver}
                   onDragLeave={handleDragEnd}
                   onDrop={handleDrop}
                   className="photo-input"
            style={{border: isDragging ? "3px dashed #3C502E": "3px solid #3C502E",}}>
                {imageSrc ? (
                    <img src = {imageSrc}
                         alt = "Dropped"
                         className = "dropped-photo"
                         />
                ): (
                    <div className="block-text">Upload Image</div>
                )}
            </label>

            <input id="file-input"
                   type="file"
                   accept="image/*"
                   style={{display: "none"}}
                   onChange={(e) =>handleFileSelect(e)}
                   />
        </div>
    )
}