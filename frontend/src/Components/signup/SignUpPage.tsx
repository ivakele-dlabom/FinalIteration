import React, { useState } from "react";
import { User, Mail, Lock, Eye, EyeOff } from "lucide-react";
import "./SignUpPage.css";
import {useNavigate} from "react-router-dom";
import { toast } from "@/Components/ui/toast.tsx";



export interface SignupResponse {
  token: string,
  username: string,
  email: string,
  userRole: string
}
export interface SignUpFormData {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface SignUpPageProps {
  backgroundUrl: string;
  onSignup?: (data: SignUpFormData) => void;
  onLoginClick?: () => void;
}

const SignUpPage: React.FC<SignUpPageProps> = ({
  backgroundUrl,
  onLoginClick,
}) => {
  const [formData, setFormData] = useState<SignUpFormData>({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const navigate = useNavigate();

  const handleChange =
    (field: keyof SignUpFormData) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('http://localhost:8089/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: formData.email,
          username: formData.username,
          password: formData.password,
          userRole: "user"
        }),
      });

      // sign in successful
      toast.add({ title: "Success", description: "You have been signed up successfully!" })
      navigate("/login")

    } catch (error) {
      toast.add({ title: "Error", description: "Failed to sign up. Please try again." })
    }
  };

  return (
    <div
      className="signup-page"
      style={{ backgroundImage: `url(${backgroundUrl})` }}
    >
      <div className="signup-page__overlay" />

      <div className="signup-page__brand">
        <h1 className="signup-page__brand-title">
          Madibaz
          <br />
          Wild
        </h1>
        <p className="signup-page__brand-tagline font-bold"> Signup to start exploring</p>
      </div>

      <div className="signup-page__card">
        <h2 className="signup-page__title">Welcome to MadibazWild!</h2>
        <p className="signup-page__subtitle">Please enter your details below</p>

        <form className="signup-page__form mx-auto" onSubmit={handleSubmit}>
          <div className="signup-page__field">
            <User size={20} className="signup-page__field-icon" />
            <input
              type="text"
              placeholder="Username"
              className="signup-page__input"
              value={formData.username}
              onChange={handleChange("username")}
            />
          </div>

          <div className="signup-page__field">
            <Mail size={20} className="signup-page__field-icon" />
            <input
              type="email"
              placeholder="Email"
              className="signup-page__input"
              value={formData.email}
              onChange={handleChange("email")}
            />
          </div>

          <div className="signup-page__field">
            <Lock size={20} className="signup-page__field-icon" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="signup-page__input"
              value={formData.password}
              onChange={handleChange("password")}
            />
            <button
              type="button"
              className="signup-page__toggle-btn"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <div className="signup-page__field">
            <Lock size={20} className="signup-page__field-icon" />
            <input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm password"
              className="signup-page__input"
              value={formData.confirmPassword}
              onChange={handleChange("confirmPassword")}
            />
            <button
              type="button"
              className="signup-page__toggle-btn"
              onClick={() => setShowConfirmPassword((v) => !v)}
              aria-label={
                showConfirmPassword ? "Hide password" : "Show password"
              }
            >
              {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <button type="submit" className="signup-page__submit-btn">
            Signup
          </button>
        </form>

        <p className="signup-page__login-row">
          Have an account already?{" "}
          <button
            type="button"
            className="signup-page__login-link"
            onClick={onLoginClick}
          >
            Login here
          </button>
        </p>
      </div>
    </div>
  );
};

export default SignUpPage;
