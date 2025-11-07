import React, { useContext } from "react";
import Image from "../component/Image";
import { UserContext } from "../context/UserContext";

export default function User() {
  // export default function User({user}) {
  const { user } = useContext(UserContext);

  return (
    <div>
      <Image />
      {/* <Image user={user} /> */}
      <h1>User name : {user.name}</h1>
      <p>email :{user.email} </p>
      <p>role : {user.role}</p>
      <p>salary : {user.salary}</p>
    </div>
  );
}
