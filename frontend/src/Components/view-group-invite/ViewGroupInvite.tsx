import { useState } from "react";
import "./ViewGroupInvite.css"
import AcceptGroupInvite from "../accept-group-invite/AcceptGroupInvite.tsx";
import DeclineGroupInvite from "../decline-group-invite/DeclineGroupInvite.tsx";
import Navbar from "../navBar/NavBar.tsx";

type GroupInvite = {
    notificationId: number;
    roomId: number;
    groupName: string;
    senderUsername: string;
    createdDate: string;
    publicStatus: "public" | "private";
};

type Props = {
    invite: GroupInvite;
    onAccept: () => Promise<void>;
    onDecline: () => Promise<void>;
    onDone: () => void;
};

export default function ViewGroupInvite({ invite, onAccept, onDecline, onDone }: Props) {
    const [showAccept, setShowAccept] = useState(false);
    const [showDecline, setShowDecline] = useState(false);
    const [error, setError] = useState("");

    async function handleAccept() {
        try {
            await onAccept();
            setShowAccept(true);
        } catch (err) {
            setError(err instanceof Error ? err.message :"Could not accept the invite. Please try again.");
            console.error(err);
        }
    }

    function handleDecline() {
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
            <div className="group-invite-popup-screen">
                <div className="group-invite-popup">
                    <h2>You have been invited to the following group:</h2>

                    <div className="group-invite-header">
                        <div className="group-invite-icon-placeholder" />
                        <span className="group-invite-name">[{invite.groupName}]</span>
                    </div>

                    <div className="group-invite-field">
                        <span className="group-invite-label">ADMIN (INVITED BY)</span>
                        <span className="group-invite-value">[{invite.senderUsername}]</span>
                    </div>

                    <div className="group-invite-field">
                        <span className="group-invite-label">CREATED ON</span>
                        <span className="group-invite-value">[{invite.createdDate}]</span>
                    </div>

                    <div className="group-invite-field">
                        <span className="group-invite-label">OPEN TO</span>
                        <span className="group-invite-value">[{invite.publicStatus}]</span>
                    </div>

                    {error && <p className="group-invite-error">{error}</p>}

                    <div className="group-invite-buttons">
                        <button className="group-invite-btn-accept" type="button" onClick={handleAccept}>ACCEPT INVITE</button>
                        <button className="group-invite-btn-decline" type="button" onClick={handleDecline}>DECLINE INVITE</button>
                    </div>
                </div>
            </div>

            {showAccept && (
                <AcceptGroupInvite
                    groupName={invite.groupName}
                    onClose={() => { setShowAccept(false); onDone(); }}
                />
            )}
            {showDecline && (
                <DeclineGroupInvite
                    groupName={invite.groupName}
                    onConfirm={handleDeclineConfirm}
                    onCancel={() => setShowDecline(false)}
                />
            )}
        </>
    )
}