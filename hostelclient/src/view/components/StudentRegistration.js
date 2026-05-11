import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function StudentRegistration() {
  const [tab, setTab] = useState("personal");

  const courses = [
    "PGCP AC",
    "PGCPAI",
    "PGCP BDA",
    "PGCPVLSI",
    "PGCPITSS",
  ];

  const [formData, setFormData] = useState({
    name: "",
    gender: "",
    phone: "",
    email: "",
    password: "",
    address: "",
    course: "",
    rfid: "",
    photo: null,
    fatherPhone: "",
    motherPhone: "",
    guardianName: "",
    guardianPhone: "",
    correspondenceAddress: "",
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  const Input = ({
    label,
    name,
    type = "text",
    options,
  }) => (
    <div className="mb-3 text-start">
      <label className="form-label fw-semibold">{label}</label>

      {options ? (
        <select
          name={name}
          value={formData[name]}
          onChange={handleChange}
          className="form-select"
        >
          <option value="">Select {label}</option>

          {options.map((item, i) => (
            <option key={i}>{item}</option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          name={name}
          value={type === "file" ? undefined : formData[name]}
          onChange={handleChange}
          className="form-control"
        />
      )}
    </div>
  );

  const TabBtn = ({ id, label }) => (
    <button
      type="button"
      onClick={() => setTab(id)}
      className={`btn me-2 ${
        tab === id ? "btn-primary" : "btn-light"
      }`}
    >
      {label}
    </button>
  );

  const submit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("Student Registered Successfully!");
  };

  return (
    <div className="container py-5">
      <div className="col-lg-8 mx-auto">

        {/* HEADER */}
        <div className="bg-primary text-white p-3 rounded mb-4 text-center">
          <h4 className="m-0">Student Registration</h4>
        </div>

        <div className="card shadow border-0">
          <div className="card-body p-4">


            <form onSubmit={submit}>

              {/* PERSONAL */}
              {tab === "personal" && (
                <>
                  <h5 className="text-start mb-4">
                    Personal Information
                  </h5>

                  <Input label="Full Name" name="name" />

                  <Input
                    label="Gender"
                    name="gender"
                    options={["Male", "Female", "Other"]}
                  />

                  <Input label="Phone" name="phone" />

                  <Input label="Email" name="email" />

                  <Input
                    label="Password"
                    name="password"
                    type="password"
                  />

                  <Input label="Address" name="address" />

                  <div className="text-end">
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => setTab("education")}
                    >
                      Next →
                    </button>
                  </div>
                </>
              )}

              {/* EDUCATION */}
              {tab === "education" && (
                <>
                  <h5 className="text-start mb-4">
                    Education Information
                  </h5>

                  <Input
                    label="Course"
                    name="course"
                    options={courses}
                  />

                  <Input label="RFID Number" name="rfid" />

                  <Input
                    label="Photo Upload"
                    name="photo"
                    type="file"
                  />

                  <div className="d-flex justify-content-between">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setTab("personal")}
                    >
                      ← Back
                    </button>

                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => setTab("contact")}
                    >
                      Next →
                    </button>
                  </div>
                </>
              )}

              {/* CONTACT */}
              {tab === "contact" && (
                <>
                  <h5 className="text-start mb-4">
                    Contact Information
                  </h5>

                  <Input
                    label="Father Phone"
                    name="fatherPhone"
                  />

                  <Input
                    label="Mother Phone"
                    name="motherPhone"
                  />

                  <Input
                    label="Guardian Name"
                    name="guardianName"
                  />

                  <Input
                    label="Guardian Phone"
                    name="guardianPhone"
                  />

                  <Input
                    label="Correspondence Address"
                    name="correspondenceAddress"
                  />

                  <div className="d-flex justify-content-between">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setTab("education")}
                    >
                      ← Back
                    </button>

                    <button
                      type="submit"
                      className="btn btn-success"
                    >
                      Submit  
                    </button>
                  </div>
                </>
              )}

            </form>
          </div>
        </div>
      </div>
    </div>
  );
}