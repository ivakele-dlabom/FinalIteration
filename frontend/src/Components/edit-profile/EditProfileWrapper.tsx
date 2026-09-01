import "./EditProfile.css";
import EditProfile, {type EditProfileFormData} from "./EditProfile.tsx";
import Cover from "./assets/cover.png";
import Avatar from "./assets/avatar.png";
import Navbar from "../navBar/NavBar.tsx";
import {useUser} from "../../context/UserContext.tsx";
import {useNavigate} from "react-router-dom";
import {toast} from "@/Components/ui/toast.tsx";

export const EditProfileWrapper = () => {
    const { user, setUser } = useUser();
    const navigate = useNavigate();

    const initialData: EditProfileFormData = {
        username: user?.username ?? "",
        email: user?.email ?? "",
        bio: ""
    }

    const handleSave = async (data: EditProfileFormData) => {
        if (!user) return;
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`http://localhost:8089/api/users/${encodeURIComponent(user.email)}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify({
                    username: data.username,
                    email: data.email,
                    userBio: data.bio,
                }),
            });

            if (response.ok) {
                const updated = await response.json();
                setUser({
                    userId: updated.userId,
                    username: updated.username,
                    email: updated.email,
                    userRole: updated.userRole,
                });
                navigate("/profile");
            } else {
                console.error("Failed to update profile");
                toast.add({type: "error", description: "Failed to update profile", priority: "high"})
            }
        } catch (error) {
            toast.add({type: "Unable To Update", description: "Failed to update profile"})
        }
    }

    const handleCancel = () => {
        navigate("/profile");
    }

    return (
        <section className={"bg-[#6d9370] h-screen"}>
            <Navbar/>
            <EditProfile coverUrl={Cover as string} avatarUrl={Avatar as string} initialData={initialData} onSave={handleSave} onCancel={handleCancel}/>
        </section>
    )
}
