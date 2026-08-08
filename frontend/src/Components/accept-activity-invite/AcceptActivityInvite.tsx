import "./AcceptActivityInvite.css"

type AcceptActivityInvitePopup={
    activityName: string;
    onClose: () => void;
    }

export default function AcceptActivityInvite({activityName, onClose}:AcceptActivityInvitePopup){
    return(
        <div className="accept-invite-popup-screen">
        <div className="accept-invite-popup">
        <button className = "accept-invite-popup-close" onClick = {onClose}>×</button>
        <h2>You are now a member of the following activity:</h2>
        <div className="accept-invite-popup-activity-name">
        <span className="accept-invite-popup-label">ACTIVITY NAME</span>
        <span className="accept-invite-popup-value">[{activityName}]</span>
        </div>
        </div>
        </div>
        )}