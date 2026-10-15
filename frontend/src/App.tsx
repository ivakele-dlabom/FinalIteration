import './App.css'
import {BrowserRouter, Routes, Route, Navigate} from "react-router-dom";
import { UserProvider } from "./context/UserContext.tsx";
import { ModalProvider } from "@/context/ModalContext.tsx";
import SignUpPageWrapper from "./Components/signup/SignUpPageWrapper.tsx";
import LandingBody from "./Components/landing-body/LandingBody.tsx";
import LoginPageWrapper from "./Components/login/LoginPageWrapper.tsx";
import {EditProfileWrapper} from "./Components/edit-profile/EditProfileWrapper.tsx";
import AdminLandingPage from "./Components/admin/AdminLandinPage.tsx";
import ViewProfileWrapper from "./Components/view-profile/ViewProfileWrapper.tsx";
import ChatGroupListPage from "@/Components/view-joined-chat-groups/ChatGroupListPage.tsx";
import {ViewOtherUserProfileWrapper} from "@/Components/view-other-user-profile/ViewOtherUserProfileWrapper.tsx";
import {ViewJoinedChatGroupWrapper} from "@/Components/view-joined-chat-groups/ViewJoinedChatGroupWrapper.tsx";
import {ViewActivitiesPage} from "@/Components/view-activities-page/ViewActivitiesPage.tsx";
import LogSighting from "@/Components/log-sighting/LogSighting.tsx";
import LifeListPage from "@/Components/life-list/LifeList.tsx";
import ViewSightingPage from "@/Components/view-sighting/ViewSightingPage.tsx";
import AnimalsInfoPage from "@/Components/animals-info-list/AnimalsInfoPage.tsx";
import AnimalsListPage from "@/Components/animals-list/AnimalsListPage.tsx";
import SpeciesInfoPage from "@/Components/view-species-info/SpeciesInfoPage.tsx";
import UpdateSighting from "@/Components/update-sighting/UpdateSighting.tsx";
import AddBadge from "./Components/add-badge/AddBadge.tsx";
import CreateActivity from "./Components/create-activity/CreateActivity.tsx";
import UpdateActivityWrapper from "./Components/update-activity/UpdateActivityWrapper.tsx";
import SetIdentificationGoal from "@/Components/new-goal/SetIdentificationGoal.tsx";
import CreateQuiz from "./Components/create-quiz/CreateQuiz.tsx";
import RegisterAnimal from "./Components/register-animal/RegisterAnimal.tsx";
import CreateChatGroup from "./Components/create-chat-group/CreateChatGroup.tsx";
import JoinActivityWrapper from "./Components/join-activity/JoinActivityWrapper.tsx";
import ViewActivityInviteWrapper from "./Components/view-activity-invite/ViewActivityInviteWrapper.tsx";
import QuizTakingPage from "@/Components/quiz-taking/QuizTakingPage.tsx";
import ViewGroupInviteWrapper from "./Components/view-group-invite/ViewGroupInviteWrapper.tsx";
import ViewBadges from "./Components/badges/ViewBadges.tsx";
import ExpertInfoModal from "@/Components/view-expert-info/ExpertInfoModal.tsx";
import {ModalProvider as ExpertModalProvider} from "@/Components/view-expert-info/ExpertModalContext.tsx";
import { BadgeProvider } from "@/Components/badges/BadgeChecker.tsx";

function App() {
  return (
    <BrowserRouter>
      <UserProvider>
        <ModalProvider>
          <ExpertModalProvider>
          <ExpertInfoModal/>
          <BadgeProvider>
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/signup" element={<SignUpPageWrapper />} />
            <Route path="/home" element={<LandingBody />} />
            <Route path="/login" element={<LoginPageWrapper />} />
            <Route path="/edit-profile" element={<EditProfileWrapper />} />
            <Route path="/profile" element={<ViewProfileWrapper />} />
            <Route path="/admin" element={<AdminLandingPage />} />
            <Route path="/view/users/:email" element={<ViewOtherUserProfileWrapper />} />
            <Route path="/chat-groups" element={<ChatGroupListPage />} />
            <Route path="/chats" element={<ViewJoinedChatGroupWrapper />} />
            <Route path="/log-sighting" element={<LogSighting />} />
            <Route path="/life-list" element={<LifeListPage />} />
            <Route path="/view-sighting/:speciesId" element={<ViewSightingPage />} />
            <Route path="/animals-list" element={<AnimalsListPage />} />
            <Route path="/animals-info/:anName/:animalId" element={<AnimalsInfoPage />} />
            <Route path="/species-info/:speciesId" element={<SpeciesInfoPage />} />
            <Route path="/update-sighting/:sightingId" element={<UpdateSighting />} />
            <Route path="/add-badge" element={<AddBadge />} />
            <Route path="/create-activity" element={<CreateActivity />} />
            <Route path="/new-goal" element={<SetIdentificationGoal />} />
            <Route path="/update-activity/:activityId" element={<UpdateActivityWrapper />} />
            {/*<Route path="/delete-activity" element={<DeleteActivity />} />*/}
            <Route path="/set-quiz" element={<CreateQuiz />} />
            <Route path="/register-animal" element={<RegisterAnimal />} />
            <Route path="/join-activity/:activityId" element={<JoinActivityWrapper />} />
            <Route path="/activities" element={<ViewActivitiesPage />} />
            <Route path="/activity-invite/:notificationId" element={<ViewActivityInviteWrapper />} />
            <Route path="/quiz/:quizId" element={<QuizTakingPage />} />
            <Route path="/create-chat-group" element={<CreateChatGroup />} />
            <Route path="/group-invite/:notificationId" element={<ViewGroupInviteWrapper />} />
            <Route path="/badges" element={<ViewBadges />} />
            <Route path="*" element={<Navigate to="/home" replace />} />
            {/*<Route path="/chat/:roomId" element={<ChatRoomWrapper />} />*/}
          </Routes>
          </BadgeProvider>
          </ExpertModalProvider>
        </ModalProvider>
      </UserProvider>
    </BrowserRouter>
  )
}

export default App
