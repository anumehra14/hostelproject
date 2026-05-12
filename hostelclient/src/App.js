import React from "react";
import { BrowserRouter, Routes, Route,Link } from "react-router-dom";

 
import StudentRegistration from './view/components/StudentRegistration'
import StudentLogin from "./view/components/StudentLogin";
import EmployeeLogin from "./view/components/EmployeeLogin";
import WardenLogin from "./view/components/WardenLogin";

export default function App() {
  return (



    <BrowserRouter>

      {/* Navigation Links */}
      <nav>
        <ul>
          <li>
            <Link to="/student-registration">
              Student Registration
            </Link>
          </li>

          <li>
            <Link to="/student-login">
              Student Login
            </Link>
          </li>

          <li>
            <Link to="/employee-login">
              Employee Login
            </Link>
          </li>

          <li>
            <Link to="/warden-login">
              Warden Login
            </Link>
          </li>
        </ul>
      </nav>
      <Routes>
        
        <Route    path="/student-registration"    element={<StudentRegistration />}        />

        <Route   path="/student-login"        element={<StudentLogin />}        />

        <Route    path="/employee-login"    element={<EmployeeLogin />}       />

        <Route     path="/warden-login"     element={<WardenLogin />}        />
      </Routes>
    </BrowserRouter>
  );
}