import React, { useEffect } from "react";

export async function getAllProduct() {
  try {
    const response = await fetch("http://localhost:8000/product");
    if (!response.ok) throw new Error("Network response was not ok");
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Fetch error:", error);
    return [];
  }
}

const Ex02: React.FC = () => {
  useEffect(() => {
    getAllProduct().then((products) => {
      console.log("Danh sách sản phẩm:", products);
    });
  }, []);

  return (
    <div>
      <h2>Ex02</h2>
    </div>
  );
};

export default Ex02;
