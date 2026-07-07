import { useState } from "react";
import { Search, MessageSquareText, Bell, UserCircle } from "lucide-react";
import SubNav from "./SubNav.tsx";

export default function Navbar() {
  const [query, setQuery] = useState("");
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: wire up search logic
    console.log("searching for:", query);

  };

  return (
      <div className={"flex-row gap-2"}>
        <nav className="w-full bg-green-100/80 px-6 sm:px-10 py-4">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-6">
            {/* Logo */}
            <span className="font-serif text-2xl sm:text-3xl text-neutral-800 shrink-0">
          MadibazWild
        </span>

            {/* Search */}
            <form
                onSubmit={handleSearch}
                className="flex-1 max-w-md hidden sm:block"
            >
              <div className="flex items-center gap-3 rounded-full bg-white px-5 py-2.5 shadow-sm">
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search for animal..."
                    className="w-full bg-transparent text-neutral-700 placeholder:text-neutral-400 outline-none text-sm"
                />
                <button
                    type="submit"
                    aria-label="Search"
                    className="shrink-0 text-neutral-700 hover:text-neutral-900"
                >
                  <Search className="h-5 w-5" />
                </button>
              </div>
            </form>

            {/* Icons */}
            <div className="flex items-center gap-5 shrink-0 text-neutral-800">

              {/*
          TODO: Add the view message page logic
          */}
              <button aria-label="Messages" className="hover:text-neutral-950">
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
              <button aria-label="Profile" className="hover:text-neutral-950">
                <UserCircle className="h-7 w-7" />
              </button>
            </div>
          </div>
        </nav>
        <SubNav/>
      </div>

  );
}
