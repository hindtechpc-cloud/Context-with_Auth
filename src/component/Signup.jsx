import React, { useState } from "react";

export default function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(() => {
      return { ...formData, [name]: value };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("user", JSON.stringify(formData));
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="name..."
          className="p-2 border rounded "
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="email..."
          className="p-2 border rounded "
          onChange={handleChange}
        />
        <input
          type="password"
          placeholder="password ..."
          name="password"
          className="p-2 border rounded "
          onChange={handleChange}
        />
        <button type="submit" className="p-2 border rounded ">
          Sign Up
        </button>
      </form>
    </div>
  );
}
