
import CreateNote from "./pages/CreateNote"
import Home from "./pages/Home"
import Login from "./pages/Login"
import Signup from "./pages/Signup"
import Navbar from "./components/Navbar"
import { createBrowserRouter, Outlet, RouterProvider } from "react-router"
import Footer from "./components/Footer"
import AccountSetting from "./pages/AccountSetting"


const router = createBrowserRouter([
  { 
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "signup", element: <Signup /> },
      { path: "login", element: <Login /> },
      { path: "create", element: <CreateNote /> },
      { path: "accountsetting", element: <AccountSetting />}
    ],
  }
])

function Layout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  )
}


const App = () => {
  return ( <RouterProvider router={router} />


  )
}

export default App
