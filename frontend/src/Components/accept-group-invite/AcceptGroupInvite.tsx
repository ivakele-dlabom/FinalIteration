import "./AcceptGroupInvite.css"

type AcceptGroupInvitePopup = {
    groupName: string;
    onClose: () => void;
}

export default function AcceptGroupInvite({groupName, onClose}: AcceptGroupInvitePopup){
    return(
        <div className="accept-group-popup-overlay">
            <div className="accept-group-popup">
                <button className="accept-group-popup-close" onClick={onClose}>×</button>
                <h2>You are now a member of the following chat group:</h2>
                <div className="accept-group-popup-group-name">
                    <span className="accept-group-popup-label">GROUP NAME</span>
                    <span className="accept-group-popup-value">{groupName}</span>
                </div>
            </div>
        </div>
    )
}