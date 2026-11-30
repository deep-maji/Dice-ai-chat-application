import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import PageNotFound from './components/PageNotFound/PageNotFound'
// import Auth from './pages/Auth'
import Login from './components/Login-SignUp/Login'
import SignUp from "./components/Login-SignUp/SignUp"
import ChatDashBoard from './components/ChatDashboard/ChatDashBoard'
import './App.css'
import Layout from "./Layout"
import ProtectedRoute from './utils/ProtectedRoute'
import IsVerify from './utils/IsVerify'
import Verify from "./components/VerifyPage/Verify"
import PersistentLogin from './utils/PersistentLogin'
import IsAuthRequired from './utils/IsAuthRequired'
import Home from '@/components/Home/Home'
import { ThemeProvider } from '@/contexts/theme'
import { useEffect, useState } from 'react'

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        element: <PersistentLogin />,
        children: [
          {
            path: "", element: <Home />,
          },
        ]
      },

      // Protected routes group
      {
        element: <PersistentLogin />,
        children: [
          {
            element: <IsAuthRequired />,
            children: [
              { path: "login", element: <Login /> },
              { path: "signup", element: <SignUp /> }
            ]
          },
        ]
      },
      {
        element: <IsVerify />,
        children: [
          { path: "verify", element: <Verify /> }
        ]
      },
      { path: "*", element: <PageNotFound /> }
    ]
  },

  // Chat Route outside of Main Outlet
  {
    element: <PersistentLogin />,
    children: [
      {
        element: <ProtectedRoute />,
        children: [
          { path: "c/", element: <ChatDashBoard /> },
          { path: "c/:id", element: <ChatDashBoard /> },
        ]
      },
    ]
  },
]);

function App() {

  const [themeMode, setThemeMode] = useState(localStorage.getItem("themeMode") || "Light");

  const darkTheme = () => {
    setThemeMode("Dark");
  }

  const lightTheme = () => {
    setThemeMode("Light");
  }

  useEffect(() => {
    const theme = localStorage.getItem("themeMode")

    if (theme) {
      setThemeMode(theme);
    }
  }, [])

  useEffect(() => {
    window.document.querySelector("html")?.classList.remove("dark", "light");
    window.document.querySelector("html")?.classList.add(themeMode.toLowerCase());
    localStorage.setItem("themeMode", themeMode);
  }, [themeMode])


  return (
    <>
      <ThemeProvider value={{ themeMode, darkTheme, lightTheme }}>
        <RouterProvider router={router} />
      </ThemeProvider>
    </>
  )
}

export default App
