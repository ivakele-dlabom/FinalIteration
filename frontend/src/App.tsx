import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { UserProvider } from "./context/UserContext.tsx";
import SignupPageWrapper from "./Components/signup/SignUpPageWrapper.tsx";
import LandingBody from "./Components/landing-body/LandingBody.tsx";
import LoginPageWrapper from "./Components/login/LoginPageWrapper.tsx";
import ViewProfilePageWrapper from "./Components/view-profile/ViewProfileWrapper.tsx";
import {EditProfileWrapper} from "./Components/edit-profile/EditProfileWrapper.tsx";

import ActivityListWrapper from "./Components/browse-activities/ActivityListWrapper.tsx";
import GroupInviteModalWrapper from "./Components/join-public-chatgroup/GroupInviteModalWrapper.tsx";

function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/signup" element={<SignupPageWrapper />} />
            <Route path={"/home"} element={<LandingBody/>}/>
            <Route path={"/login"} element={<LoginPageWrapper/>}/>
            <Route path={"/view-profile"} element={<ViewProfilePageWrapper/>}/>
          <Route path={"/edit-profile"} element={<EditProfileWrapper/>} />
          <Route path={"/test"} element={<ViewProfilePageWrapper />} />
        </Routes>
      </BrowserRouter>
    </UserProvider>
  )
}

export default App
