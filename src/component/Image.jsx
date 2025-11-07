import React, { useContext } from "react";
import { UserContext } from "../context/UserContext";

export default function Image() {
// export default function Image({user}) {
    const {user}=useContext(UserContext);
  return (
    <div>
      <img src={user.img} alt={user.name} />
    </div>
  );
}
