import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { UserProvider } from "./context/UserContext.tsx";
import SignUpPageWrapper from "./Components/signup/SignUpPageWrapper.tsx";
import LandingBody from "./Components/landing-body/LandingBody.tsx";
import LoginPageWrapper from "./Components/login/LoginPageWrapper.tsx";
import {EditProfileWrapper} from "./Components/edit-profile/EditProfileWrapper.tsx";
import AdminLandingPage from "./Components/admin/AdminLandinPage.tsx";
import ViewProfileWrapper from "./Components/view-profile/ViewProfileWrapper.tsx";
import {ViewOtherUserProfileWrapper} from "@/Components/view-other-user-profile/ViewOtherUserProfileWrapper.tsx";
import AddBadge from "./Components/add-badge/AddBadge.tsx"
import CreateActivity from "./Components/create-activity/CreateActivity.tsx"
import UpdateActivityWrapper from "./Components/update-activity/UpdateActivityWrapper.tsx"
import DeleteActivity from "./Components/delete-activity/DeleteActivity.tsx"
import SetIdentificationGoal from "@/Components/new-goal/SetIdentificationGoal.tsx";
import CreateQuizPage from "./Components/create-quiz/CreateQuizPage.tsx";
import RegisterAnimal from "./Components/register-animal/RegisterAnimal.tsx";
import ViewBadges from "@/Components/badges/ViewBadges.tsx";
import JoinActivityWrapper from "./Components/join-activity/JoinActivityWrapper.tsx";
import LogSighting from "./Components/log-sighting/LogSighting.tsx";
import ActivitiesList from "./Components/browse-activities/ActivitiesList.tsx";
import { ViewActivitiesPage } from "./Components/view-activities-page/ViewActivitiesPage.tsx";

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
           <Route path={"/admin"} element={<AdminLandingPage/>}/>
           <Route path={"/add-badge"} element={<AddBadge/>}/>
           <Route path={"/create-activity"} element={<CreateActivity/>}/>
            <Route path={"/new-goal"} element={<SetIdentificationGoal/>}/>
           <Route path={"/update-activity/:activityId"} element={<UpdateActivityWrapper/>}/>
           <Route path={"/delete-activity"} element={<DeleteActivity/>}/>
           <Route path={"/set-quiz"} element={<CreateQuizPage/>}/>
           <Route path={"/register-animal"} element={<RegisterAnimal/>}/>
           <Route path={"/join-activity/:activityId"} element={<JoinActivityWrapper/>}/>
 <Route path={"/log-sighting"} element={<LogSighting/>}/>
  <Route path={"/activities"} element={<ViewActivitiesPage/>}/>
            <Route path="/badges" element={<ViewBadges />} />

        </Routes>
      </UserProvider>
    </BrowserRouter>
  )
}

export default App
