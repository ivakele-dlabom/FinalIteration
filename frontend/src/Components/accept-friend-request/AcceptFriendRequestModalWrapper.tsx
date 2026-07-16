import  {useState} from 'react'
import AcceptFriendRequestModal, {type MutualFriend} from "./AcceptFriendRequestModal.tsx";

export const AcceptFriendRequestModalWrapper = () => {
    const mutualFriends: MutualFriend[] = [
        { id: "1", avatarUrl: "/avatars/friend1.jpg" },
        { id: "2", initial: "I", color: "#1a9e9e" },
        { id: "3", initial: "B", color: "#9c3fa8" },
        { id: "4", avatarUrl: "/avatars/friend4.jpg" },
        { id: "5", initial: "S", color: "#b7cba6" },
    ];
 const [isOpen, setIsOpen] = useState(true);

 const handleOnAccept = () => {
     // TODO: make the connection in backend
 }


 const handleOnDecline = () => {
     setIsOpen(false);
     // TODO: Remove from the notification


 }

  return (
    <AcceptFriendRequestModal
      isOpen={isOpen}
      name="Ivakele Dlabom"
      avatarUrl="/avatars/ivakele.jpg"
      mutualAcceptFriends={mutualFriends}
      mutualAcceptFriendsCount={5}
      onClose={() => setIsOpen(false)}
      onDecline={handleOnDecline}
      onAccept={handleOnAccept}
    />
  )
}
