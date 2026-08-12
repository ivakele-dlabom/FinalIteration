import DeleteProfileModal from "./DeleteProfileModal.tsx";
import {useUser} from "../../context/UserContext.tsx";
import {useNavigate} from "react-router-dom";

interface DeleteProfileModalWrapperProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function DeleteProfileModalWrapper({isOpen, onClose}: DeleteProfileModalWrapperProps) {
    const {user, setUser} = useUser();
    const navigate = useNavigate();

    const handleConfirm = async () => {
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
                onClose();
                navigate("/login");
            } else {
                console.error("Failed to delete profile");
            }
        } catch (error) {
            console.error("Error deleting profile:", error);
        }
    }

    const handleCancel = () => {
        onClose();
    }

    return (
        <DeleteProfileModal
            isOpen={isOpen}
            onConfirm={handleConfirm}
            onCancel={handleCancel}
        />
    );
}
