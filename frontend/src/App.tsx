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
import CreateQuiz from "./Components/create-quiz/CreateQuiz.tsx";
import RegisterAnimal from "./Components/register-animal/RegisterAnimal.tsx";
import CreateChatGroup from "./Components/create-chat-group/CreateChatGroup.tsx";

import JoinActivityWrapper from "./Components/join-activity/JoinActivityWrapper.tsx";
import LogSighting from "./Components/log-sighting/LogSighting.tsx";

import { ViewActivitiesPage } from "./Components/view-activities-page/ViewActivitiesPage.tsx";
import LifeList from "@/Components/life-list/LifeList.tsx";
import AnimalsMenu from "@/Components/animals-menu/AnimalsMenu.tsx";
import AnimalsInfoPage from "@/Components/animals-info-list/AnimalsInfoPage.tsx";
import ViewActivityInviteWrapper from "./Components/view-activity-invite/ViewActivityInviteWrapper.tsx";
import QuizTakingPage from "@/Components/quiz-taking/QuizTakingPage.tsx";
import ViewGroupInviteWrapper from "./Components/view-group-invite/ViewGroupInviteWrapper.tsx";
import ViewBadges from "./Components/badges/ViewBadges.tsx";


function App() {
  return (
    <BrowserRouter>
      <UserProvider>
        <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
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
           <Route path={"/set-quiz"} element={<CreateQuiz/>}/>
           <Route path={"/register-animal"} element={<RegisterAnimal/>}/>
           <Route path={"/life-list"} element={<LifeList/>}/>
           <Route path={"/log-sighting"} element={<LogSighting/>}/>
            <Route path={"/animals-list"} element={<AnimalsMenu/>}/>
            <Route path={"/animal-info/:anName/:animalId"} element={<AnimalsInfoPage/>}/>
            <Route path={"/join-activity/:activityId"} element={<JoinActivityWrapper/>}/>
             <Route path={"/activities"} element={<ViewActivitiesPage/>}/>
             <Route path={"/activity-invite/:notificationId"} element={<ViewActivityInviteWrapper/>}/>
            <Route path="/quiz/:quizId" element={<QuizTakingPage />} />
            <Route path={"/create-chat-group"} element={<CreateChatGroup/>}/>
            <Route path={"/group-invite/:notificationId"} element={<ViewGroupInviteWrapper/>}/>
            <Route path={"/badges"} element={<ViewBadges/>}/>
        </Routes>
      </UserProvider>
    </BrowserRouter>
  )
}

export default App




