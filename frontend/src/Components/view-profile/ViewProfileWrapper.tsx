import {useEffect, useState} from 'react'
import ViewProfile, {type ProfileStats} from "./ViewProfile.tsx";
import AvatarImage from "./assets/avatar.png";
import Cover from "./assets/avatar.png";
import DeleteProfileModal from "../delete-profile/DeleteProfileModal.tsx";
import {useUser} from "../../context/UserContext.tsx";
import {useNavigate} from "react-router-dom";
import { toast } from '@/Components/ui/toast.tsx'

type ResponseUser  = {
    username: string,
    email: string,
    userRole: string,
    userBio: string
}
export default function ViewProfileWrapper()  {
    const [isOpen, setIsOpen] = useState(false);
    const { user, setUser } = useUser();
    const [responseUser, setResponseUser] = useState<ResponseUser | undefined>()
    const navigate = useNavigate();
    const token = localStorage.getItem("token")

    if (!user) {
      return;
    }

    if (token == null) {
        console.log("not logged in")
        navigate("/login");
        return ;
    }

    const fetchUser = async () => {
                // Get the token from the storage
                const response = await fetch(`http://localhost:8089/${user.email}`, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`,
                    },
                })

                const data: ResponseUser = await response.json();
                setResponseUser(data);
            }

    useEffect(() => {

        try {
            fetchUser();
        } catch (err) {

          // Did not fetch the user, navigate to login
          toast.add({
            type: "error",
            description: "User not found. Please log in again.",
          })
          navigate("/login");
        }
    }, [fetchUser])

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
            <ViewProfile stats={dummyStats} avatarUrl={AvatarImage} bio={ responseUser? responseUser.userBio: ""} name={user?.username ?? "Unknown"} coverUrl={Cover} achievements={[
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
