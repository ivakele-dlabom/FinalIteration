import React from 'react'
import ViewProfile, {type ProfileStats, type ViewProfileProps} from "./ViewProfile.tsx";
import AvatarImage from "./assets/avatar.png";
import Cover from "./assets/avatar.png";

export const ViewProfileWrapper = () => {
    //TODO: handle the logic
    const onEditProfile = () => {

    }
    const dummyStats: ProfileStats = {
        friends: 34,
        badges: 5,
        chatRooms: 6
    }
    const prifileProps: ViewProfileProps = {
        name: "Ivakele",
        role: "Student",
        email: "example.email.com",
        bio: "Onoinfwe OINOIfw  oin fieorngigerw weofnwef wfwoeifwefifnwnfowe we0i0fmwef",
        avatarUrl: AvatarImage,
        coverUrl: Cover,
        stats: dummyStats,
        achievements: [
            {
                id: "first",
                title: "something",
                category: "category",
            }
        ],
    }
    return (
        <>
            <ViewProfile stats={dummyStats} avatarUrl={AvatarImage} bio={ "Onoinfwe OINOIfw  oin fieorngigerw weofnwef wfwoeifwefifnwnfowe we0i0fmwef"} name={"Ivakele"} coverUrl={Cover} achievements={[
                {
                    id: "first",
                    title: "something",
                    category: "category",
                }
            ]} email={"example@email.com"} role={"students"}/>
        </>
    )
}
