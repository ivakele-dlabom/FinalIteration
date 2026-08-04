import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { UserProvider } from "./context/UserContext.tsx";
import SignupPageWrapper from "./Components/signup/SignUpPageWrapper.tsx";
import LandingBody from "./Components/landing-body/LandingBody.tsx";
import LoginPageWrapper from "./Components/login/LoginPageWrapper.tsx";

function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/signup" element={<SignupPageWrapper />} />
            <Route path={"/home"} element={<LandingBody/>}/>
            <Route path={"/login"} element={<LoginPageWrapper/>}/>
        </Routes>
      </BrowserRouter>
    </UserProvider>
  )
}

export default App
