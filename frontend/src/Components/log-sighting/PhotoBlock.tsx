import React, {useCallback, useState} from "react";

export default function PhotoBlock(props) {
    const[file, setFile] = useState(null)
    const[error, setError] = useState("")

    const onDrop = useCallback((acceptedFiles,fileRejections) => {
        setError("")
        setFile(null)

        //Error handling
        if(fileRejections.length > 0) {
            const reason = fileRejections[0].errors[0].message;
            setError("Failed to upload photo" + reason)
            return;
        }

        const uploadedPhoto = acceptedFiles[0];
        setFile(Object.assign(uploadedPhoto, {preview: URL.createObjectURL(uploadedPhoto)}));},[])

        const {getRootProps, getInputProps, isDragActive} =

    return()
}