import {useState} from 'react'
import AcceptFriendRequestModal, {type MutualFriend} from "./AcceptFriendRequestModal.tsx";
import {useModal} from "../../context/ModalContext.tsx";
import {toast} from '@/Components/ui/toast.tsx';



export interface FriendRequestData {
    requestId: number;
    senderUsername: string;
    senderEmail: string;
    avatarUrl?: string;
}

interface AcceptFriendRequestModalWrapperProps {
    friendRequest: FriendRequestData;
    mutualFriends?: MutualFriend[];
    mutualFriendsCount?: number;
    onResolved?: () => void;
}

export const AcceptFriendRequestModalWrapper = ({
    friendRequest,
    mutualFriends = [],
    mutualFriendsCount = 0,
    onResolved,
}: AcceptFriendRequestModalWrapperProps) => {
  const {friendRequest: friendRequestState, setFriendRequest} = useModal();

    const handleOnAccept = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`http://localhost:8089/api/friends/accept/${friendRequest.requestId}`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                },
            });

            if (response.ok) {
                setFriendRequest(false);
                onResolved?.();
            } else {
                toast.add({ type: 'error', description: 'Failed to accept friend request' });
            }
        } catch (error) {
            console.error("Error accepting friend request:", error);
        }
    }

    const handleOnDecline = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`http://localhost:8089/api/friends/decline/${friendRequest.requestId}`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                },
            });

            if (response.ok) {
                setFriendRequest(false);
                onResolved?.();
            } else {
              toast.add({ type: 'error', description: 'Failed to decline friend request' });
            }
        } catch (error) {
          toast.add({ type: 'error', description: 'Failed to decline friend request' });
        }
    }

    const handleClose = () => {
        setFriendRequest(false);
    }

    return (
        <AcceptFriendRequestModal
            isOpen={friendRequestState}
            name={friendRequest.senderUsername}
            avatarUrl={friendRequest.avatarUrl ?? "/avatars/default.jpg"}
            mutualAcceptFriends={mutualFriends}
            mutualAcceptFriendsCount={mutualFriendsCount}
            onClose={handleClose}
            onDecline={handleOnDecline}
            onAccept={handleOnAccept}
        />
    )
}
