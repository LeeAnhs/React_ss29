import React, { useEffect } from "react";
import axios from "axios";

export async function getAllStudent() {
  try {
    const response = await axios.get("http://localhost:9000/student");
    return response.data;
  } catch (error) {
    console.error("Axios fetch error:", error);
    return [];
  }
}

const Ex04: React.FC = () => {
  useEffect(() => {
    getAllStudent().then((students) => {
      console.log("Danh sách sinh viên:", students);
    });
  }, []);

  return (
    <div>
      <h2>Ex04</h2>
      <p></p>
    </div>
  );
};

export default Ex04;
