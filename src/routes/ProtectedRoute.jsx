import React from "react";
import Signup from "../component/Signup";

export default function ProtectedRoute({ children }) {
  const auth = JSON.parse(localStorage.getItem("user"));
  return <div>{auth ? children : <Signup />}</div>;
}
