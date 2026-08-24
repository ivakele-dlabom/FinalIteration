import React, { useState } from "react";
import { X, Send } from "lucide-react";
import "./ComposeMessageModal.css";
import {toast} from "@/Components/ui/toast.tsx";

export interface ComposeMessageModalProps {
    isOpen: boolean;
    roomName: string;
    onClose: () => void;
    onSend: (messageText: string) => void;
    isSending?: boolean;
}

const ComposeMessageModal: React.FC<ComposeMessageModalProps> = ({
    isOpen,
    roomName,
    onClose,
    onSend,
    isSending = false,
}) => {
    const [messageText, setMessageText] = useState("");

    if (!isOpen) return null;

    const handleSend = () => {
        if (messageText.trim() === "" || isSending){
            toast.add({type: "error", description: "Please type your message before sending."})
        };
        onSend(messageText.trim());
        setMessageText("");
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="compose-modal__overlay" role="presentation" onClick={onClose}>
            <div
                className="compose-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="compose-modal-title"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="compose-modal__header">
                    <h2 id="compose-modal-title" className="compose-modal__title">
                        Message to {roomName}
                    </h2>
                    <button
                        type="button"
                        className="compose-modal__close-btn"
                        onClick={onClose}
                        aria-label="Close"
                    >
                        <X size={22} />
                    </button>
                </div>

                <div className="compose-modal__body">
                    <textarea
                        className="compose-modal__textarea"
                        placeholder="Type your message..."
                        value={messageText}
                        onChange={(e) => setMessageText(e.target.value)}
                        onKeyDown={handleKeyDown}
                        rows={4}
                        autoFocus
                    />
                </div>

                <div className="compose-modal__footer">
                    <button
                        type="button"
                        className="compose-modal__send-btn"
                        onClick={handleSend}
                        disabled={messageText.trim() === "" || isSending}
                    >
                        <Send size={18} />
                        {isSending ? "Sending..." : "Send"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ComposeMessageModal;
