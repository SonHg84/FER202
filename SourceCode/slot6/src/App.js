import { useEffect, useState } from "react";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import Header from "./components/Header";
import StudentList from "./components/StudentList";
import axios from "axios";
import StudentFilter from "./components/StudentFilter";
import StudentForm from "./components/StudentForm";
import { Row, Col } from "react-bootstrap";

function App() {
  const API = "http://localhost:9999/students";

  // Lấy dữ liệu về.
  const [students, setStudents] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const getData = async () => {
      try {
        const [studentsRes] = await Promise.all([axios.get(API)]);
        setStudents(studentsRes.data);
      } catch (e) {
        console.log("Khong tai duoc du lieu: ", e);
        setError(e.message || "Loi khong tai duoc du lieu");
      }
    };
    getData();
  }, []);

  // Xóa dữ liệu.
  const deleteStudent = async (id) => {
    if (window.confirm("Bạn có chắc muốn xóa?")) {
      // Chỉ thực hiện xóa khi người dùng nhấn OK
      const student = students.find((s) => s.id === id);
      if (student) {
        try {
          const res = await axios.delete(`${API}/${id}`);
          setStudents((prev) => prev.filter((s) => s.id !== id));
        } catch (e) {
          console.log("Xoa that bai: ", e);
        }
      }
    }
  };

  // Thêm dữ liệu
  const [editingStudent, setEditingStudent] = useState(null);
  const handleSaveStudent = async (studentData) => {
    try {
      if (editingStudent) {
        const res = await axios.put(`${API}/${editingStudent.id}`, studentData);
        setStudents((prev) =>
          prev.map((s) => (s.id === editingStudent.id ? res.data : s)),
        );
        setEditingStudent(null);
      } else {
        const res = await axios.post(`${API}`, studentData);
        setStudents((prev) => [...prev, res.data]);
      }
    } catch (err) {
      console.log("Loi khi luu sinh vien: ", err);
    }
  };

  // Làm về tính năng search
  const [keyword, setKeyword] = useState("");
  const [major, setMajor] = useState("");

  // Logic filter
  const filteredStudents = students.filter((s) => {
    const matchKeyword = s.name.toLowerCase().includes(keyword.toLowerCase());

    const matchMajor = major === "" || s.major === major;

    return matchKeyword && matchMajor;
  });

  return (
    <div className="App">
      <Header />

      <Row>
        <Col md={9}>
          <StudentFilter
            students={filteredStudents}
            keyword={keyword}
            setKeyword={setKeyword}
            major={major}
            setMajor={setMajor}
          />
          <StudentList
            students={filteredStudents}
            onDel={deleteStudent}
            onEdit={(student) => setEditingStudent({ ...student })}
          />
        </Col>
        <Col md={3}>
          <StudentForm
            editingStudent={editingStudent}
            onSave={handleSaveStudent}
            onCancelEdit={() => setEditingStudent(null)}
          />
        </Col>
      </Row>
    </div>
  );
}

export default App;
