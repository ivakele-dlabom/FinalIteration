import "./DeclineGroupInvite.css"

type DeclineGroupInvitePopup = {
    groupName: string;
    onConfirm: () => void;
    onCancel: () => void;
}

export default function DeclineGroupInvite({groupName, onConfirm, onCancel}: DeclineGroupInvitePopup){
    return(
        <div className="decline-invite-popup-screen">
            <div className="decline-invite-popup">
                <button className="decline-invite-popup-close" onClick={onCancel}>×</button>
                <h2>Are you sure you want to decline this group invite?</h2>
                <div className="decline-invite-popup-group-name">
                    <span className="decline-invite-popup-label">GROUP NAME</span>
                    <span className="decline-invite-popup-value">[{groupName}]</span>
                </div>
                <p className="decline-invite-popup-warning">You will be unable to join this group again</p>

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
    )
}