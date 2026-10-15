import "./AdminLandingPage.css";
import {useEffect,useRef,useState} from "react"
import {useUser} from "../../context/UserContext.tsx";
import {useNavigate} from "react-router-dom";

export default function AdminLandingPage() {
    const {user,setUser}=useUser();
    const navigate=useNavigate();
    const [menuOpen,setMenuOpen]=useState(false);
    const menuRef=useRef<HTMLDivElement>(null);
    useEffect(() => {
        const handleClickOut=(e:MouseEvent)=>{
            if (menuRef.current && !menuRef.current.contains(e.target as Node)){
                setMenuOpen(false);
            }
        };
        document.addEventListener("mousedown",handleClickOut);
        return ()=>document.removeEventListener("mousedown",handleClickOut);
    }, []);

    const handleLogout=async ()=>{
        const token=localStorage.getItem("token");
        try{
            if (token){
                await fetch("http://localhost:8080/api/auth/logout",{
                    method:"POST",
                    headers:{Authorization: `Bearer ${token}`},
                });
            }
        }catch (err){
            console.error("logout request failed",err);
        }finally{
            localStorage.removeItem("token");
            setUser(null);
            navigate("/login",{replace:true});
        }
    };
    return(
        <div className="admin-landing">
            <header className="admin-landing-navbar">
                <h1 className="landing-logo">MadibazWild</h1>
                <div className="admin-landing-profile-wrapper" ref={menuRef}>
                    <button className="admin-landing-profile-icon" onClick={()=>setMenuOpen((open)=>!open)} aria-label="Profile menu" aria-haspopup="menu" aria-expanded={menuOpen}>
                        👤
                    </button>

                    {menuOpen &&(
                        <div className="admin-landing-dropdown" role="menu">
                            <button className="admin-landing-dropdown-item" role="menuitem"onClick={handleLogout}>
                                Logout
                            </button>
                        </div>

                    )}
                </div>

            </header>
            <div className="admin-landing-body">
                <div className="admin-landing-card">
                    <h2 className="admin-landing-welcome">
                        Welcome back, {user?.username ?? "Admin"}!
                    </h2>
                    <div className="admin-landing-actions">
                        <button
                            className="admin-landing-btn"
                            onClick={() => navigate("/set-quiz")}
                        >
                            Set Quiz
                        </button>
                        <button
                            className="admin-landing-btn"
                            onClick={() => navigate("/register-animal")}
                        >
                            Register Animal
                        </button>
                        <button
                            className="admin-landing-btn"
                            onClick={() => navigate("/add-badge")}
                        >
                            Add Badge
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}