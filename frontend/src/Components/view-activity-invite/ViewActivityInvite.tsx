import { useState } from "react";
import "./ViewActivityInvite.css"
import AcceptActivityInvite from "../accept-activity-invite/AcceptActivityInvite.tsx";
import DeclineActivityInvite from "../decline-activity-invite/DeclineActivityInvite.tsx";
import Navbar from "../navBar/NavBar.tsx";

type ActivityInvite = {
    notificationId: number;
    activityId: number;
    title: string;
    description: string;
    location: string;
    activityDate: string;
    activityTime: string;
    visibility: "public" | "private";
    roomId: number | null;
    hasChatGroup: boolean;
};

type Props = {
    invite: ActivityInvite;
    onAccept: (joinChatGroup: boolean) => Promise<void>;
    onDecline: () => Promise<void>;
    onDone: () => void;
};

export default function ViewActivityInvite({ invite, onAccept, onDecline, onDone }: Props) {
    const [joinGroup, setJoinGroup] = useState(false);
    const [showAccept, setShowAccept] = useState(false);
    const [showDecline, setShowDecline] = useState(false);
    const [error, setError] = useState("");

    const [submitting, setSubmitting] = useState(false);

    async function handleAcceptClick() {
        setSubmitting(true);
        try {
            await onAccept(joinGroup);
            setShowAccept(true);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Could not accept the invite. Please try again.");
            console.error(err);
        } finally {
            setSubmitting(false);
        }
    }

    function handleDeclineClick() {
        setShowDecline(true);
    }

    async function handleDeclineConfirm() {
        try {
            await onDecline();
            setShowDecline(false);
            onDone();
        } catch (err) {
            setError(err instanceof Error ? err.message :"Could not decline the invite. Please try again.");
            console.error(err);
        }
    }

    return (
        <>
            <Navbar/>
            <div className="activity-invite" >
                <div className="activity-invite-body" >
                <h2 className="activity-invite-heading"> You have been invited to the following activity:</h2>
                    <div className="activity-invite-form" >
                        <div className="activity-invite-left" >
                            <div className="activity-invite-field">
                                <span className="activity-invite-label">ACTIVITY NAME</span>
                                <span className="activity-invite-value">[{invite.title}]</span>
                            </div>

                            <div className="activity-invite-field">
                                <span className="activity-invite-label">ACTIVITY DATE</span>
                                <span className="activity-invite-value">[{invite.activityDate}]</span>
                            </div>

                            <div className="activity-invite-field">
                                <span className="activity-invite-label">ACTIVITY TIME</span>
                                <span className="activity-invite-value">[{invite.activityTime}]</span>
                            </div>

                            <div className="activity-invite-field">
                                <span className="activity-invite-label">ACTIVITY START LOCATION</span>
                                <span className="activity-invite-value">[{invite.location}]</span>
                            </div>

                            <div className="activity-invite-field">
                                <span className="activity-invite-label">ACTIVITY VISIBILITY</span>
                                <span className="activity-invite-value">[{invite.visibility}]</span>
                            </div>
                        </div>
                        <div className="activity-invite-right">
                            <div className="activity-invite-field activity-invite-description">
                                <span className="activity-invite-label">ACTIVITY DESCRIPTION</span>
                                <span className="activity-invite-value">[{invite.description}]</span>
                            </div>

                            {invite.hasChatGroup && (
                                <label className="activity-invite-checkbox">
                                    <input
                                        type="checkbox"
                                        checked={joinGroup}
                                        onChange={(e) => setJoinGroup(e.target.checked)}
                                    />
                                    Join Chat Group
                                </label>
                            )}
                        </div>
                        </div>
                    {error && <p className="activity-invite-error">{error}</p>}
                    <div className="activity-invite-buttons">
                        <button className="activity-invite-btn-accept" type="button" onClick={handleAcceptClick} disabled={submitting}>Accept Invite</button>
                        <button className="activity-invite-btn-decline" type="button" onClick={handleDeclineClick} disabled={submitting}>Decline Invite</button>
                    </div>
                    </div>
            </div>
            {showAccept && (
                <AcceptActivityInvite
                    activityName={invite.title}
                    onClose={() => { setShowAccept(false); onDone(); }}
                />
            )}
            {showDecline && (
                <DeclineActivityInvite
                    activityName={invite.title}
                    onConfirm={handleDeclineConfirm}
                    onCancel={() => setShowDecline(false)}
                />
            )}
        </>
    )
}