import "./DeclineActivityInvite.css"

type DeclineActivityInvitePopup={
    activityName: string;
    onConfirm: () => void;
    onCancel: () => void;
    }

export default function DeclineActivityInvite({activityName ,onConfirm,onCancel}:DeclineActivityInvitePopup){
    return(
        <div className="decline-invite-popup-screen">
        <div className="decline-invite-popup">
        <button className = "decline-invite-popup-close" onClick = {onCancel}>×</button>
        <h2>Are you sure you want to decline this activity invite?</h2>
        <div className="decline-invite-popup-activity-name">
        <span className="decline-invite-popup-label">ACTIVITY NAME</span>
        <span className="decline-invite-popup-value">[{activityName}]</span>
        </div>
        <p className="decline-invite-popup-warning">You will be unable to join this activity again</p>

                        <div className="decline-invite-popup-buttons">
                            <button className="decline-invite-popup-btn-decline" onClick={onConfirm}>
                                Decline Invite
                            </button>
                            <button className="decline-invite-popup-btn-back" onClick={onCancel}>
                                Go Back
                            </button>
                        </div>
        </div>
        </div>
        )}