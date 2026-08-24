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
import LogSighting from "@/Components/log-sighting/LogSighting.tsx";
import LifeListPage from "@/Components/life-list/LifeList.tsx";
import ViewSightingPage from "@/Components/view-sighting/ViewSightingPage.tsx";
import AnimalsInfoPage from "@/Components/animals-info-list/AnimalsInfoPage.tsx";
import AnimalsListPage from "@/Components/animals-list/AnimalsListPage.tsx";
import SpeciesInfoPage from "@/Components/view-species-info/SpeciesInfoPage.tsx";
import UpdateSighting from "@/Components/update-sighting/UpdateSighting.tsx";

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
          <Route path={"/log-sighting"} element={<LogSighting/>}/>
          <Route path={"/life-list"} element={<LifeListPage/>}/>
          <Route path={"/view-sighting/:speciesId"} element={<ViewSightingPage/>}/>
          <Route path={"/animals-list"} element={<AnimalsListPage/>}/>
          <Route path={"/animals-info/:anName/:animalId"} element={<AnimalsInfoPage/>}/>
          <Route path={"/species-info/:speciesId"} element={<SpeciesInfoPage/>}/>
          <Route path={"/update-sighting/:sightingId"} element={<UpdateSighting/>}/>
        </Routes>
      </UserProvider>
    </BrowserRouter>
  )
}

export default App