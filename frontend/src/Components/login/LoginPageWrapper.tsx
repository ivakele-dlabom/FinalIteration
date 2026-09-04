import React from "react";
import LoginPage from "./LoginPage";
import { useNavigate } from "react-router-dom";
import BgImage from "./assets/zebras-on-south-campus.jpg";

const LoginPageWrapper: React.FC = () => {
  const navigate = useNavigate();
  const onSignUpClick = () => {
    navigate("/signup");
  };
  return (
    <LoginPage
      backgroundUrl={BgImage}
      onLogin={(data) => console.log("login", data)}
      onForgotPassword={() => console.log("forgot password")}
      onSignUpClick={onSignUpClick}
    />
  );
};

export default LoginPageWrapper;