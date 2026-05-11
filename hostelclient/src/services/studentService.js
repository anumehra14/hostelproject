// src/services/studentService.js

export const saveStudent = async (studentData) => {
  console.log("Saving Student:", studentData);

  // Example API Call
  /*
  const response = await fetch("http://localhost:5000/api/students", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(studentData),
  });

  return response.json();
  */

  return {
    success: true,
    message: "Student Registered Successfully",
  };
};