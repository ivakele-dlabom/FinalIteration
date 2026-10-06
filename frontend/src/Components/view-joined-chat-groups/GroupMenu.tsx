import  { useEffect, useRef } from "react";
import {UserPlus, Settings, Info} from "lucide-react";
import {useModal} from "@/context/ModalContext.tsx";
import {toast} from "@/Components/ui/toast.tsx"
import {useUser} from "@/context/UserContext.tsx";

interface GroupMenuProps {
    openGroupMenu: boolean,
    setOpenGroupMenu: (open: boolean) => void;
    isAdmin: boolean;
    roomId?: string
}

export default function GroupMenu({roomId, isAdmin, openGroupMenu, setOpenGroupMenu}: GroupMenuProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const { setManageChatGroup, setInviteFriends, setGroupChatInviteData, setViewChatGroupInfo} = useModal();
    const {user} = useUser();

    useEffect(() => {
        if (!open) return;

        const handleClickOutside = (e: MouseEvent) => {
            if (
                containerRef.current &&
                !containerRef.current.contains(e.target as Node)
            ) {
                setOpenGroupMenu(false);
            }
        };

        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpenGroupMenu(false);
        };

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleEscape);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleEscape);
        };
    }, [openGroupMenu]);


    return (
        <div ref={containerRef} className="relative inline-block">

            {openGroupMenu && (
                <ul
                    role="menu"
                    className="absolute right-0 z-20 mt-2 w-56 overflow-hidden rounded-lg border border-gray-200 bg-white py-1 shadow-lg"
                >

                    <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                            if (!roomId) {
                                toast.add({type: "error", description: "Select a group", priority: "high"});
                                return;
                            }
                            setGroupChatInviteData({roomId: roomId, userId: user?.userId ?? "", })
                            setInviteFriends(true)
                            setOpenGroupMenu(false);
                        }}
                        className="flex w-full items-center gap-3 px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 hover:cursor-pointer disabled:bg-gray-400 disabled:text-gray-200 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        <UserPlus size={16} className="text-gray-500" />
                        {"Invite friends"}
                    </button>
                    {
                        !isAdmin && (
                            <button
                                type="button"
                                role="menuitem"
                                disabled={isAdmin}
                                onClick={() => {
                                    setOpenGroupMenu(false);
                                    setViewChatGroupInfo(true)
                                }}
                                className="hover:cursor-pointer flex w-full items-center gap-3 px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 disabled:bg-gray-300 disabled:text-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                <Info size={16} className="text-gray-500" />
                                {"Group info"}
                            </button>
                        )
                    }
                    {
                        isAdmin && (
                            <button
                                type="button"
                                role="menuitem"
                                onClick={() => {
                                    console.log("called");
                                    setOpenGroupMenu(false);
                                    setManageChatGroup(true);
                                }}
                                className="hover:cursor-pointer flex w-full items-center gap-3 px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 disabled:bg-gray-300 disabled:text-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                <Settings size={16} className="text-gray-500" />
                                {"Manage Group Info"}
                            </button>
                        )
                    }
                </ul>
            )}
        </div>
    );
}