import React, { useState } from "react";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { z } from "zod";
import "./LoginPage.css";
import {useNavigate} from "react-router-dom";
import {useUser} from "../../context/UserContext.tsx";
import {toast} from "@/Components/ui/toast.tsx";

export interface LoginResponseData {
  userId:number,
  token: string,
  username: string,
  email: string,
  userRole: string
}
export interface LoginFormData {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface LoginPageProps {
  backgroundUrl: string;
  onLogin?: (data: LoginFormData) => void;
  onForgotPassword?: () => void;
  onSignUpClick?: () => void;
}

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

type FieldErrors = Partial<Record<"email" | "password", string>>;

const LoginPage: React.FC<LoginPageProps> = ({
  backgroundUrl,
  onForgotPassword,
  onSignUpClick,
}) => {
  const [formData, setFormData] = useState<LoginFormData>({
    email: "",
    password: "",
    rememberMe: false,
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { setUser} = useUser();
  const rememberMe = localStorage.getItem("rememberMe") === "true";

  if (rememberMe) {
    navigate("/home");
  }

  // Clear a field's error as soon as the user focuses it to correct it
  const handleFocus = (field: keyof FieldErrors) => () => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const result = loginSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: FieldErrors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof FieldErrors;
        if (field && !fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      }
      setErrors(fieldErrors);
      return;
    }

    setErrors({});

    try {
      const  response = await fetch('http://localhost:8089/api/auth/login',{
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });

      if (!response.ok) {
        toast.add({ title: "error", description: "Invalid email or password.", type: "error" });
        return;
      }

      // sign in successful
      const data: LoginResponseData = await response.json();
      const loggedInUser = {
        userId: String(data.userId),
        email: data.email,
        username: data.username,
        userRole: data.userRole
      }
     setUser(loggedInUser);
     localStorage.setItem('token', data.token);
     localStorage.setItem('rememberMe', String(formData.rememberMe));

     if (data.userRole === "ADMIN") {
       navigate("/admin");
     } else {
       navigate("/home");
     }
     return;




    } catch (error) {
      console.error('Error:', error);
      toast.add({ title: "Error", description: "Could not log in. Please try again.", type: "error" });
    }
  };

  return (
    <div
      className="madibaz-login"
      style={{ backgroundImage: `url(${backgroundUrl})` }}
    >
      <div className="madibaz-login__brand">
        <h1 className="madibaz-login__brand-title font-seasons">

          <br />
          Madibaz
          <br/>
          Wild
        </h1>
        <p className="madibaz-login__brand-tagline font-agrandir">Log in to start exploring</p>
      </div>

      <main className="madibaz-login__card">
        <div className="madibaz-login__header">
          <h2 className="madibaz-login__title font-seasons">Welcome!</h2>
          <p className="madibaz-login__subtitle font-agrandir">
            Please enter your e-mail and password
          </p>
        </div>

        <form className="madibaz-login__form" onSubmit={handleSubmit} noValidate>
          <div className="madibaz-login__field-group">
            <div className="madibaz-login__field">
              <Mail size={18} className="madibaz-login__field-icon" />
              <input
                id="email"
                name="email"
                type="email"
                placeholder="E-mail"
                className="madibaz-login__input"
                value={formData.email}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, email: e.target.value }))
                }
                onFocus={handleFocus("email")}
              />
            </div>
            {errors.email && (
              <span className="madibaz-login__error">{errors.email}</span>
            )}
          </div>

          <div className="madibaz-login__field-group">
            <div className="madibaz-login__field">
              <Lock size={18} className="madibaz-login__field-icon" />
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="madibaz-login__input madibaz-login__input--with-toggle"
                value={formData.password}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, password: e.target.value }))
                }
                onFocus={handleFocus("password")}
              />
              <button
                type="button"
                className="madibaz-login__toggle-btn"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && (
              <span className="madibaz-login__error">{errors.password}</span>
            )}
          </div>

          <div className="madibaz-login__options-row">
            <label className="madibaz-login__remember font-agrandir">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                checked={formData.rememberMe}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    rememberMe: e.target.checked,
                  }))
                }
              />
              Remember me
            </label>

            <button
              type="button"
              className="madibaz-login__forgot-link"
              onClick={onForgotPassword}
            >
              Forgot password?
            </button>
          </div>

          <button type="submit" className="madibaz-login__submit-btn font-agrandir">
            Log In
          </button>
        </form>

        <p className='madibaz-login__signup-row font-agrandir'>
          Don&apos;t have an account?{" "}
          <button
            type="button"
            className="madibaz-login__signup-link"
            onClick={onSignUpClick}
          >
            Sign up here
          </button>
        </p>
      </main>
    </div>
  );
};

export default LoginPage;
