import React, { useContext } from "react";
import { UserContext } from "../context/UserContext";
import { ThemeContext } from "../context/ThemeContext";

export default function FillUserData() {
  const { setuser } = useContext(UserContext);
  const { isDark } = useContext(ThemeContext);
  
  const styles = {
    background: isDark ? "white" : "black",
    color: isDark ? "black" : "white",
  };
  return (
    <div style={styles}>
      <form action="">
        <input
          type="text"
          placeholder="name"
          onChange={(e) =>
            setuser((user) => {
              return { ...user, name: e.target.value };
            })
          }
          style={styles}
        />
        <input
          type="text"
          placeholder="email"
          onChange={(e) =>
            setuser((user) => {
              return { ...user, email: e.target.value };
            })
          }
          style={styles}
        />
        <input
          type="text"
          placeholder="role"
          onChange={(e) =>
            setuser((user) => {
              return { ...user, role: e.target.value };
            })
          }
        />
        <input
          type="text"
          placeholder="salary"
          onChange={(e) =>
            setuser((user) => {
              return { ...user, salary: e.target.value };
            })
          }
          style={styles}
        />
        <input
          type="text"
          placeholder="image"
          onChange={(e) =>
            setuser((user) => {
              return { ...user, img: e.target.value };
            })
          }
          style={styles}
        />
      </form>
    </div>
  );
}
