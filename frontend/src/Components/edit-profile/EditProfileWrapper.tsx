import "./EditProfile.css";
import EditProfile, {type EditProfileFormData} from "./EditProfile.tsx";
import Cover from "./assets/cover.png";
import Avatar from "./assets/avatar.png";
import Navbar from "../navBar/NavBar.tsx";
import {useUser} from "../../context/UserContext.tsx";
import {useNavigate} from "react-router-dom";
import {toast} from "@/Components/ui/toast.tsx";
import {useAuthImage} from "@/lib/useAuthImage.ts";

export const EditProfileWrapper = () => {
    const { user, setUser } = useUser();
    const navigate = useNavigate();

    // Load the user's current icon from the protected backend endpoint (falls back to default)
    const currentIcon = useAuthImage(user ? `/api/users/${encodeURIComponent(user.email)}/icon` : null);

    const initialData: EditProfileFormData = {
        username: user?.username ?? "",
        email: user?.email ?? "",
        bio: ""
    }

    const handleSave = async (data: EditProfileFormData, icon: File | null) => {
        if (!user) return;
        try {
            const token = localStorage.getItem('token');

            const formData = new FormData();
            formData.append("username", data.username);
            formData.append("email", data.email);
            formData.append("userBio", data.bio);
            if (icon) {
                formData.append("icon", icon);
            }

            const response = await fetch(`http://localhost:8089/api/users/${encodeURIComponent(user.email)}/profile`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${token}`,
                },
                body: formData,
            });

            if (response.ok) {
                const updated = await response.json();
                setUser({
                    userId: updated.userId,
                    username: updated.username,
                    email: updated.email,
                    userRole: updated.userRole,
                });
                toast.add({type: "success", description: "Profile updated"});
                navigate("/profile");
            } else {
                const errorData = await response.json().catch(() => null);
                console.error("Failed to update profile");
                toast.add({type: "error", description: errorData?.error || "Failed to update profile", priority: "high"})
            }
        } catch (error) {
            toast.add({type: "error", description: "Failed to update profile", priority: "high"})
        }
    }

    const handleCancel = () => {
        navigate("/profile");
    }

    return (
        <section className={"bg-[#6d9370] h-screen"}>
            <Navbar/>
            <EditProfile coverUrl={Cover as string} avatarUrl={currentIcon ?? (Avatar as string)} initialData={initialData} onSave={handleSave} onCancel={handleCancel}/>
        </section>
    )
}
