import { MessageSquareText, Bell, UserCircle } from "lucide-react";
import SubNav from "./SubNav.tsx";
import SearchBar from "../search-bar/SearchBar.tsx";
import { useNavigate } from "react-router-dom";


const tempList = [
    { name: "Cape Weaver",scientificName:  "Ploceus capensis"},
    {name: "Southern Masked Weaver", scientificName: "Ploceus velatus"},
    {name: "Spectacled Weaver", scientificName: "Ploceus ocularis"},
    {name: "test", scientificName: "test"}]

export default function Navbar() {
  const navigate = useNavigate();

  const handleMessagesClick = () => {
      navigate("/chats");
  }

  return (
      <div className={"flex-row gap-2"}>
        <nav className="w-full bg-green-100/80 px-6 sm:px-10 py-4">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-6">
            {/* Logo */}
            <button onClick={() => navigate("/home")} className="hover:cursor-pointer font-serif text-2xl sm:text-3xl text-neutral-800 shrink-0">
              MadibazWild
            </button>

            {/* Search */}
              <SearchBar suggestions={tempList} />

            {/* Icons */}
            <div className="flex items-center gap-5 shrink-0 text-neutral-800">

              {/*
          TODO: Add the view message page logic
          */}
              <button onClick={handleMessagesClick} aria-label="Messages" className="hover:cursor-pointer hover:text-neutral-950">
                <MessageSquareText className="h-6 w-6" fill="currentColor" />
              </button>
              {/*
          TODO: Add the view the notification logic
          */}
              <button aria-label="Notifications" className="hover:text-neutral-950">
                <Bell className="h-6 w-6" fill="currentColor" />
              </button>
              {/*
          TODO: Add the view profile logic
          */}
              <button onClick={() => navigate("/profile")} aria-label="Profile" className="hover:cursor-pointer hover:text-neutral-950">
                <UserCircle className="h-7 w-7" />
              </button>
            </div>
          </div>
        </nav>
        <SubNav/>
      </div>

  );
}
