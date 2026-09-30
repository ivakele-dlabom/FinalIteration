import {LogOutIcon,  User} from "lucide-react";
import {useNavigate} from "react-router-dom";
import {useUser} from "@/context/UserContext.tsx";
import {useEffect, useRef} from "react";

interface Props {
    profileMenu: boolean,
    setProfileMenu:  React.Dispatch<React.SetStateAction<boolean>>,
}
export const ProfileMenu = ({profileMenu, setProfileMenu}: Props) => {
    const navigate = useNavigate();
    const {setUser} = useUser()
    const containerRef = useRef<HTMLDivElement>(null)

    const handleLogout = () => {
        setUser(null);
        localStorage.removeItem("token");
        localStorage.removeItem("rememberMe");
        navigate("/login");
    }

    useEffect(() => {
        if (!open) return;

        const handleClickOutside = (e: MouseEvent) => {
            if (
                containerRef.current &&
                !containerRef.current.contains(e.target as Node)
            ) {
                setProfileMenu(false);
            }
        };

        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === "Escape") setProfileMenu(false);
        };

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleEscape);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleEscape);
        };
    }, [profileMenu]);
    return (
        <div ref={containerRef} className="relative inline-block">
            { profileMenu && (<ul
            role="menu"
            className="absolute right-0 z-20 mt-2 w-56 overflow-hidden rounded-lg border border-gray-200 bg-white py-1 shadow-lg"
        >

            <button
                type="button"
                role="menuitem"
                onClick={() => navigate("/profile")}
                className="flex w-full items-center gap-3 px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 hover:cursor-pointer disabled:bg-gray-400 disabled:text-gray-200 disabled:cursor-not-allowed disabled:opacity-60"
            >
                <User size={16} className="text-gray-500" />
                {"View profile"}
            </button>
            <button
                type="button"
                role="menuitem"
                onClick={handleLogout}
                className="hover:cursor-pointer flex w-full items-center gap-3 px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 disabled:bg-gray-300 disabled:text-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
                <LogOutIcon size={16} className="text-gray-500" />
                {"Logout"}
            </button>
        </ul>)}
            </div>
    )
}
