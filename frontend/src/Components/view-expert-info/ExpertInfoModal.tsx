import {useModal} from "./ExpertModalContext";
import "./ExpertInfoModal.css";
import {X} from "lucide-react";

type Expert ={
    title: string;
    name: string;
    phoneNum: string;
}

const expertNames: Expert[] = [
    {title: "Snake catcher", name: "Sarah Brown", phoneNum: "+27(67) 123-12346"},
    {title: "Snake catcher", name: "Josh Brown", phoneNum: "+27(86) 123-45667"},
    {title: "Grysbok trail organiser", name: "Amy Lee", phoneNum: "+27(35) 345-13345"}
]

const ExpertInfoModal: React.FC = () => {
    const {isOpen, closeModal} = useModal();

    if (!isOpen) return null;

    return (
        <div className={"expert-info-modal-container"}>
            <div className={"expert-modal-overlay"} onClick={closeModal}></div>
            <div className={"expert-info-modal"} onClick={(e) => e.stopPropagation()}>
               <span>
                    <h2 className={"expert-info-title"}>EXPERT CONTACT INFORMATION</h2>
                    <button className={"expert-info-return"} type={"button"} onClick={closeModal} aria-label="Close">
                        <X size = {26}/>
                    </button>
               </span>

                <div className={"expert-list"}>
                    {expertNames.map((item: Expert, index) => (
                        <div className={"expert-list-container"} key={index}>
                            <p className={"expert-entry-name"}>
                                <span className={"expert-entry-title"}>{item.title}: </span>{item.name}
                            </p>
                            <p className={"expert-entry-phoneNum"}>{item.phoneNum}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
export default ExpertInfoModal;
