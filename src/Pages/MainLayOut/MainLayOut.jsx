import React from "react";


import { Outlet } from "react-router-dom";
import NavbarComp from "../../components/Navbar/Navbar";



export default function MainLayOut({handleDark}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-blue-700 to-blue-900 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 transition-colors duration-300">
      <NavbarComp handleDark =  {handleDark} />
      <Outlet />
    </div>
  );
}
