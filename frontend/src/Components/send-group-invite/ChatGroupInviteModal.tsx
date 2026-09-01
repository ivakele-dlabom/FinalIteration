import React from "react";
import { X } from "lucide-react";
import "./ChatGroupInviteModal.css";

export interface InviteFriend {
  id: string;
  name: string;
  initials: string;
}

export interface OrganicInviteModalProps {
  isOpen: boolean;
  friends: InviteFriend[];
  onClose?: () => void;
  onInvite?: (friendId: string) => void;
}

const ChatGroupInviteModal: React.FC<OrganicInviteModalProps> = ({
  isOpen,
  friends,
  onClose,
  onInvite,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="organic-invite-modal__overlay"
      role="presentation"
      onClick={onClose}
    >
      <div
        className="organic-invite-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="organic-invite-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="organic-invite-modal__close-btn"
          onClick={onClose}
          aria-label="Close modal"
        >
          <X size={26} strokeWidth={1.5} />
        </button>

        <div className="organic-invite-modal__header">
          <h2 id="organic-invite-title" className="organic-invite-modal__title">
            Invite friends to chat group
          </h2>
        </div>

        <div className="organic-invite-modal__list">
          {friends.map((friend) => (
            <div key={friend.id} className="organic-invite-modal__item">
              <div className="organic-invite-modal__item-left">
                <div className="organic-invite-modal__avatar">
                  {friend.initials}
                </div>
                <span className="organic-invite-modal__name">{friend.name}</span>
              </div>

              <button
                type="button"
                className="organic-invite-modal__invite-btn"
                onClick={() => onInvite?.(friend.id)}
              >
                Invite
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ChatGroupInviteModal;
