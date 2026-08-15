import './App.css'
import LifeList from "./Components/life-list/LifeList.tsx";

function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/signup" element={<SignupPageWrapper />} />
            <Route path={"/home"} element={<LandingBody/>}/>
            <Route path={"/login"} element={<LoginPageWrapper/>}/>
          <Route path={"/edit-profile"} element={<EditProfileWrapper/>} />
          <Route path={"/profile"} element={<ViewProfilePageWrapper/>}/>
        </Routes>
      </BrowserRouter>
    </UserProvider>
  )
}

export default App
