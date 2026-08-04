import React from "react";
import LoginPage from "./LoginPage";

const LoginPageWrapper: React.FC = () => {
  return (
    <LoginPage
      backgroundUrl="/backgrounds/savanna.jpg"
      onLogin={(data) => console.log("login", data)}
      onForgotPassword={() => console.log("forgot password")}
      onSignUpClick={() => console.log("go to signup")}
    />
  );
};

export default LoginPageWrapper;
