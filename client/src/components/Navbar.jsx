import React from "react";
import hawkaiLogo from "../assets/hawkai.svg";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useClerk, UserButton, useUser } from "@clerk/clerk-react";

function Navbar() {
  const navigate = useNavigate();
  const { user, isLoaded } = useUser();
  const { openSignIn } = useClerk();

  return (
    <div className="fixed top-0 z-50 w-full flex justify-between items-center px-6 py-5 backdrop-blur-none ">
      <img
        src={hawkaiLogo}
  alt="HawkAI logo"
  className="h-12 drop-shadow-[0_0_12px_rgba(74,136,145,0.8)] w-30 sm:w-37 cursor-pointer"
        onClick={() => navigate("/")}
      />

      {isLoaded &&
        (user ? (
          <UserButton />
        ) : (
          <button
            onClick={openSignIn}
            className="flex items-center gap-2 rounded-full bg-indigo-600 hover:bg-indigo-500 cursor-pointer text-white px-8 py-2"
          >
            Get started <ArrowRight className="w-4 h-4" />
          </button>
        ))}
    </div>
  );
}

export default Navbar;
