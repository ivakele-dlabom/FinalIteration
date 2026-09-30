import { MessageSquareText, UserCircle } from "lucide-react";
import SubNav from "./SubNav.tsx";
import SearchBar from "../search-bar/SearchBar.tsx";
import { useNavigate } from "react-router-dom";
import NotificationBell from "@/Components/notification/NotificationBell.tsx";
import {useState} from "react";
import {ProfileMenu} from "@/Components/navBar/ProfileMenu.tsx";


const tempList = [
    { name: "Cape Weaver",scientificName:  "Ploceus capensis"},
    {name: "Southern Masked Weaver", scientificName: "Ploceus velatus"},
    {name: "Spectacled Weaver", scientificName: "Ploceus ocularis"},
    {name: "test", scientificName: "test"}]

export default function Navbar() {
  const navigate = useNavigate();
    const [profileMenu, setProfileMenu] = useState(false);

  const handleMessagesClick = () => {
      navigate("/chat-groups");
  }

  return (
      <div className={"flex-row gap-2"}>
        <nav className="w-full bg-[#E0EFD9] px-3 sm:px-4 py-4 border-b-2 border-[#7FA96C]">
            <div className="flex items-center justify-between gap-4 flex-wrap w-full">
                <button onClick={() => navigate("/home")}
                        className="hover:cursor-pointer font-serif text-2xl sm:text-3xl text-[#3C502E] shrink-0">
                    MadibazWild
                </button>
                {/* Logo */}
                <div className="flex items-center gap-5 sflex-wrap justify-end">
                    {/* Search */}
                    <div className="w-40 sm:w-56 md:w-64 min-w-0">
                        <SearchBar suggestions={tempList}/>
                    </div>

                    {/* Icons */}
                    <div className="flex items-center gap-5 shrink-0 text-neutral-800">


                        <button onClick={handleMessagesClick} aria-label="Messages"
                                className="hover:cursor-pointer hover:text-neutral-950">
                            <MessageSquareText className="h-6 w-6" fill="currentColor"/>
                        </button>

                        <NotificationBell/>

                        <button onClick={() => {
                            setProfileMenu((value) => !value);
                        }} aria-label="Profile"
                                className="hover:cursor-pointer hover:text-neutral-950">
                            <UserCircle className="h-7 w-7"/>
                        </button>
                        <ProfileMenu profileMenu={profileMenu} setProfileMenu={setProfileMenu} />
                    </div>
                </div>

            </div>
        </nav>
          <SubNav/>
      </div>

  );
}
