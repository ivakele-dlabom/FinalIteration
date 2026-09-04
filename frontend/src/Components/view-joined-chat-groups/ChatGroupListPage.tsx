import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { fetchData } from "@/lib/utils.ts";
import { useUser } from "@/context/UserContext.tsx";
import { toast } from "@/Components/ui/toast.tsx";
import Navbar from "../navBar/NavBar.tsx";
import "./ChatGroupListPage.css";

type FilterType = "all" | "public" | "private";

interface JoinedGroup {
    roomId: string;
    groupName: string;
    publicStatus: string;
    groupInfo: string;
    descr: string;
    createdDate: string;
    chatAdmin: string;
}

interface DiscoverableGroup {
    roomId: string;
    groupName: string;
    publicStatus: string;
    groupInfo: string;
    descr: string;
    createdDate: string;
}

const AVATAR_COLORS = ["#c9a4e8", "#c96a68", "#8fe14f", "#5c9be0", "#e0a45c"];

const colorForName = (name: string) => {
    let hash = 0;
    for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
    return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
};

const ChatGroupListPage: React.FC = () => {
    const { user } = useUser();
    const navigate = useNavigate();

    const [filter, setFilter] = useState<FilterType>("all");
    const [joinedGroups, setJoinedGroups] = useState<JoinedGroup[]>([]);
    const [discoverableGroups, setDiscoverableGroups] = useState<DiscoverableGroup[]>([]);
    const [loading, setLoading] = useState(true);
    const [joiningRoomId, setJoiningRoomId] = useState<string | null>(null);

    const loadGroups = useCallback(async () => {
        if (!user) return;
        setLoading(true);
        try {
            const [joinedRes, discoverRes] = await Promise.all([
                fetchData("GET", `/api/chats/${user.email}`, undefined),
                fetchData("GET", `/api/chat-groups/discover/${user.email}`, undefined),
            ]);

            if (!joinedRes.ok) throw new Error(`Request failed: ${joinedRes.status}`);
            const joinedData: JoinedGroup[] = await joinedRes.json();
            setJoinedGroups(joinedData);

            if (discoverRes.ok) {
                const discoverData: DiscoverableGroup[] = await discoverRes.json();
                setDiscoverableGroups(discoverData);
            } else {
                setDiscoverableGroups([]);
                toast.add({ type: "error", description: "Could not load public groups to discover.", priority: "low" });
            }
        } catch (err) {
            console.error(err);
            toast.add({ type: "error", description: "Could not load chat groups.", priority: "high" });
        } finally {
            setLoading(false);
        }
    }, [user]);

    useEffect(() => {
        loadGroups();
    }, [loadGroups]);

    const handleSelectGroup = (roomId: string) => {
        // Alternate Flow 1: invokes C500 (View Chat) for the selected joined group
        navigate("/chats", { state: { roomId } });
    };

    const handleNewGroup = () => {
        // Alternate Flow 2: invokes D800 (Create Chat Group)
        navigate("/create-chat-group");
    };

    const handleJoinGroup = async (roomId: string) => {
        if (!user) return;
        setJoiningRoomId(roomId);
        try {
            const res = await fetchData("POST", "/api/chat-group/join", {
                email: user.email,
                roomId: Number(roomId),
            });
            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.error || "Failed to join group");
            }
            toast.add({ type: "success", description: "Joined the group!" });
            await loadGroups();
        } catch (err: any) {
            console.error(err);
            toast.add({ type: "error", description: err.message || "Could not join group.", priority: "high" });
        } finally {
            setJoiningRoomId(null);
        }
    };

    const filteredJoinedGroups = joinedGroups.filter((g) => {
        if (filter === "all") return true;
        return g.publicStatus?.toLowerCase() === filter;
    });

    const showDiscoverSection = filter !== "private" && discoverableGroups.length > 0;

    return (
        <>
            <Navbar />
            <div className="chat-group-list-page">
                <div className="chat-group-list-page__header">
                    <h1 className="chat-group-list-page__title">Chat Groups</h1>
                    <button type="button" className="chat-group-list-page__new-btn" onClick={handleNewGroup}>
                        + New Group
                    </button>
                </div>

                <div className="chat-group-list-page__filters">
                    {(["all", "public", "private"] as FilterType[]).map((f) => (
                        <button
                            key={f}
                            type="button"
                            className={`chat-group-list-page__filter-btn ${
                                filter === f ? "chat-group-list-page__filter-btn--active" : ""
                            }`}
                            onClick={() => setFilter(f)}
                        >
                            {f}
                        </button>
                    ))}
                </div>

                <div className="chat-group-list-page__body">
                    {loading ? (
                        <p className="chat-group-list-page__empty">Loading chat groups...</p>
                    ) : (
                        <>
                            <div className="chat-group-list-page__section">
                                {filteredJoinedGroups.length === 0 ? (
                                    <p className="chat-group-list-page__empty">No chat groups to show.</p>
                                ) : (
                                    filteredJoinedGroups.map((group) => (
                                        <button
                                            key={group.roomId}
                                            type="button"
                                            className="chat-group-list-page__row"
                                            onClick={() => handleSelectGroup(group.roomId)}
                                        >
                                            <div
                                                className="chat-group-list-page__avatar"
                                                style={{ backgroundColor: colorForName(group.groupName) }}
                                            />
                                            <div className="chat-group-list-page__info">
                                                <span className="chat-group-list-page__name">{group.groupName}</span>
                                                <span className="chat-group-list-page__preview">
                                                    {group.groupInfo || group.descr || "No messages yet"}
                                                </span>
                                            </div>
                                            <span
                                                className={`chat-group-list-page__badge chat-group-list-page__badge--${group.publicStatus?.toLowerCase()}`}
                                            >
                                                {group.publicStatus}
                                            </span>
                                        </button>
                                    ))
                                )}
                            </div>

                            {showDiscoverSection && (
                                <div className="chat-group-list-page__section">
                                    <h2 className="chat-group-list-page__section-title">New Public Groups</h2>
                                    {discoverableGroups.map((group) => (
                                        <div key={group.roomId} className="chat-group-list-page__row chat-group-list-page__row--static">
                                            <div
                                                className="chat-group-list-page__avatar"
                                                style={{ backgroundColor: colorForName(group.groupName) }}
                                            />
                                            <div className="chat-group-list-page__info">
                                                <span className="chat-group-list-page__name">{group.groupName}</span>
                                                <span className="chat-group-list-page__preview">
                                                    {group.descr || group.groupInfo || ""}
                                                </span>
                                            </div>
                                            <span className="chat-group-list-page__badge chat-group-list-page__badge--public">
                                                public
                                            </span>
                                            <button
                                                type="button"
                                                className="chat-group-list-page__join-btn"
                                                disabled={joiningRoomId === group.roomId}
                                                onClick={() => handleJoinGroup(group.roomId)}
                                            >
                                                {joiningRoomId === group.roomId ? "Joining..." : "Join Group"}
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </>
    );
};

export default ChatGroupListPage;