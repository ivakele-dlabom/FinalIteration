import React from "react";
import { X, UserPlus, ShieldCheck } from "lucide-react";
import "./SendFriendRequestModal.css";

export interface SendFriendRequestModalProps {
  isOpen: boolean;
  recipientName: string;
  onClose?: () => void;
  onCancel?: () => void;
  onSendRequest?: () => void;
  sending: boolean;
}

const SendFriendRequestModal: React.FC<SendFriendRequestModalProps> = ({
  isOpen,
  recipientName,
  onClose,
  onCancel,
  onSendRequest,
    sending,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="send-friend-request-modal__overlay"
      role="presentation"
      onClick={onClose}
    >
      <div
        className="send-friend-request-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="send-friend-request-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="send-friend-request-modal__close-btn"
          onClick={onClose}
          aria-label="Close"
        >
          <X size={26} />
        </button>

        <div className="send-friend-request-modal__icon-circle">
          <UserPlus size={40} strokeWidth={1.75} />
        </div>

        <h2
          id="send-friend-request-title"
          className="send-friend-request-modal__title font-agrandir"
        >
          Send friend request?
        </h2>

        <p className="send-friend-request-modal__subtitle font-agrandir">
          You&apos;re about to send friend request to
        </p>
        <p className="send-friend-request-modal__name font-agrandir">{recipientName}</p>

        <div className="send-friend-request-modal__info-box">
          <ShieldCheck size={20} className="send-friend-request-modal__info-icon" />
          <p className="send-friend-request-modal__info-text font-agrandir">
            If they accept, you&apos;ll be able to see each other&apos;s profiles
            and connect
          </p>
        </div>

        <div className="send-friend-request-modal__footer">
          <button
            type="button"
            className="send-friend-request-modal__cancel-btn font-agrandir"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            type="button"
            className={`send-friend-request-modal__send-btn font-agrandir ${sending? " disabled" : ""}`}
            onClick={onSendRequest}
          >
            Send request
          </button>
        </div>
      </div>
    </div>
  );
};

export default SendFriendRequestModal;