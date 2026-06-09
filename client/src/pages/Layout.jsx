import { useState } from "react";
import { useNavigate, Outlet } from "react-router-dom"; // 👈 import Outlet
import { Menu, X } from "lucide-react";
import hawkaiLogo from "../assets/hawkai.svg";
import { useClerk, useUser, Protect } from "@clerk/clerk-react";

/* ===================== LAYOUT ===================== */

function Layout() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const { openUserProfile } = useClerk();
  const { user, isLoaded } = useUser();
  const [activeItem, setActiveItem] = useState("Dashboard");

  if (!isLoaded) return null;

  return (
    <div className="h-screen flex flex-col bg-black text-white">

      {/* TOP BAR */}
      <header className="h-16 flex items-center justify-between px-6 border-b border-indigo-400">
        <img
          src={hawkaiLogo}
          alt="HawkAI"
          className="h-10 cursor-pointer"
          onClick={() => navigate("/")}
        />

        <button className="md:hidden" onClick={() => setOpen(true)}>
          <Menu className="w-6 h-6" />
        </button>
      </header>

      <div className="flex flex-1">

        {/* DESKTOP SIDEBAR */}
        <aside className="hidden md:flex w-60 flex-col border-r border-indigo-400">
          <Sidebar 
            activeItem={activeItem}
            setActiveItem={setActiveItem}
          />

          {/* USER PROFILE */}
          <div
            onClick={openUserProfile}
            className="mt-auto p-4 flex items-center gap-3 cursor-pointer"
          >
            <img
              src={user?.imageUrl}
              alt="avatar"
              className="w-9 h-9 rounded-full"
            />
            <div>
              <p className="text-sm text-gray-300">{user?.fullName}</p>
              <Protect
                plan="premium"
                fallback={<span className="text-xs text-gray-400">Free</span>}
              >
                <span className="text-xs text-indigo-400 font-semibold">
                  Premium
                </span>
              </Protect>
            </div>
          </div>
        </aside>

        {/* MAIN CONTENT – NOW USES OUTLET */}
        <main className="flex-1 p-6 overflow-auto" style={{ overflowAnchor: 'none' }}>
          <div className="h-full rounded-lg">
            <Outlet />  {/* 👈 This renders the nested route component */}
          </div>
        </main>
      </div>

      {/* MOBILE BACKDROP */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* MOBILE SIDEBAR */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-black z-50
        transform transition-transform duration-300 md:hidden
        ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="h-16 flex items-center justify-between px-4 border-b border-indigo-400">
          <span className="font-semibold">Menu</span>
          <X className="w-6 h-6 cursor-pointer" onClick={() => setOpen(false)} />
        </div>

        <Sidebar 
          activeItem={activeItem}
          setActiveItem={setActiveItem}
          close={() => setOpen(false)}
        />
      </div>
    </div>
  );
}

export default Layout;

/* ===================== SIDEBAR ===================== */

function Sidebar({ activeItem, setActiveItem, close }) {
  const navigate = useNavigate();

  const handleClick = (item, path) => {
    setActiveItem(item);
    navigate(path);
    if (close) close();
  };

  return (
    <nav className="p-4 space-y-1">
      <SidebarItem
        label="Dashboard"
        active={activeItem === "Dashboard"}
        onClick={() => handleClick("Dashboard", "/ai")}
      />
      <SidebarItem
        label="Write Article"
        active={activeItem === "Write Article"}
        onClick={() => handleClick("Write Article", "/ai/writearticles")} // 👈 fixed path
      />
      <SidebarItem
        label="Blog Titles"
        active={activeItem === "Blog Titles"}
        onClick={() => handleClick("Blog Titles", "/ai/blog-titles")}
      />
      <SidebarItem
        label="Generate Images"
        active={activeItem === "Generate Images"}
        onClick={() => handleClick("Generate Images", "/ai/generate-images")}
      />
      <SidebarItem
        label="Remove Background"
        active={activeItem === "Remove Background"}
        onClick={() => handleClick("Remove Background", "/ai/remove-background")}
      />
      <SidebarItem
        label="Remove Object"
        active={activeItem === "Remove Object"}
        onClick={() => handleClick("Remove Object", "/ai/remove-object")}
      />
      <SidebarItem
        label="Review Resume"
        active={activeItem === "Review Resume"}
        onClick={() => handleClick("Review Resume", "/ai/review-resume")}
      />
      <SidebarItem
        label="Community"
        active={activeItem === "Community"}
        onClick={() => handleClick("Community", "/ai/community")}
      />
    </nav>
  );
}

/* ===================== SIDEBAR ITEM ===================== */

function SidebarItem({ label, active, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`cursor-pointer rounded-md px-4 py-2 transition
        ${
          active
            ? "bg-gradient-to-r from-[#3C81F6] to-[#9234EA] text-white font-semibold"
            : "text-gray-300 hover:bg-white/5"
        }`}
    >
      {label}
    </div>
  );
}