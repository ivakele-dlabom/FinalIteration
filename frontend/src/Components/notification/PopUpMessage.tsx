type MessagePop={
    message:string;
    onClose:()=>void;
};

export default function PopUpMessage({message,onClose}:MessagePop) {
    return(
        <div className="message-container">
            <span>{message}</span>
            <button type="button" className="message-close" onClick={onClose}>
                ✕
            </button>
        </div>
    );
}