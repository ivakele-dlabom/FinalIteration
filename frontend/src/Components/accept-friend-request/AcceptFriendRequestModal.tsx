import React from "react";
import { X, UserPlus } from "lucide-react";
import "./AcceptFriendRequestModal.css";

export interface MutualFriend {
  id: string;
  avatarUrl?: string;
  initial?: string;
  color?: string;
}

export interface AcceptFriendRequestModalProps {
  isOpen: boolean;
  name: string;
  avatarUrl: string;
  mutualAcceptFriends: MutualFriend[];
  mutualAcceptFriendsCount: number;
  onClose?: () => void;
  onDecline?: () => void;
  onAccept?: () => void;
}

const AcceptFriendRequestModal: React.FC<AcceptFriendRequestModalProps> = ({
  isOpen,
  name,
  avatarUrl,
  mutualAcceptFriends,
  mutualAcceptFriendsCount,
  onClose,
  onDecline,
  onAccept,
}) => {

    // TODO: comes after the user clicked to view a message sent from the notification
  if (!isOpen) return null;

  return (
    <div className="friend-request-modal__overlay" role="presentation" onClick={onClose}>
      <div
        className="friend-request-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="friend-request-name"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="friend-request-modal__close-btn"
          onClick={onClose}
          aria-label="Close"
        >
          <X size={26} />
        </button>

        <div className="friend-request-modal__avatar-wrap">
          <img src={avatarUrl} alt={name} className="friend-request-modal__avatar" />
          <div className="friend-request-modal__avatar-badge">
            <UserPlus size={20} />
          </div>
        </div>

        <h2 id="friend-request-name" className="friend-request-modal__name">
          {name}
        </h2>
        <p className="friend-request-modal__subtitle mx-auto">Sent you a friend request</p>

        <div className="friend-request-modal__mutuals">
          {mutualAcceptFriends.map((friend) => (
            <div
              key={friend.id}
              className="friend-request-modal__mutual-avatar"
              style={
                friend.avatarUrl
                  ? { backgroundImage: `url(${friend.avatarUrl})` }
                  : { backgroundColor: friend.color ?? "#7a9a72" }
              }
            >
              {!friend.avatarUrl && friend.initial}
            </div>
          ))}
        </div>

        <p className="friend-request-modal__mutual-count">
          {mutualAcceptFriendsCount} mutual friends
        </p>

        <div className="friend-request-modal__footer">
          <button
            type="button"
            className="friend-request-modal__decline-btn"
            onClick={onDecline}
          >
            Decline
          </button>
          <button
            type="button"
            className="friend-request-modal__accept-btn"
            onClick={onAccept}
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
};

export default AcceptFriendRequestModal;