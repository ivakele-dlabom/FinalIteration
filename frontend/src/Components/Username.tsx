import {useNavigate} from "react-router-dom";
interface Props {
    email: string
    username: string
}
export const Username = ({username, email}: Props) => {
    const navigate = useNavigate();
    const onClick = () => {
        navigate( `/view/users/${email}`);
    }
    return (
        <button onClick={onClick}>{username}</button>
    )
}
