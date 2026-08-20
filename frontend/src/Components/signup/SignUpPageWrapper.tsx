import React from "react";
import SignUpPage from "./SignUpPage";
import {useUser} from "../../context/UserContext.tsx";
import { useNavigate } from 'react-router-dom';
import BgImage from "./assets/zebras-on-south-campus.jpg";
import { toast } from "@/Components/ui/toast.tsx";

const SignupPageWrapper: React.FC = () => {
  const { user} = useUser()
  const navigate = useNavigate();
  if (user != null) {
    console.log("user is logged in, redirecting to home");
    toast.add({ title: "Authenticated", description: "You are logged in!", type: "success"})
    navigate("/home");
  }

  return (
    <SignUpPage
      backgroundUrl={BgImage}
      onSignup={(data) => console.log("signup", data)}
      onLoginClick={() => console.log("go to login")}
    />
  );
};

export default SignupPageWrapper;
