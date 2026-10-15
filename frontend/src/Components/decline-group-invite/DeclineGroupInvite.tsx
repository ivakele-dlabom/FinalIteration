import "./DeclineGroupInvite.css"

type DeclineGroupInvitePopup = {
    groupName: string;
    onConfirm: () => void;
    onCancel: () => void;
}

export default function DeclineGroupInvite({groupName, onConfirm, onCancel}: DeclineGroupInvitePopup){
    return(
        <div className="decline-group-popup-overlay">
            <div className="decline-group-popup">
                <button className="decline-group-popup-close" onClick={onCancel}>×</button>
                <h2>Are you sure you want to decline this group invite?</h2>
                <div className="decline-group-popup-group-name">
                    <span className="decline-group-popup-label">GROUP NAME</span>
                    <span className="decline-group-popup-value">{groupName}</span>
                </div>
                <p className="decline-group-popup-warning" style={{ textAlign: "center" }}>You will be unable to join this group again</p>

                <div className="decline-group-popup-buttons">
                    <button className="decline-group-popup-btn-decline" onClick={onConfirm}>
                        Decline Invite
                    </button>
                    <button className="decline-group-popup-btn-back" onClick={onCancel}>
                        Go Back
                    </button>
                </div>
            </div>
        </div>
    )
}