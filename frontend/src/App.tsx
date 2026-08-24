import './App.css'
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { UserProvider } from "./context/UserContext.tsx";
import SignUpPageWrapper from "./Components/signup/SignUpPageWrapper.tsx";
import LandingBody from "./Components/landing-body/LandingBody.tsx";
import LoginPageWrapper from "./Components/login/LoginPageWrapper.tsx";
import {EditProfileWrapper} from "./Components/edit-profile/EditProfileWrapper.tsx";
import AdminLandingPage from "./Components/admin/AdminLandinPage.tsx";
import ViewProfileWrapper from "./Components/view-profile/ViewProfileWrapper.tsx";
import {ViewOtherUserProfileWrapper} from "@/Components/view-other-user-profile/ViewOtherUserProfileWrapper.tsx";

function App() {
  return (
    <BrowserRouter>
      <UserProvider>
        <Routes>
          <Route path="/signup" element={<SignUpPageWrapper />} />
          <Route path={"/home"} element={<LandingBody/>}/>
          <Route path={"/login"} element={<LoginPageWrapper/>}/>
          <Route path={"/edit-profile"} element={<EditProfileWrapper/>} />
          <Route path={"/profile"} element={<ViewProfileWrapper/>} />
          <Route path={"/admin"} element={<AdminLandingPage/>}/>
          <Route path={"/view/users/:email"} element={<ViewOtherUserProfileWrapper/>}/>

        </Routes>
      </UserProvider>
    </BrowserRouter>
  )
}

export default App