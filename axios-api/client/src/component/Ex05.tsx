import React, { useEffect } from "react";
import axios from "axios";

export async function getStudentById(id: number) {
  try {
    const response = await axios.get(`http://localhost:9000/student/${id}`);
    if (response.data && Object.keys(response.data).length > 0) {
      console.log("Thông tin sinh viên:", response.data);
    } else {
      console.log("Không tìm thấy bản ghi");
    }
  } catch (error: any) {
    if (error.response && error.response.status === 404) {
      console.log("Không tìm thấy bản ghi");
    } else {
      console.error("Axios fetch error:", error);
    }
  }
}

const Ex05: React.FC = () => {
  useEffect(() => {
    getStudentById(1);
  }, []);

  return (
    <div>
      <h2>Ex05</h2>
      <p></p>
    </div>
  );
};

export default Ex05;
