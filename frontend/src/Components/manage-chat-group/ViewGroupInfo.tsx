import  {useState} from 'react'
import {Calendar, Check, Copy, Users, X} from "lucide-react";
import {toast} from "@/Components/ui/toast.tsx";
import {useModal} from "@/context/ModalContext.tsx";
interface Props {
    groupName: string;
    memberCount: number;
    avatarUrl?: string;
    aboutText: string;
    createdBy: string;
    createdOn: string;
    groupLink: string;
    onLeaveGroup?: () => void;
    isLeaving?: boolean;
}
export const ViewGroupInfo = ({    groupName,
                                  memberCount,
                                  avatarUrl,
                                  aboutText,
                                  createdBy,
                                  createdOn,
                                  groupLink,
                                  onLeaveGroup,
                                  isLeaving}: Props) => {

    const [copied, setCopied] = useState(false);
    const {viewChatGroupInfo, setViewChatGroupInfo} = useModal();



    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(groupLink);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        } catch {
            toast.add({type: "warning", description: "Copy no working, please copy the link manually"})
        }
    };



    return (
        <div className={`group-info overflow-y-auto font-agrandir
        absolute top-[128px] right-0 h-141 w-80 bg-gray-800
          transition-transform duration-300 ease-in-out
          z-100
          ${viewChatGroupInfo? 'translate-x-0' : 'translate-x-full'}
        ` + " absolute"}>

            <div className="group-info__header">
                <h2 className="group-info__title">Group Info</h2>
                <button
                    type="button"
                    className="group-info__close-btn"
                    onClick={() => setViewChatGroupInfo(false)}
                    aria-label="Close"
                >
                    <X size={22} />
                </button>
            </div>

            <div className="group-info__avatar-section">
                <div className="group-info__avatar-wrap size-25">
                    <div
                        className="group-info__avatar"
                        style={avatarUrl ? { backgroundImage: `url(${avatarUrl})` } : undefined}
                    >
                        {!avatarUrl && <Users size={40} strokeWidth={1.5} />}
                    </div>
                    <input
                        type="file"
                        accept="image/*"
                        className="group-info__file-input"
                    />
                </div>

                <div className="group-info__name-row">

                    <h3 className="group-info__name">{groupName}</h3>

                </div>
                <p className="group-info__member-count">{memberCount} members</p>
            </div>

            <div className="group-info__section">
                <div className="group-info__section-header">
                    <h4 className="group-info__section-title">About</h4>

                </div>
                <p className="group-info__about-text">{aboutText}</p>

                <div className="group-info__created-row">
                    <Calendar size={16} className="group-info__created-icon" />
                    <div className="group-info__created-text">
                        <span>Created by {createdBy}</span>
                        <span>on {createdOn}</span>
                    </div>
                </div>
            </div>

            <div className="group-info__section group-info__section--no-border">
                <h4 className="group-info__section-title">Group link</h4>
                <div className="group-info__link-row">
                    <input
                        type="text"
                        className="group-info__link-input"
                        value={groupLink}
                        readOnly
                    />
                    <button
                        type="button"
                        className="group-info__copy-btn"
                        onClick={handleCopy}
                    >
                        {copied ? <Check size={16} /> : <Copy size={16} />}
                        {copied ? "Copied" : "Copy"}
                    </button>
                </div>


                <button
                    className={"mt-6 flex items-center justify-center text-white bg-red-500 py-4 font-xl font-bold text-bold w-full rounded-md"}
                    onClick={onLeaveGroup}
                    disabled={isLeaving}
                >
                    {isLeaving ? "Leaving..." : "Leave group"}
                </button>
            </div>
        </div>
    )
}
