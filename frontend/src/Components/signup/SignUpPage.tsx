import React, { useState } from "react";
import { User, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { z } from "zod";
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

const signUpSchema = z
  .object({
    username: z
      .string()
      .min(3, "Username must be at least 3 characters")
      .max(50, "Username must be at most 50 characters"),
    email: z.string().email("Please enter a valid email address"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters"),
      confirmPassword: z.string().min(1, "Please confirm your password"),
      // .regex(/[A-Z]/, "Password must contain an uppercase letter")
      // .regex(/[a-z]/, "Password must contain a lowercase letter")
      // .regex(/[0-9]/, "Password must contain a number"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type FieldErrors = Partial<Record<keyof SignUpFormData, string>>;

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
  const [errors, setErrors] = useState<FieldErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const navigate = useNavigate();

  const handleChange =
    (field: keyof SignUpFormData) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    };

  // Clear the error for a field as soon as the user focuses it to correct it
  const handleFocus = (field: keyof SignUpFormData) => () => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const result = signUpSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: FieldErrors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof SignUpFormData;
        if (field && !fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      }
      setErrors(fieldErrors);
      return;
    }

    setErrors({});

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
        <h1 className="signup-page__brand-title font-seasons ">
          Madibaz
          <br />
          Wild
        </h1>
        <p className="signup-page__brand-tagline font-agrandir font-bold"> Signup to start exploring</p>
      </div>

      <div className="signup-page__card">
        <h2 className="signup-page__title font-agrandir">Welcome to MadibazWild!</h2>
        <p className="signup-page__subtitle font-agrandir">Please enter your details below</p>

        <form className="signup-page__form mx-auto" onSubmit={handleSubmit} noValidate>
          <div className="signup-page__field-group">
            <div className="signup-page__field">
              <User size={20} className="signup-page__field-icon" />
              <input
                type="text"
                placeholder="Username"
                className="signup-page__input"
                value={formData.username}
                onChange={handleChange("username")}
                onFocus={handleFocus("username")}
              />
            </div>
            {errors.username && (
              <span className="signup-page__error">{errors.username}</span>
            )}
          </div>

          <div className="signup-page__field-group">
            <div className="signup-page__field">
              <Mail size={20} className="signup-page__field-icon" />
              <input
                type="email"
                placeholder="Email"
                className="signup-page__input"
                value={formData.email}
                onChange={handleChange("email")}
                onFocus={handleFocus("email")}
              />
            </div>
            {errors.email && (
              <span className="signup-page__error">{errors.email}</span>
            )}
          </div>

          <div className="signup-page__field-group">
            <div className="signup-page__field">
              <Lock size={20} className="signup-page__field-icon" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="signup-page__input"
                value={formData.password}
                onChange={handleChange("password")}
                onFocus={handleFocus("password")}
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
            {errors.password && (
              <span className="signup-page__error">{errors.password}</span>
            )}
          </div>

          <div className="signup-page__field-group">
            <div className="signup-page__field">
              <Lock size={20} className="signup-page__field-icon" />
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm password"
                className="signup-page__input"
                value={formData.confirmPassword}
                onChange={handleChange("confirmPassword")}
                onFocus={handleFocus("confirmPassword")}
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
            {errors.confirmPassword && (
              <span className="signup-page__error">{errors.confirmPassword}</span>
            )}
          </div>

          <button type="submit" className="signup-page__submit-btn">
            Signup
          </button>
        </form>

        <p className="signup-page__login-row font-agrandir">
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
