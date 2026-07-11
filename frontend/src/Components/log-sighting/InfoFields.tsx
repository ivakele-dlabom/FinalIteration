import Dropdown from './Dropdown';
import PhotoBlock from "./PhotoBlock.tsx";

export default function InfoFields(){


    return(
    <div className ={"info-fields"}>
        <h2 className={"location-title"}>*LOCATION</h2>
        <Dropdown />
        <h2 className={"photo-title"}>HAVE A PHOTO? UPLOAD HERE</h2>
        {/*<PhotoBlock/>*/}
        <PhotoBlock/>
    </div>
   )
}