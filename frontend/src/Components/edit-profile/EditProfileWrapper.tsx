import React from 'react'
import "./EditProfile.css";
import EditProfile, {type EditProfileFormData} from "./EditProfile.tsx";
import Cover from "./assets/cover.png";
import Avatar from "./assets/avatar.png";
import Navbar from "../navBar/NavBar.tsx";

export const EditProfileWrapper = () => {
    const initialData: EditProfileFormData = {
        fullName: "Ivakele Dla",
        username: "Ivakele",
        email: "example@gmail.com",
        bio: "owienfw weoifnwe efiwenfw weifonwe fe0fwijef wefwief wef0efijw efw0efij wefw0efij"

    }
    return (
        // <div className={"edit-profile-wrapper"}>
        //     <Navbar/>
        //     <EditProfile coverUrl={Cover} avatarUrl={Avatar} initialData={initialData}/>
        // </div>
        <>
            <Navbar/>

            <EditProfile coverUrl={Cover} avatarUrl={Avatar} initialData={initialData}/>
        </>
    )
}
