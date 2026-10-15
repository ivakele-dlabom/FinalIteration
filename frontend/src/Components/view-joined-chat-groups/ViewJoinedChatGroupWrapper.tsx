import {useEffect, useState} from 'react'
import ChatGroupsList, {type ChatRoom} from "./ChatGroupsList.tsx";
import ViewChat from "./ViewChat.tsx";
import ComposeMessageModal from "./ComposeMessageModal.tsx";
import "./ViewJoinedChatGroups.css";
import { fetchData } from "@/lib/utils.ts";
import {useUser} from "@/context/UserContext.tsx";
import { toast } from "@/Components/ui/toast.tsx";
import ManageChatGroupWrapper from "@/Components/manage-chat-group/ManageChatGroupWrapper.tsx";
import {useNavigate, useLocation} from "react-router-dom";
import {SendGroupInviteModal} from "@/Components/send-group-invite/SendGroupInviteModal.tsx";
import Navbar from "@/Components/navBar/NavBar.tsx";

interface ChatGroup {
    roomId: string;
    groupName: string;
    publicStatus: string;
    groupInfo: string;
    descr: string;
    createdDate: Date | string;
    hasIcon?: boolean;
    chatAdmin: {
        userId: string;
    }
}

export interface ChatMessage {
    id: string;
    senderName: string;
    senderUserId: string;
    senderInitial: string;
    senderColor?: string;
    senderAvatarUrl?: string;
    text: string;
    isOwn?: boolean;
}

interface MessageResponse {
    messageID: number;
    roomID: number;
    userID: number;
    username: string;
    messageText: string;
    messageDate: string | null;
    messageTime: string | null;
}

const POLL_INTERVAL_MS=3000;

const sameMessage= (a :ChatMessage[],b:ChatMessage[])=> a.length===b.length && a.every((m,i)=>m.id===b[i].id && m.text===b[i].text);


