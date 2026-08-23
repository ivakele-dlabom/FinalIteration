import {useEffect, useState} from 'react'
import ViewProfile, {type ProfileStats} from "./ViewProfile.tsx";
import AvatarImage from "./assets/avatar.png";
import Cover from "./assets/avatar.png";
import DeleteProfileModal from "../delete-profile/DeleteProfileModal.tsx";
import {useUser} from "../../context/UserContext.tsx";
import {useNavigate} from "react-router-dom";
import { toast } from '@/Components/ui/toast.tsx'

interface Friend {
  userId1: number;
  userId2: number;
}

interface Badge {
    "badgeId": number,
    "badgeName": string,
    "badgeDescription": string,
    "dateEarned": string
  }

  interface ChatRoom {
    roomId: number;
    groupName: string;
    publicStatus: "public" | "private"; // adjust union if there are other possible values
    groupInfo: string;
    descr: string;
    createdDate: string; // ISO date string (e.g. "2026-05-10")

  }

type ResponseUser  = {
    username: string,
    email: string,
    userRole: string,
    userBio: string
}
export default function ViewProfileWrapper()  {
  const [isOpen, setIsOpen] = useState(false);
  const [friends, setFriends] = useState<Friend[]>([]);
  const [badges, setBadges] = useState<Badge[]>([]);
  const [chatRooms, setChatRooms] = useState<ChatRoom[]>([]);


    const { user, setUser } = useUser();
    const [responseUser, setResponseUser] = useState<ResponseUser | undefined>()
    const navigate = useNavigate();
    const token = localStorage.getItem("token")

    if (!user) {
      return;
    }

    if (token == null) {
        console.log("not logged in")
        toast.add({type: "Error", description: "User is unknown. Please try to login again."})
        navigate("/login");
        return ;
    }

    const fetchUser = async () => {
      // Get the token from the storage
      const response = await fetch(`http://localhost:8089/api/users/${user.email}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      })

      const data: ResponseUser = await response.json();
      setResponseUser(data);
    }

    const fetchFriends = async () => {
        const response = await fetch(`http://localhost:8089/api/friends/${encodeURIComponent(user.email)}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
        });
        const data: Friend[] = await response.json();
        setFriends(data);
    }

    const fetchBadges = async () => {
        const response = await fetch(`http://localhost:8089/api/badges-earned/${encodeURIComponent(user.email)}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
        });
        const data: Badge[] = await response.json();
        setBadges(data);
    }

    const fetchChatRooms = async () => {
        const response = await fetch(`http://localhost:8089/api/chat-group/${encodeURIComponent(user.email)}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
        });
        const data: ChatRoom[] = await response.json();
        setChatRooms(data);
    }


    useEffect(() => {

        try {
            fetchUser();
            fetchFriends();
            fetchBadges();
            fetchChatRooms();
        } catch (err) {

          // Did not fetch the user, navigate to login
          toast.add({
            type: "error",
            description: "User not found. Please log in again.",
          })
          // Resetting the user state and navigating to login
          setUser(null);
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
                toast.add({type: "Success", description: "Account successfully deleted"})
                navigate("/login");
            } else {
                console.error("Failed to delete profile");
            }
        } catch (error) {
            console.error("Error deleting profile:", error);
        }
    }

    const stats: ProfileStats = {
        friends: friends.length,
        badges: badges.length,
        chatRooms: chatRooms.length
    }
    return (
        <section className={"bg-[#6d9370] h-screen"}>
            <ViewProfile stats={stats} avatarUrl={AvatarImage} bio={ responseUser? responseUser.userBio: ""} name={user?.username ?? "Unknown"} coverUrl={Cover} achievements={[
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
