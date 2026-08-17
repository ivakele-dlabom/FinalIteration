import "./AcceptGroupInvite.css"

type AcceptGroupInvitePopup = {
    groupName: string;
    onClose: () => void;
}

export default function AcceptGroupInvite({groupName, onClose}: AcceptGroupInvitePopup){
    return(
        <div className="accept-invite-popup-screen">
            <div className="accept-invite-popup">
                <button className="accept-invite-popup-close" onClick={onClose}>×</button>
                <h2>You are now a member of the following chat group:</h2>
                <div className="accept-invite-popup-group-name">
                    <span className="accept-invite-popup-label">GROUP NAME</span>
                    <span className="accept-invite-popup-value">[{groupName}]</span>
                </div>
            </div>
        </div>
    )
}