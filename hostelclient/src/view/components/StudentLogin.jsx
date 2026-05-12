import React, { useState } from "react";

export default function StudentLogin() {
  const [data, setData] = useState({
    email: "",
    password: "",
  });

  const change = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const login = (e) => {
    e.preventDefault();
    console.log(data);
    alert("Student Login");
  };

  return (
    <div className="container py-5">
      <div className="col-md-5 mx-auto card p-4 shadow">
        <h3 className="mb-4">Student Login</h3>

        <form onSubmit={login}>
          <input
            className="form-control mb-3"
            placeholder="Email"
            name="email"
            onChange={change}
          />

          <input
            type="password"
            className="form-control mb-3"
            placeholder="Password"
            name="password"
            onChange={change}
          />

          <button className="btn btn-success w-100">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}