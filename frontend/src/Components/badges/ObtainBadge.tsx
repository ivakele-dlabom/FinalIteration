import "./ObtainBadge.css";

const API_BASE = "http://localhost:8089";

type ObtainBadgeProps = {
    badgeId: number;
    badgeName: string;
    earnedMessage: string;
    dateEarned: string;
    onClose: () => void;
};

export default function ObtainBadge({ badgeId, badgeName, earnedMessage, dateEarned, onClose }: ObtainBadgeProps) {

    function formatDate(dateStr: string): string {
        const date = new Date(dateStr);
        const day = String(date.getDate()).padStart(2, "0");
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const year = String(date.getFullYear()).slice(-2);
        return `${day}:${month}:${year}`;
    }

    return (
        <div className="obtain-badge-overlay" onClick={onClose}>
            <div className="obtain-badge-card" onClick={(e) => e.stopPropagation()}>
                <button
                    className="obtain-badge-close"
                    onClick={onClose}
                    aria-label="Close"
                >
                    ×
                </button>

                <h1 className="obtain-badge-title">{badgeName}</h1>
                <p className="obtain-badge-date">Earned {formatDate(dateEarned)}</p>

                <img
                    src={`${API_BASE}/api/badges/${badgeId}/image`}
                    alt={badgeName}
                    className="obtain-badge-image"
                />

                <p className="obtain-badge-message">{earnedMessage}</p>
            </div>
        </div>
    );
}