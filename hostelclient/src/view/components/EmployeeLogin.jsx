import React, { useState } from "react";

export default function EmployeeLogin() {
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
    alert("Employee Login");
  };

  return (
    <div className="container py-5">
      <div className="col-md-5 mx-auto card p-4 shadow">
        <h3 className="mb-4">Employee Login</h3>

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

          <button className="btn btn-warning w-100">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}