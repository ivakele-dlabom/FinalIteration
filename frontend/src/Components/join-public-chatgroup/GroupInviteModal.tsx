import React from "react";
import { X, Globe, Users, MessageCircle, Calendar } from "lucide-react";
import "./GroupInviteModal.css";

export interface GroupFeature {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface GroupInviteModalProps {
  isOpen: boolean;
  groupName: string;
  isPublic: boolean;
  iconUrl?: string;
  description: string;
  memberCount: string;
  messagesPerDay: string;
  createdOn: string;
  features: GroupFeature[];
  onClose?: () => void;
  onJoin?: () => void;
  onCancel?: () => void;
}

const GroupInviteModal: React.FC<GroupInviteModalProps> = ({
  isOpen,
  groupName,
  isPublic,
  iconUrl,
  description,
  memberCount,
  messagesPerDay,
  createdOn,
  features,
  onClose,
  onJoin,
  onCancel,
}) => {
  if (!isOpen) return null;

  return (
    <div className="group-invite-modal__overlay" role="presentation" onClick={onClose}>
      <div
        className="group-invite-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="group-invite-name"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="group-invite-modal__close-btn"
          onClick={onClose}
          aria-label="Close"
        >
          <X size={26} />
        </button>

        <header className="group-invite-modal__header">
          <div
            className="group-invite-modal__icon"
            style={iconUrl ? { backgroundImage: `url(${iconUrl})` } : undefined}
          >
            {!iconUrl && <Users size={32} className="group-invite-modal__icon-fallback" />}
          </div>

          <div>
            <h1 id="group-invite-name" className="group-invite-modal__name">
              {groupName}
            </h1>
            <div className="group-invite-modal__visibility">
              <Globe size={16} />
              {isPublic ? "Public room" : "Private room"}
            </div>
          </div>
        </header>

        <p className="group-invite-modal__description">{description}</p>

        <div className="group-invite-modal__stats">
          <div className="group-invite-modal__stat">
            <Users size={22} className="group-invite-modal__stat-icon" />
            <span className="group-invite-modal__stat-value">{memberCount}</span>
            <span className="group-invite-modal__stat-label">Members</span>
          </div>

          <div className="group-invite-modal__stat">
            <MessageCircle size={22} className="group-invite-modal__stat-icon" />
            <span className="group-invite-modal__stat-value">{messagesPerDay}</span>
            <span className="group-invite-modal__stat-label">Messages per day</span>
          </div>

          <div className="group-invite-modal__stat">
            <Calendar size={22} className="group-invite-modal__stat-icon" />
            <span className="group-invite-modal__stat-value">Created</span>
            <span className="group-invite-modal__stat-label">{createdOn}</span>
          </div>
        </div>

        <div className="group-invite-modal__features">
          {features.map((feature) => (
            <div key={feature.id} className="group-invite-modal__feature">
              <div className="group-invite-modal__feature-icon">{feature.icon}</div>
              <div className="group-invite-modal__feature-text">
                <h3 className="group-invite-modal__feature-title">{feature.title}</h3>
                <p className="group-invite-modal__feature-desc">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="group-invite-modal__actions">
          <button type="button" className="group-invite-modal__join-btn" onClick={onJoin}>
            Join group
          </button>
          <button
            type="button"
            className="group-invite-modal__cancel-btn"
            onClick={onCancel}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default GroupInviteModal;
