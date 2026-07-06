import './App.css'
// import Login from './components/login/Login'
import {ProfilePage} from "./Components/profile-page/ProfilePage.tsx";
import MiddleLandingTop from "./Components/landing-body/MiddleLandingTop.tsx";
import MiddleLandingSectionBottom from "./Components/landing-body/MiddleLandingSectionBottom.tsx";


function App() {

  return (
      <>
      <ProfilePage/><MiddleLandingTop/><MiddleLandingSectionBottom/>
      </>
  )
}

export default App
