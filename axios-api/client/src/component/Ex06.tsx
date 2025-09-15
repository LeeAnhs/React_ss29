import React, { useEffect } from "react";
import axios from "axios";

export async function createStudent(student: any) {
  try {
    const response = await axios.post("http://localhost:9000/student", student);
    console.log("Kết quả trả về từ server:", response.data);
  } catch (error) {
    console.error("Axios post error:", error);
  }
}

const Ex06: React.FC = () => {
  useEffect(() => {
    const newStudent = {
      student_name: "Nguyen Van F",
      email: "f.nguyen@example.com",
      address: "Quang Ninh",
      phone: "0967890123",
      status: true,
      created_at: new Date().toISOString()
    };
    createStudent(newStudent);
  }, []);

  return (
    <div>
      <h2>Ex06</h2>
    </div>
  );
};

export default Ex06;
