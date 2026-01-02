import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import { AuthModal } from "./AuthModal";

const Navbar = () => {
  return (
    <header className="border-b border-white/10 wrapper">
      <div className="container mx-auto flex h-14 items-center justify-between">
        <span className="font-semibold tracking-tight">Prospecta AI</span>
        <div className="flex justify-center items-center md:gap-4">
          <AuthModal modalName="Login" />
          <AuthModal modalName="Signup" />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
