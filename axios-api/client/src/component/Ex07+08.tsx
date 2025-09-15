import React, { useEffect, useState } from "react";
import axios from "axios";

interface Student {
  id: number;
  student_name: string;
  email: string;
  address: string;
  phone: string;
  status: boolean;
  created_at: string;
}

const StudentTable: React.FC<{
  students: Student[];
  onDelete: (student: Student) => void;
}> = ({ students, onDelete }) => (
  <table style={{ width: "100%", borderCollapse: "collapse" }}>
    <thead style={{ background: "#3b4a5a", color: "#fff" }}>
      <tr>
        <th><input type="checkbox" /></th>
        <th>Tên sinh viên</th>
        <th>Email</th>
        <th>Địa chỉ</th>
        <th>Số điện thoại</th>
        <th>Lựa chọn</th>
      </tr>
    </thead>
    <tbody>
      {students.map((student) => (
        <tr key={student.id} style={{ background: "#fff" }}>
          <td><input type="checkbox" /></td>
          <td>{student.student_name}</td>
          <td>{student.email}</td>
          <td>{student.address}</td>
          <td>{student.phone}</td>
          <td>
            <span style={{ color: "#ffc107", cursor: "pointer", marginRight: 8 }}>✏️</span>
            <span style={{ color: "#dc3545", cursor: "pointer" }} onClick={() => onDelete(student)}>🗑️</span>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);

const Ex07: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [studentToDelete, setStudentToDelete] = useState<Student | null>(null);

  const fetchStudents = () => {
    axios.get("http://localhost:9000/student").then((res) => {
      setStudents(res.data);
    });
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleDeleteClick = (student: Student) => {
    setStudentToDelete(student);
    setShowModal(true);
  };

  const handleCancelDelete = () => {
    setShowModal(false);
    setStudentToDelete(null);
  };

  const handleConfirmDelete = async () => {
    if (studentToDelete) {
      await axios.delete(`http://localhost:9000/student/${studentToDelete.id}`);
      setShowModal(false);
      setStudentToDelete(null);
      fetchStudents();
    }
  };

  return (
    <div style={{ maxWidth: 900, margin: "40px auto", background: "#f8f9fa", borderRadius: 8, boxShadow: "0 2px 8px #ccc", padding: 24 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#3b4a5a", color: "#fff", padding: "16px 24px", borderTopLeftRadius: 8, borderTopRightRadius: 8 }}>
        <span style={{ fontWeight: 700, fontSize: 20 }}>
          Quản lý <span style={{ color: "#4fc3f7" }}>sinh viên</span>
        </span>
        <button style={{ background: "#4fcf50", color: "#fff", border: "none", borderRadius: 4, padding: "8px 16px", fontWeight: 600, cursor: "pointer" }}>
          + Thêm mới sinh viên
        </button>
      </div>
      <div style={{ padding: 24 }}>
        <StudentTable students={students} onDelete={handleDeleteClick} />
        <div style={{ marginTop: 16, color: "#555" }}>
          Hiển thị {students.length}/10 bản ghi
        </div>
        <div style={{ marginTop: 16, textAlign: "center" }}>
          <button style={{ margin: "0 4px" }}>Trước</button>
          {[1,2,3,4,5].map((p) => (
            <button key={p} style={{ margin: "0 4px", background: p===3?"#4fc3f7":"#fff", color: p===3?"#fff":"#333", border: "1px solid #ccc", borderRadius: 4 }}>{p}</button>
          ))}
          <button style={{ margin: "0 4px" }}>Sau</button>
        </div>
      </div>

      {showModal && studentToDelete && (
        <div style={{ position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh", background: "rgba(0,0,0,0.2)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 999 }}>
          <div style={{ background: "#fff", borderRadius: 8, minWidth: 350, boxShadow: "0 2px 8px #333", padding: 24, position: "relative" }}>
            <div style={{ background: "#3b4a5a", color: "#fff", padding: "12px 16px", borderTopLeftRadius: 8, borderTopRightRadius: 8, fontWeight: 600, fontSize: 18 }}>
              Xóa nhân viên
              <span style={{ position: "absolute", right: 16, top: 12, cursor: "pointer", fontWeight: 700 }} onClick={handleCancelDelete}>×</span>
            </div>
            <div style={{ padding: "24px 16px", fontSize: 16 }}>
              Bạn chắc chắn muốn xóa sinh viên <b>{studentToDelete.student_name}</b>?
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, padding: "0 16px 16px" }}>
              <button onClick={handleCancelDelete} style={{ background: "#eee", color: "#333", border: "none", borderRadius: 4, padding: "8px 16px", fontWeight: 600, cursor: "pointer" }}>Hủy</button>
              <button onClick={handleConfirmDelete} style={{ background: "#dc3545", color: "#fff", border: "none", borderRadius: 4, padding: "8px 16px", fontWeight: 600, cursor: "pointer" }}>Xóa</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Ex07;
