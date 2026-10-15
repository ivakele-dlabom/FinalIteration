import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Users, MessageSquare } from "lucide-react";
import { fetchData } from "@/lib/utils.ts";
import { useAuthImage } from "@/lib/useAuthImage.ts";
import { useUser } from "@/context/UserContext.tsx";
import { toast } from "@/Components/ui/toast.tsx";
import Navbar from "../navBar/NavBar.tsx";
import PublicGroupInfoModal from "../view-public-group-info-modal/PublicGroupInfoModal.tsx";
import "./ChatGroupListPage.css";

interface PublicGroupInfo {
    roomId: number;
    groupName: string;
    publicStatus: string;
    adminName: string;
    descr: string;
    memberCount: number;
    messagesPerDay: number;
    createdDate: string;
    iconUrl: string | null;
}

const formatCreatedDate = (isoDate: string): string => {
    if (!isoDate) return "";
    const date = new Date(isoDate);
    if (isNaN(date.getTime())) return isoDate;
    return date.toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric" });
};

type FilterType = "all" | "public" | "private";

interface JoinedGroup {
    roomId: string;
    groupName: string;
    publicStatus: string;
    groupInfo: string;
    descr: string;
    createdDate: string;
    chatAdmin: string;
    hasIcon?: boolean;
}

interface DiscoverableGroup {
    roomId: string;
    groupName: string;
    publicStatus: string;
    groupInfo: string;
    descr: string;
    createdDate: string;
    hasIcon?: boolean;
}

const AVATAR_COLORS = ["#c9a4e8", "#c96a68", "#8fe14f", "#5c9be0", "#e0a45c"];

const colorForName = (name: string) => {
    let hash = 0;
    for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
    return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
};

//Gets the image for the group photo if there is one, else it uses the colours
const GroupAvatar: React.FC<{ roomId: string; groupName: string; hasIcon?: boolean }> = ({ roomId, groupName, hasIcon }) => {
    const iconUrl = useAuthImage(hasIcon ? `/api/chat-group/${roomId}/icon` : null);

    if (iconUrl) {
        return <img className="chat-group-list-page__avatar" src={iconUrl} alt={`${groupName} icon`} />;
    }

    return (
        <div
            className="chat-group-list-page__avatar"
            style={{ backgroundColor: colorForName(groupName) }}
        />
    );
};

const ChatGroupListPage: React.FC = () => {
    const { user } = useUser();
    const navigate = useNavigate();

    const [filter, setFilter] = useState<FilterType>("all");
    const [joinedGroups, setJoinedGroups] = useState<JoinedGroup[]>([]);
    const [discoverableGroups, setDiscoverableGroups] = useState<DiscoverableGroup[]>([]);
    const [loading, setLoading] = useState(true);
    const [joiningRoomId, setJoiningRoomId] = useState<string | null>(null);

    // Public group info modal state
    const [selectedGroupInfo, setSelectedGroupInfo] = useState<PublicGroupInfo | null>(null);
    const [modalOpen, setModalOpen] = useState(false);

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
            handleCloseModal();
            await loadGroups();
        } catch (err: any) {
            console.error(err);
            toast.add({ type: "error", description: err.message || "Could not join group.", priority: "high" });
        } finally {
            setJoiningRoomId(null);
        }
    };

    // Open the public group info modal for a discoverable group.
    const handleOpenGroupInfo = async (roomId: string) => {
        setSelectedGroupInfo(null);
        try {
            const res = await fetchData("GET", `/api/chat-group/${roomId}/info`, undefined);
            if (!res.ok) throw new Error(`Request failed: ${res.status}`);
            const info: PublicGroupInfo = await res.json();
            setSelectedGroupInfo(info);
            setModalOpen(true);
        } catch (err) {
            console.error(err);
            toast.add({ type: "error", description: "Could not load group info.", priority: "high" });
        }
    };

    const handleCloseModal = () => {
        setModalOpen(false);
        setSelectedGroupInfo(null);
    };

    const filteredJoinedGroups = joinedGroups.filter((g) => {
        if (filter === "all") return true;
        return g.publicStatus?.toLowerCase() === filter;
    });

    const showDiscoverSection = filter !== "private" && discoverableGroups.length > 0;

    return (
        <>
            <Navbar />
            <div className="chat-group-list-page font-agrandir">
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
                                            <GroupAvatar
                                                roomId={group.roomId}
                                                groupName={group.groupName}
                                                hasIcon={group.hasIcon}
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
                                        <div key={group.roomId} className="chat-group-list-page__row chat-group-list-page__row--static"
                                             onClick={() => handleOpenGroupInfo(group.roomId)}>
                                            <GroupAvatar
                                                roomId={group.roomId}
                                                groupName={group.groupName}
                                                hasIcon={group.hasIcon}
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

            {modalOpen && selectedGroupInfo && (
                <PublicGroupInfoModal
                    isOpen={modalOpen}
                    groupName={selectedGroupInfo.groupName}
                    isPublic={selectedGroupInfo.publicStatus?.toLowerCase() === "public"}
                    iconUrl={selectedGroupInfo.iconUrl ?? undefined}
                    adminName={selectedGroupInfo.adminName}
                    description={selectedGroupInfo.descr || ""}
                    memberCount={String(selectedGroupInfo.memberCount)}
                    messagesPerDay={String(selectedGroupInfo.messagesPerDay)}
                    createdOn={formatCreatedDate(selectedGroupInfo.createdDate)}
                    joining={joiningRoomId === String(selectedGroupInfo.roomId)}
                    features={[
                        {
                            id: "join",
                            icon: <Users />,
                            title: "Anyone can join and participate",
                            description: "This is a public chat room. No approval needed",
                        },
                        {
                            id: "share",
                            icon: <MessageSquare />,
                            title: "Share info, find friends and have fun.",
                            description: "Chat with others and help each other discover and learn.",
                        },
                    ]}
                    onJoin={() => handleJoinGroup(String(selectedGroupInfo.roomId))}
                    onCancel={handleCloseModal}
                    onClose={handleCloseModal}
                />
            )}
        </>
    );
};

export default ChatGroupListPage;