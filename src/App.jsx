import "./App.css";
import MainLayOut from "./Pages/MainLayOut/MainLayOut";
import Home from "./Pages/Home/Home";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import NotFound from "./Pages/NotFound/NotFound";
import Login from "./Pages/Login/Login";
import Signup from "./Pages/SignUp/Signup";
import About from "./Pages/About/About";
import Posts from "./Pages/posts/Posts";
import ProtectedRoutes from "./components/protectedRoutes/ProtectedRoutes";
import { AuthContextProvider } from "./context/AuthContext/AuthContext";
import Profile from "./Pages/profile/Profile";
import PostDetails from "./Pages/postDetails/PostDetails";
import { Toaster } from "react-hot-toast";
import {
  useQuery,
  useMutation,
  useQueryClient,
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'
import { div } from "framer-motion/client";
import { useState } from "react";
import UpdatePost from "./Pages/UpdatePost/UpdatePost";

function App() {

  const [isDark, setIsDark] = useState(true)


  function handleDark(){
    setIsDark(!isDark);
  }



  const routes = createBrowserRouter([
    {
      path: "/",
      element: <MainLayOut handleDark = {handleDark}  />,

      children: [
        { index: true, element: <Home /> },
        {
          path: "/about",
          element: (
            <ProtectedRoutes>
              <About />
            </ProtectedRoutes>
          ),
        },
        { path: "/login", element: <Login /> },
        { path: "/signup", element: <Signup /> },
        {
          path: "/posts",
          element: (
            <ProtectedRoutes>
              <Posts />
            </ProtectedRoutes>
          ),
        },
        {
          path: "/profile",
          element: (
            <ProtectedRoutes>
              <Profile />
            </ProtectedRoutes>
          ),
        },
        {
          path: "/details/:id",
          element: (
            <ProtectedRoutes>
              <PostDetails />
            </ProtectedRoutes>
          ),
        },
         {
          path: "/updatePost/:id",
          element: (
            <ProtectedRoutes>
              <UpdatePost />
            </ProtectedRoutes>
          ),
        },
        { path: "*", element: <NotFound /> },
      ],
    },
  ]);

  const client = new QueryClient()

  return (
    <div className={isDark ? "dark" : ""}>
      <AuthContextProvider>
      <QueryClientProvider client={client}>
        <Toaster />

        <RouterProvider router={routes}></RouterProvider>
      </QueryClientProvider>
    </AuthContextProvider>
    </div>
    
  );
}

export default App;
