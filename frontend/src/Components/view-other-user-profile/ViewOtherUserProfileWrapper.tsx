import React, {useState} from 'react'
import Navbar from "../navBar/NavBar.tsx";
import AvatarImage from "./assets/avatar.png";
import Cover from "./assets/cover.png";
import type {ProfileStats} from "../view-profile/ViewProfile.tsx";
import ViewOtherUserProfile from "./ViewOtherUserProfile.tsx";
import "./ViewOtherUserProfile.css";

export const ViewOtherUserProfileWrapper = () => {
    const [isOpen, setIsOpen] = useState(false);
    //TODO: handle the logic
    const onAddUser = () => {
        setIsOpen(true);

    }
    const dummyStats: ProfileStats = {
        friends: 34,
        badges: 5,
        chatRooms: 6
    }
    return (
        <>
            <Navbar/>
            <ViewOtherUserProfile stats={dummyStats} avatarUrl={AvatarImage} bio={ "Onoinfwe OINOIfw  oin fieorngigerw weofnwef wfwoeifwefifnwnfowe we0i0fmwef"} name={"Ivakele"} coverUrl={Cover} achievements={[
                {
                    id: "first",
                    title: "something",
                    category: "category",
                }
            ]} email={"example@email.com"} role={"students"} onAddUser={onAddUser}
            />
        </>
    )
}
