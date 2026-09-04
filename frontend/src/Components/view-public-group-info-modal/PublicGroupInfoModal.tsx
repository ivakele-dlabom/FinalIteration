import {useModal} from "../view-expert-info/ExpertModalContext.tsx";

type PublicChatGroup ={

}

const PublicGroupInfoModal: React.FC = () =>{
    const {isOpen, closeModal} = useModal();

    if(!isOpen)
        return null;

    return(
        <div className={"public-group-modal-container"}>
            <div className={"public-group-modal-overlay"} onClick={closeModal}></div>
        </div>
    )
}
