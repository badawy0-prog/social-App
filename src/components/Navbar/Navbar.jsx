import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenuToggle,
  NavbarMenu,
  NavbarMenuItem,
} from "@heroui/navbar";
import { AiOutlineGlobal } from "react-icons/ai";
import { button, Button } from "@heroui/react";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext/AuthContext";
import DarkMode from "../DarkMode/DarkMode";

export default function NavbarComp({ handleDark }) {
  const { userToken, setUserToken } = useContext(AuthContext);
  const navigate = useNavigate();

  function handleLogout() {
    setUserToken("");
    localStorage.removeItem("token");
    navigate("/login");
  }

  return (
    <Navbar className="bg-gradient-to-r from-blue-700 via-blue-600 to-blue-500 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 shadow-lg transition-colors duration-300 border-b border-gray-200 dark:border-gray-700">
      <NavbarBrand>
        <p className="font-bold text-inherit dark:text-gray-100 text-2xl tracking-wide">
          <AiOutlineGlobal className="inline text-3xl mx-2 align-middle animate-spin" />
          <span className="align-middle bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-blue-600 to-blue-700">
            social
          </span>
        </p>
      </NavbarBrand>
      <NavbarContent className="hidden sm:flex gap-6" justify="center">
        <NavbarItem>
          <NavLink
            color="foreground"
            to="/"
            className="dark:text-gray-100 font-semibold hover:text-blue-600 transition-colors"
          >
            home
          </NavLink>
        </NavbarItem>

        {userToken && (
          <>
            <NavbarItem>
              <NavLink
                aria-current="page"
                to="/about"
                className="dark:text-gray-100 font-semibold hover:text-blue-600 transition-colors"
              >
                about
              </NavLink>
            </NavbarItem>
            <NavbarItem>
              <NavLink
                aria-current="page"
                to="/profile"
                className="dark:text-gray-100 font-semibold hover:text-blue-600 transition-colors"
              >
                profile
              </NavLink>
            </NavbarItem>
            <NavbarItem>
              <NavLink
                aria-current="page"
                to="/posts"
                className="dark:text-gray-100 font-semibold hover:text-blue-600 transition-colors"
              >
                posts
              </NavLink>
            </NavbarItem>
          </>
        )}
      </NavbarContent>
      <NavbarContent justify="end">
        {!userToken ? (
          <>
            <NavbarItem className="hidden lg:flex">
              <NavLink
                to="/login"
                className="dark:text-gray-100 font-semibold hover:text-blue-600 transition-colors"
              >
                Login
              </NavLink>
            </NavbarItem>
            <NavbarItem>
              <Button
                as={NavLink}
                color="primary"
                to="/signup"
                variant="flat"
                className="bg-gradient-to-r from-blue-700 to-blue-500 text-white font-bold shadow-lg hover:scale-105 transition-transform"
              >
                Sign Up
              </Button>
            </NavbarItem>
          </>
        ) : (
          <Button
            as={Button}
            color="primary"
            variant="flat"
            onClick={handleLogout}
            className="bg-gradient-to-r from-blue-700 to-blue-500 text-white font-bold shadow-lg hover:scale-105 transition-transform"
          >
            log out
          </Button>
        )}
        <DarkMode handleDark={handleDark} />
      </NavbarContent>
    </Navbar>
  );
}
