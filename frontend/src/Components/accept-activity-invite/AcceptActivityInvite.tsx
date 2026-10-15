import "./AcceptActivityInvite.css"

type AcceptActivityInvitePopup={
    activityName: string;
    onClose: () => void;
    }

export default function AcceptActivityInvite({activityName, onClose}:AcceptActivityInvitePopup){
    return(
        <div className="accept-activity-popup-overlay">
        <div className="accept-activity-popup">
        <button className = "accept-activity-popup-close" onClick = {onClose}>×</button>
        <h2>You are now a member of the following activity:</h2>
        <div className="accept-activity-popup-activity-name">
        <span className="accept-activity-popup-label">ACTIVITY NAME</span>
        <span className="accept-activity-popup-value">{activityName}</span>
        </div>
        </div>
        </div>
        )}