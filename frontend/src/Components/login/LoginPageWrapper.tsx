import React from "react";
import LoginPage from "./LoginPage";
import { useNavigate } from "react-router-dom";

const LoginPageWrapper: React.FC = () => {
  const navigate = useNavigate();
  const onSignUpClick = () => {
    navigate("/signup");
  };
  return (
    <LoginPage
      backgroundUrl="/backgrounds/savanna.jpg"
      onLogin={(data) => console.log("login", data)}
      onForgotPassword={() => console.log("forgot password")}
      onSignUpClick={onSignUpClick}
    />
  );
};

export default LoginPageWrapper;
