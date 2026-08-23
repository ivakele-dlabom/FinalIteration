import "./EditProfile.css";
import EditProfile, {type EditProfileFormData} from "./EditProfile.tsx";
import Cover from "./assets/cover.png";
import Avatar from "./assets/avatar.png";
import Navbar from "../navBar/NavBar.tsx";
import {useUser} from "../../context/UserContext.tsx";
import {useNavigate} from "react-router-dom";
import {toast} from "@/Components/ui/toast.tsx";
import {isValidEmail} from "@/lib/utils.ts";

export const EditProfileWrapper = () => {
    const { user, setUser } = useUser();
    const navigate = useNavigate();

    const initialData: EditProfileFormData = {
        fullName: user?.username ?? "",
        username: user?.username ?? "",
        email: user?.email ?? "",
        bio: ""
    }

    const handleSave = async (data: EditProfileFormData) => {
        if (!user) return;
        try {
            // check if input is empty
            if (data.username.length < 3) {
                toast.add({type: "Invalid Username", description: "Your username must be at least 3 character long"})
                return;
            }
            if (data.fullName.length < 3) {
                toast.add({type: "Invalid  full name", description: "Your full name must be at least 3 character long"})
                return;
            }
            if (data.fullName.split(" ").length < 2) {
                toast.add({type: "Invalid  full name", description: "Your full name must be at least 2 words. first and lastname"})
                return;
            }

            if (isValidEmail(data.email)) {
                toast.add({type: "Invalid  email", description: "The email in valid"})
                return;
            }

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
                    username: updated.username,
                    email: updated.email,
                    userRole: updated.userRole,
                });
                navigate("/profile");
            } else {
                console.error("Failed to update profile");
                toast.add({type: "Unable To Update", description: "Failed to update profile"})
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
