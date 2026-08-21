import DeleteProfileModal from "./DeleteProfileModal.tsx";
import {useUser} from "../../context/UserContext.tsx";
import {useNavigate} from "react-router-dom";
import {useModal} from "@/context/ModalContext.tsx";
import {toast} from "@/Components/ui/toast.tsx";



export default function DeleteProfileModalWrapper() {
    const {user, setUser} = useUser();
    const navigate = useNavigate();
    const {deleteProfile, setDeleteProfile} = useModal();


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
                setDeleteProfile(false);
                navigate("/login");
            } else {
                toast.add({type: "error", description: "Failed to delete profile"})
            }
        } catch (error) {
          toast.add({type: "error", description: "Failed to delete profile"})
        }
    }

    const handleCancel = () => {
        setDeleteProfile(false);
    }

    return (
        <DeleteProfileModal
            isOpen={deleteProfile}
            onConfirm={handleConfirm}
            onCancel={handleCancel}
        />
    );
}
