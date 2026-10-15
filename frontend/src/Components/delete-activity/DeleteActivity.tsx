import "./DeleteActivity.css"

type DeleteActivityModalProps = {
    activityName: string;
    onConfirm: () => void;
    onCancel: () => void;
}

export default function DeleteActivity({ activityName, onConfirm, onCancel }: DeleteActivityModalProps) {
    return (
        <div className="delete-popup-overlay">
            <div className="delete-popup">
                <button className="delete-popup-close" onClick={onCancel}>×</button>
                <h2>Are you sure you want to delete this activity?</h2>

                <div className="delete-popup-activity-name">
                    <span className="delete-popup-label">ACTIVITY NAME</span>
                    <span className="delete-popup-value">{activityName || "[Name]"}</span>
                </div>

                <p className="delete-popup-warning" style={{ textAlign: "center" }}>This cannot be undone</p>

                <div className="delete-popup-buttons">
                    <button className="delete-popup-btn-delete" onClick={onConfirm}>
                        DELETE ACTIVITY
                    </button>
                    <button className="delete-popup-btn-back" onClick={onCancel}>
                        GO BACK
                    </button>
                </div>
            </div>
        </div>
    )
}