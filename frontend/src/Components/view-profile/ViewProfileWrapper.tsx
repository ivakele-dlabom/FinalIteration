import  {useState} from 'react'
import ViewProfile, {type ProfileStats} from "./ViewProfile.tsx";
import AvatarImage from "./assets/avatar.png";
import Cover from "./assets/avatar.png";
import DeleteProfileModal from "../delete-profile/DeleteProfileModal.tsx";
import {useUser} from "../../context/UserContext.tsx";
import {useNavigate} from "react-router-dom";

export default function ViewProfileWrapper()  {
    const [isOpen, setIsOpen] = useState(false);
    const { user, setUser } = useUser();
    const navigate = useNavigate();

    const onEditProfile = () => {
        navigate("/edit-profile");
    }

    const onDeleteProfile = () => {
        setIsOpen(true);
    }

    const handleDeleteConfirm = async () => {
        if (!user) return;
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`http://localhost:8089/api/users/${encodeURIComponent(user.email)}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`,
                },
            });

            if (response.ok) {
                setUser(null);
                localStorage.removeItem('token');
                setIsOpen(false);
                navigate("/login");
            } else {
                console.error("Failed to delete profile");
            }
        } catch (error) {
            console.error("Error deleting profile:", error);
        }
    }

    const dummyStats: ProfileStats = {
        friends: 34,
        badges: 5,
        chatRooms: 6
    }
    return (
        <section className={"bg-[#6d9370] h-screen"}>
            <ViewProfile stats={dummyStats} avatarUrl={AvatarImage} bio={ "Onoinfwe OINOIfw  oin fieorngigerw weofnwef wfwoeifwefifnwnfowe we0i0fmwef"} name={user?.username ?? "Unknown"} coverUrl={Cover} achievements={[
                {
                    id: "first",
                    title: "something",
                    category: "category",
                }
            ]} email={user?.email ?? "N/A"} role={user?.userRole ?? "USER"} onEditProfile={onEditProfile} onDeleteProfile={onDeleteProfile}
            />
            <DeleteProfileModal
                isOpen={isOpen}
                onCancel={() => setIsOpen(false)}
                onConfirm={handleDeleteConfirm}
            />
        </section>
    )
}
