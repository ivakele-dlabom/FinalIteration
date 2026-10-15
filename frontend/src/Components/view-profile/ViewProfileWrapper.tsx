import {useEffect, useState} from 'react'
import ViewProfile, {type ProfileStats} from "./ViewProfile.tsx";
import AvatarImage from "./assets/avatar.png";
import Cover from "./assets/avatar.png";
import DeleteProfileModal from "../delete-profile/DeleteProfileModal.tsx";
import {useUser} from "../../context/UserContext.tsx";
import {useNavigate} from "react-router-dom";
import { toast } from '@/Components/ui/toast.tsx'
import {useAuthImage} from "@/lib/useAuthImage.ts";

interface Friend {
  userId1: number;
  userId2: number;
}

interface Badge {
    "badgeId": number,
    "badgeName": string,
    "badgeDescription": string,
    "dateEarned": string,
    "badgeImgURL": string
}

  interface ChatRoom {
    roomId: number;
    groupName: string;
    publicStatus: "public" | "private";
    groupInfo: string;
    descr: string;
    createdDate: string;
    roomIcon: string;
  }

type ResponseUser  = {
    username: string,
    email: string,
    userRole: string,
    userBio: string,
  userIcon: string,
}

export default function ViewProfileWrapper()  {
  const [isOpen, setIsOpen] = useState(false);
  const [friends, setFriends] = useState<Friend[]>([]);
  const [badges, setBadges] = useState<Badge[]>([]);
  const [chatRooms, setChatRooms] = useState<ChatRoom[]>([]);
  const { user, setUser } = useUser();
  const [responseUser, setResponseUser] = useState<ResponseUser | undefined>();
  const navigate = useNavigate();

  const currentIcon = useAuthImage(user ? `/api/users/${encodeURIComponent(user.email)}/icon` : null);

  useEffect(() => {
    if (!user) return;

    const token = localStorage.getItem("token");
    if (!token) {
      toast.add({ type: "error", description: "User is unknown. Please try to login again." });
      navigate("/login");
      return;
    }

    const fetchUser = async () => {
      const response = await fetch(`http://localhost:8089/api/users/${user.email}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });
      if (!response.ok) throw new Error("Failed to fetch user profile");
      const data: ResponseUser = await response.json();
      setResponseUser(data);
    };

    const fetchFriends = async () => {
      const response = await fetch(`http://localhost:8089/api/friends/${encodeURIComponent(user.email)}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });
      if (!response.ok) throw new Error("Failed to fetch friends");
      const data: Friend[] = await response.json();
      setFriends(data);
    };

    const fetchBadges = async () => {
      const response = await fetch(`http://localhost:8089/api/badges-earned/${encodeURIComponent(user.email)}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });
      if (!response.ok) {
        throw new Error("Failed to fetch badges");
      }
      const data: Badge[] = await response.json();
      setBadges(data);
    };

    const fetchChatRooms = async () => {
      const response = await fetch(`http://localhost:8089/api/chat-group/${encodeURIComponent(user.email)}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });
      if (!response.ok) throw new Error("Failed to fetch chat rooms");
      const data: ChatRoom[] = await response.json();
      setChatRooms(data);
    };


    const loadAll = async () => {
      try {
        await Promise.all([fetchUser(), fetchFriends(), fetchBadges(), fetchChatRooms()]);
      } catch (err: any) {
        console.error(err);
        toast.add({
          type: "error",
          description: err.message || "Failed to load profile data.",
          priority: "high",
        });
      }
    };

    loadAll();
  }, [user]);

  const onEditProfile = () => {
    navigate("/edit-profile");
  };

  const onDeleteProfile = () => {
    setIsOpen(true);
  };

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
        toast.add({ type: "success", description: "Account successfully deleted" });
        navigate("/login");
      } else {
        toast.add({
          type: "error",
          description: "Account not deleted",
        });
      }
    } catch (error) {
      toast.add({
        type: "error",
        description: "Account not deleted",
      });
    }
  };

  if (!user) {
    return null;
  }

  const stats: ProfileStats = {
    friends: friends.length,
    badges: badges.length,
    chatRooms: chatRooms.length
  };

  const achievements = badges.map((badge) => ({
      id: String(badge.badgeId),
      title: badge.badgeName,
      category: badge.badgeDescription,
      imageUrl: `http://localhost:8089${badge.badgeImgURL}`,
  }));

  return (
    <section className={"bg-[#628553] min-h-screen"}>
      <ViewProfile stats={stats} avatarUrl={currentIcon ?? AvatarImage} bio={responseUser ? responseUser.userBio : ""} name={user.username ?? "Unknown"} coverUrl={Cover} achievements={achievements} email={user.email ?? "N/A"} role={user.userRole ?? "USER"} onEditProfile={onEditProfile} onDeleteProfile={onDeleteProfile}

      />
      <DeleteProfileModal
        isOpen={isOpen}
        onCancel={() => setIsOpen(false)}
        onConfirm={handleDeleteConfirm}
      />
    </section>
  );
}
