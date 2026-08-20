import {useEffect, useState} from 'react'
import Navbar from "../navBar/NavBar.tsx";
import AvatarImage from "./assets/avatar.png";
import Cover from "./assets/cover.png";
import type {ProfileStats} from "../view-profile/ViewProfile.tsx";
import ViewOtherUserProfile from "./ViewOtherUserProfile.tsx";
import "./ViewOtherUserProfile.css";
import {useNavigate, useParams} from "react-router-dom";
import SendFriendRequestModalWrapper from "../send-friend-request-modal/SendFriendRequestWrapper.tsx";
import {toast} from "@/Components/ui/toast.tsx";

interface OtherUserData {
    username: string;
    email: string;
    userRole: string;
    userBio: string;
}

export const ViewOtherUserProfileWrapper = () => {
    const {email} = useParams<{ email: string }>();
    const [otherUser, setOtherUser] = useState<OtherUserData | null>(null);
    const [requestSent, setRequestSent] = useState(false);
    const [showFriendModal, setShowFriendModal] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchUser = async () => {
            if (!email) return;
            try {
                const token = localStorage.getItem('token');
                const response = await fetch(`http://localhost:8089/api/users/${encodeURIComponent(email)}`, {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                    },
                });
                if (response.ok) {
                    const data = await response.json();
                    setOtherUser(data);
                } else {
                    toast.add({type: "Error", description: "This user is not found."})
                    navigate(-1);
                }
            } catch (error) {
               toast.add({type: "Error", description: "Unable to view user."})
                navigate(-1);
            }
        };
        fetchUser();
    }, [email]);

    const onAddUser = () => {
        setShowFriendModal(true);
    }

    const handleRequestSent = () => {
        setRequestSent(true);
    }

    const dummyStats: ProfileStats = {
        friends: 0,
        badges: 0,
        chatRooms: 0
    }

    if (!otherUser) {
        return (
            <section className={"bg-[#6d9370] h-screen"}>
                <Navbar/>
                <p className="text-white text-4xl text-center mt-10 mx-auto">Loading profile...</p>
            </section>
        );
    }

    return (
        <section className={"bg-[#6d9370] h-screen"}>
            <Navbar/>
            <ViewOtherUserProfile
                stats={dummyStats}
                avatarUrl={AvatarImage}
                bio={otherUser.userBio}
                name={otherUser.username}
                coverUrl={Cover}
                achievements={[]}
                email={otherUser.email}
                role={otherUser.userRole}
                onAddUser={!requestSent ? onAddUser : undefined}
            />
            {requestSent && (
                <p className="text-white text-center mt-4">Friend request sent!</p>
            )}

            <SendFriendRequestModalWrapper
                isOpen={showFriendModal}
                recipientName={otherUser.username}
                recipientEmail={otherUser.email}
                onClose={() => setShowFriendModal(false)}
                onRequestSent={handleRequestSent}
            />
        </section>
    )
}
