// import { useEffect, useState, useCallback } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import ChatRoom from "./ChatRoom.tsx";
// import {useUser} from "@/context/UserContext.tsx";
//
// type chatRoom={
//     roomId:number;
//     groupName:string;
//     publicStatuc:string;
//
// };
//
// type MessageItem={
//     messageID:number;
//     roomID:number;
//     userID:number;
//     username:string;
//     messageText:string;
//     messageDate:string;
//     messageTime:string;
// };
//
// export default function ChatRoomWrapper(){
//     const { roomId }=useParams<{roomId:string}>()
//     const navigate=useNavigate();
//     const{ user }=useUser();
//
//     const[rooms,setRooms]=useState<ChatRoom[]>([]);
// }