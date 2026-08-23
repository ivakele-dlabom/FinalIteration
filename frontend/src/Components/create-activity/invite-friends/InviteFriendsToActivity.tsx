import "./InviteFriendsToActivity.css";

export interface Friend {
    id: string;
    name: string;
    avatarUrl?: string;
    avatarInitial: string;
}

type InviteFriendsModalProps = {
    friends: Friend[];
    selectedIds: Set<string>;
    onToggle: (friendId: string) => void;
    onClose: () => void;
    loading?: boolean;
    error?: string;
};

export default function InviteFriendsToActivity({ friends, selectedIds, onToggle, onClose, loading, error }: InviteFriendsModalProps) {
    return (
        <div className="invite-friends-overlay">
            <div className="invite-friends-modal">
                <button className="invite-friends-close" onClick={onClose} aria-label="Close">×</button>
                <h2 className="invite-friends-heading">INVITE FRIENDS</h2>

                {loading && <p className="invite-friends-empty">Loading friends...</p>}
                {error && <p className="invite-friends-empty">{error}</p>}

                {!loading && !error && friends.length === 0 && (
                    <p className="invite-friends-empty">You don't have any friends to invite yet.</p>
                )}

                {!loading && !error && friends.length > 0 && (
                    <ul className="invite-friends-list">
                        {friends.map((friend) => {
                            const isSelected = selectedIds.has(friend.id);
                            return (
                                <li className="invite-friends-row" key={friend.id}>
                                    <div className="invite-friends-person">
                                        <div className="invite-friends-avatar">
                                            {friend.avatarUrl ? (
                                                <img src={friend.avatarUrl} alt={friend.name} />
                                            ) : (
                                                <span>{friend.avatarInitial}</span>
                                            )}
                                        </div>
                                        <span className="invite-friends-name">{friend.name}</span>
                                    </div>
                                    <button
                                        type="button"
                                        className={"invite-friends-btn" + (isSelected ? " invited" : "")}
                                        onClick={() => onToggle(friend.id)}
                                    >
                                        {isSelected ? "Selected" : "Invite"}
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                )}
            </div>
        </div>
    );
}