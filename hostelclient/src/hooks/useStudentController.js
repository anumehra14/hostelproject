// src/hooks/useStudentController.js

import { useState } from "react";
import { initialStudentData } from "../models/studentModel";
import { saveStudent } from "../services/studentService";

const useStudentController = () => {
  const [formData, setFormData] =
    useState(initialStudentData);

  const [loading, setLoading] = useState(false);

  const courses = [
    "PGCP AC",
    "PGCPAI",
    "PGCP BDA",
    "PGCPVLSI",
    "PGCPITSS",
  ];

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const response = await saveStudent(formData);

      alert(response.message);

      setFormData(initialStudentData);
    } catch (error) {
      alert("Registration Failed");
    } finally {
      setLoading(false);
    }
  };

  return {
    formData,
    courses,
    loading,
    handleChange,
    handleSubmit,
  };
};

export default useStudentController;