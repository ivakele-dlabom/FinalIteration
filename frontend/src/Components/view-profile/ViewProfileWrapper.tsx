import React, {useState} from 'react'
import ViewProfile, {type ProfileStats} from "./ViewProfile.tsx";
import AvatarImage from "./assets/avatar.png";
import Cover from "./assets/avatar.png";
import DeleteProfileModal from "../delete-profile/DeleteProfileModal.tsx";

export const ViewProfileWrapper = () => {
    const [isOpen, setIsOpen] = useState(false);
    //TODO: handle the logic
    const onEditProfile = () => {
        setIsOpen(true);

    }
    const dummyStats: ProfileStats = {
        friends: 34,
        badges: 5,
        chatRooms: 6
    }
    return (
        <>
            <ViewProfile stats={dummyStats} avatarUrl={AvatarImage} bio={ "Onoinfwe OINOIfw  oin fieorngigerw weofnwef wfwoeifwefifnwnfowe we0i0fmwef"} name={"Ivakele"} coverUrl={Cover} achievements={[
                {
                    id: "first",
                    title: "something",
                    category: "category",
                }
            ]} email={"example@email.com"} role={"students"} onEditProfile={onEditProfile}
            />
            <DeleteProfileModal
                isOpen={isOpen}
                onCancel={() => setIsOpen(false)}
                onConfirm={() => {
                    console.log("profile deleted");
                    setIsOpen(false);
                }}
            />
        </>
    )
}
