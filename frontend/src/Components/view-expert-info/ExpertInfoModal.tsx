import {useModal} from "./ExpertModalContext";
import "./ExpertInfoModal.css";

type Expert ={
    title: string;
    name: string;
    phoneNum: string;
}

const expertNames: Expert[] = [
    {title: "Snake catcher", name: "Sarah Brown", phoneNum: "+27(67) 123-12346"},
    {title: "Snake catcher", name: "Josh Brown", phoneNum: "+27(86) 123-45667"},
    {title: "Grysbok trail organiser",name: "Amy Lee", phoneNum: "+27(35) 345-13345"}
]

const  ExpertInfoModal: React.FC = ()=>{
    const {isOpen, closeModal} = useModal();

    if(!isOpen) return null;

    return(
        <div className={"expert-info-modal-container"}>
            <div className={"expert-modal-overlay"}></div>
            <div className={"expert-info-modal"} onClick={(e) => e.stopPropagation()}>
                <h2 className={"expert-info-title"}>EXPERT CONTACT INFORMATION</h2>
                {expertNames.map((item:Expert, index) => (
                    <div className = {"expert-list-container"}>
                        <p key = {index} className={"expert-entry-title"}>{item.title}</p>
                        <p key = {index} className={"expert-entry-name"}>{item.name}</p>
                        <p key = {index} className={"expert-entry-phoneNum"}>{item.phoneNum}</p>
                    </div>
                ))}
                <button className = {"expert-info-return"} type={"submit"} onClick={closeModal}>RETURN</button>
            </div>
        </div>
    )
}
export default ExpertInfoModal;