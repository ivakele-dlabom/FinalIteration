import "./AdminLandingPage.css";
import {useUser} from "../../context/UserContext.tsx";
import {useNavigate} from "react-router-dom";

export default function AdminLandingPage() {
    const {user}=useUser();
    const navigate=useNavigate();

    return(
        <div className="admin-landing">
            <header className="admin-landing-navbar">
                <h1 className="landing-logo">MadibazWild</h1>
                <div className="admin-landing-profile-icon">👤</div>
            </header>
            <div className="admin-landing-body">
                <div className="admin-landing-card">
                    <h2 className="admin-landing-welcome">
                        Welcome back, {user?.username ?? "Admin"}!
                    </h2>
                    <div className="admin-landing-actions">
                        <button
                            className="admin-landing-btn"
                            onClick={() => navigate("/admin/set-quiz")}
                        >
                            Set Quiz
                        </button>
                        <button
                            className="admin-landing-btn"
                            onClick={() => navigate("/admin/register-animal")}
                        >
                            Register Animal
                        </button>
                        <button
                            className="admin-landing-btn"
                            onClick={() => navigate("/admin/add-badge")}
                        >
                            Add Badge
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}