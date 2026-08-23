import {createContext,useContext,useState, type ReactNode} from "react";

interface ModalContextType {
    isOpen: boolean;
    openModal: () => void;
    closeModal: () =>void;
}

const ModalContext = createContext<ModalContextType|undefined>(undefined);

export const ModalProvider: React.FC<{ children: ReactNode}> = ({children}) =>{
    const[isOpen, setIsOpen] = useState(false);
    const openModal =() => setIsOpen(true);
    const closeModal = ()=>setIsOpen(false);


    return(
        <ModalContext.Provider value={{ isOpen, openModal, closeModal }}>
            {children}
        </ModalContext.Provider>
    );
};

export const useModal =(): ModalContextType =>{
    const context = useContext(ModalContext);
    if(!context){
        throw new Error("Modal must be used with the ModalProvider")
    }
    return context;
}