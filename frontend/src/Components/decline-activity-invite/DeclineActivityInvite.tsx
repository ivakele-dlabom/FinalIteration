import "./DeclineActivityInvite.css"

type DeclineActivityInvitePopup={
    activityName: string;
    onConfirm: () => void;
    onCancel: () => void;
    }

export default function DeclineActivityInvite({activityName ,onConfirm,onCancel}:DeclineActivityInvitePopup){
    return(
        <div className="decline-activity-popup-overlay">
        <div className="decline-activity-popup">
        <button className = "decline-activity-popup-close" onClick = {onCancel}>×</button>
        <h2>Are you sure you want to decline this activity invite?</h2>
        <div className="decline-activity-popup-activity-name">
        <span className="decline-activity-popup-label">ACTIVITY NAME</span>
        <span className="decline-activity-popup-value">{activityName}</span>
        </div>
        <p className="decline-activity-popup-warning" style={{ textAlign: "center" }}>You will be unable to join this activity again</p>
                   <div className="decline-activity-popup-buttons">
                      <button className="decline-activity-popup-btn-decline" onClick={onConfirm}>Decline Invite</button>
                            <button className="decline-activity-popup-btn-back" onClick={onCancel}>Go Back</button>
                        </div>
        </div>
        </div>
        )}