export const ViewJoinedChatGroupWrapper = () => {
    const [activeRoomId, setActiveRoomId] = useState("");
    const [chatGroups, setChatGroups] = useState<ChatGroup[]>([]);
    const [rooms, setRooms] = useState<ChatRoom[]>([]);
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [composeOpen, setComposeOpen] = useState(false);
    const [isSending, setIsSending] = useState(false);
    const {user} = useUser();
    const navigate = useNavigate();
    const location = useLocation();


        // try {
        //     const res = await fetchData("GET", `/api/messages/${roomId}`, undefined);
        //     if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        //     const data: MessageResponse[] = await res.json();
        //
        //     const chatMessages: ChatMessage[] = data.map((msg) => ({
        //         id: msg.messageID.toString(),
        //         senderUserId: msg.userID.toString(),
        //         senderName: msg.username,
        //         senderInitial: msg.username.charAt(0).toUpperCase(),
        //         text: msg.messageText,
        //         isOwn: msg.username === user?.username,
        //     }));
        //
        //     setMessages(chatMessages);
        // } catch (err) {
        //     console.error(err);
        //     toast.add({
        //         type: "error",
        //         description: "Could not load messages. Please try again.",
        //         priority: "high",
        //     });
        // }

        const fetchMessages=async (roomId:string):Promise<ChatMessage[]> =>{
            const res=await fetchData("GET", `/api/messages/${roomId}`,undefined);
            if (!res.ok){
                throw new Error(`Request failed: ${res.status}`);
            }
                const data:MessageResponse[]=await res.json();

                return data.map((msg)=>({
                    id: msg.messageID.toString(),
                    senderUserId: msg.userID.toString(),
                    senderName: msg.username,
                    senderInitial: msg.username.charAt(0).toUpperCase(),
                    text: msg.messageText,
                    isOwn: msg.username === user?.username,
                }));

        };


    const loadMessages=async (roomId:string)=>{
        try{
            setMessages(await fetchMessages(roomId));
        }catch (err){
            console.error(err);
            toast.add({
                type:"error",
                description: "Could not load messages. please try again",
                priority:"high",
            })
        }
    }

    const handleRoomSelect = (roomId: string) => {
        setActiveRoomId(roomId);
        loadMessages(roomId);
    };

    const handleSendMessage = async (messageText: string) => {
        if (!user || !activeRoomId) return;
        setIsSending(true);

        try {
            const res = await fetchData("POST", `/api/messages`, {
                email: user.email,
                roomId: Number(activeRoomId),
                messageText: messageText,
            });

            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.error || "Failed to send message");
            }

            setComposeOpen(false);
            await loadMessages(activeRoomId);
        } catch (err: any) {
            console.error(err);
            toast.add({
                type: "error",
                description: err.message || "Message could not be sent.",
                priority: "high",
            });
        } finally {
            setIsSending(false);
        }
    };

    const handleDeleteMessage=async (messageId:string) =>{
        try{
            const res=await fetchData("DELETE", `/api/messages/${messageId}`,undefined);
            if (!res.ok){
                const errorData=await res.json();
                throw new Error(errorData.error || "Failed to delete message");
            }
            await loadMessages(activeRoomId);
        }catch (err:any){
            console.error(err);
            toast.add({
                type:"error",
                description:err.message || "Could not delete message.",
                priority:"high",
            });
        }
    };

    useEffect(() => {
        if (!user) return;

        const loadChatgroups = async () => {
            try {
                const res = await fetchData("GET", `/api/chats/${user.email}`, undefined);
                if (!res.ok) throw new Error(`Request failed: ${res.status}`);
                const data: ChatGroup[] = await res.json();
                setChatGroups(data);

                const mappedRooms: ChatRoom[] = data.map((room) => ({
                    id: room.roomId,
                    name: room.groupName,
                    time: room.createdDate?.toString() ?? "",
                    hasIcon: room.hasIcon,
                    chatAdmin: room.chatAdmin
                }));
                setRooms(mappedRooms);

                const requestedRoomId = (location.state as { roomId?: string } | null)?.roomId;
                const initialRoomId = requestedRoomId && data.some((g) => g.roomId === requestedRoomId)
                    ? requestedRoomId
                    : data[0]?.roomId;

                if (initialRoomId) {
                    setActiveRoomId(initialRoomId);
                    loadMessages(initialRoomId);
                }
            } catch (err) {
                console.error(err);
                toast.add({
                    type: "error",
                    description: "Could not load your chat groups.",
                    priority: "high",
                });
                navigate("/home");
            }
        };

        loadChatgroups();
    }, [user]);

    useEffect(() => {
        if (!activeRoomId ||!user){
            return;
        }

        let cancelled=false;

        const poll=async ()=>{
            if (document.hidden){
                return;
            }
            try{
               const latest=await fetchMessages(activeRoomId);
               if (cancelled){
                   return;
               }
               setMessages((prev)=>(sameMessage(prev, latest) ? prev:latest));
            }catch(err){
                console.error(err);
            }
        };

        const intervalId=setInterval(poll, POLL_INTERVAL_MS);
        return()=>{
            cancelled = true;
            clearInterval(intervalId);
        };
    }, [activeRoomId,user]);

    const activeGroup = chatGroups.find((g) => g.roomId === activeRoomId);
    return (
        <div className={"view-joined-chat-group-wrapper_div relative flex flex-row"}>
            <Navbar/>
            <section className={"flex flex-row h-dvh"}>
                <ChatGroupsList
                    rooms={rooms}
                    activeRoomId={activeRoomId}
                    onSelectRoom={handleRoomSelect}
                />
                <ViewChat
                    roomName={activeGroup?.groupName ?? "Select a chat"}
                    roomId={activeGroup?.roomId?? ""}
                    roomSubtitle={activeGroup?.groupInfo ?? "Group info"}
                    roomHasIcon={activeGroup?.hasIcon}
                    messages={messages}
                    onCompose={() => setComposeOpen(true)}
                    onDeleteMessage={handleDeleteMessage}
                    isAdmin={(Number(user?.userId) === Number(activeGroup?.chatAdmin.userId))}
                />
                <ComposeMessageModal
                    isOpen={composeOpen}
                    roomName={activeGroup?.groupName ?? "Chat"}
                    onClose={() => setComposeOpen(false)}
                    onSend={handleSendMessage}
                    isSending={isSending}
                />
            </section>
            <SendGroupInviteModal/>
            {
            <ManageChatGroupWrapper
                roomId={activeRoomId}
                onGroupUpdated={() => {
                    // Refresh the chat group list so name changes reflect in the sidebar
                    if (user) {
                        fetchData("GET", `/api/chats/${user.email}`, undefined)
                            .then(res => res.json())
                            .then(data => {
                                setChatGroups(data);
                                const mappedRooms: ChatRoom[] = data.map((room: any) => ({
                                    id: room.roomId,
                                    name: room.groupName,
                                    time: room.createdDate?.toString() ?? "",
                                    hasIcon: room.hasIcon,
                                    chatAdmin: room.chatAdmin,
                                }));
                                setRooms(mappedRooms);
                            })
                            .catch(console.error);
                    }
                }}
                onGroupLeft={() => {
                    // Reload chat groups after leaving
                    if (user) {
                        fetchData("GET", `/api/chats/${user.email}`, undefined)
                            .then(res => res.json())
                            .then(data => {
                                setChatGroups(data);
                                const mappedRooms: ChatRoom[] = data.map((room: any) => ({
                                    id: room.roomId,
                                    name: room.groupName,
                                    time: room.createdDate?.toString() ?? "",
                                    hasIcon: room.hasIcon,
                                    chatAdmin: room.chatAdmin,
                                }));
                                setRooms(mappedRooms);
                                if (data.length > 0) {
                                    setActiveRoomId(data[0].roomId);
                                    loadMessages(data[0].roomId);
                                } else {
                                    setActiveRoomId("");
                                    setMessages([]);
                                }
                            })
                            .catch(console.error);
                    }
                }}
            />}
        </div>
    )
}