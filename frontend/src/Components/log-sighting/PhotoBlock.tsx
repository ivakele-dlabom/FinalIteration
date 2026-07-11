import React, {useCallback, useState} from "react";

export default function PhotoBlock() {
 const[imageSrc, setImageSrc] = useState(null);
 const[isDragging, setIsDragging] = useState(false);

 //Drag over event
    const handleDragOver = useCallback((e) => {
        e.preventDefault();
        setIsDragging(true);
    },[])

    //Drag event over
    const handleDragEnd = useCallback(() => {
        setIsDragging(false);
    },[])

    //Handle actual drop
    const handleDrop = useCallback((e) =>{
        e.preventDefault();
        setIsDragging(false);

        const file = e.dataTransfer.files[0];
        if(file && file.type.startsWith("image/")){
            const reader = new FileReader();
            reader.onload = () => setImageSrc(reader.result)
            reader.readAsDataURL(file);
        }
        else
        {alert("Invalid file type!");}
    },[])

    const handleFileSelect = useCallback((e) => {
        const file = e.target.files[0];
        if(file && file.type.startsWith("image/")){
            const reader = new FileReader();
            reader.onload = () => setImageSrc(reader.result)
        reader.readAsDataURL(file);
        }
        else
        {alert("Invalid file type!");}
    },[])

    return (
        <div className="photo-container">
            <label htmlFor = "file-input"
                   onDragOver={handleDragOver}
                   onDragLeave={handleDragEnd}
                    onDrop={handleDrop}
            className="photo-input"
            style={{border: isDragging ? "3px dashed black": "3px solid black",}}>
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
                   onChange={(e) => handleFileSelect(e)}
                   />
        </div>
    )
}