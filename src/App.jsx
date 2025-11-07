import React, { useState } from "react";
import FillUserData from "./pages/FillUserData";
import User from "./pages/User";
import { UserContext } from "./context/UserContext";
import Nav from "./component/Nav";
import { ThemeContext } from "./context/ThemeContext";
import Signup from "./component/Signup";
import ProtectedRoute from "./routes/ProtectedRoute";
import Dashboard from "./component/Dashboard";

export default function App() {
  const [user, setuser] = useState({
    name: "",
    email: "",
    salary: undefined,
    role: "",
    img: "",
  });
  // const auth = JSON.parse(localStorage.getItem("user"));
  // console.log(auth);
  const [isDark, setIsDark] = useState(false);
  return (
    <div
      className="h-screen"
      style={{
        background: isDark ? "black" : "white",
        color: isDark ? "white" : "black",
      }}
    >
      <ThemeContext.Provider
        value={{
          setIsDark,
          isDark,
        }}
      >
        <UserContext.Provider
          value={{
            user,
            setuser,
          }}
        >
          <Nav />
          {/* <FillUserData setuser={setuser} /> */}
          <FillUserData />
          <ProtectedRoute>
          <User />
            <Dashboard />
          </ProtectedRoute>
          {/* <User user={user}/> */}
        </UserContext.Provider>
      </ThemeContext.Provider>
    </div>
  );
}
