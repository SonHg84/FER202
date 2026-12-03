import { useEffect, useState } from "react";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import Header from "./components/Header";
import StudentList from "./components/StudentList";
import axios from "axios";
import StudentFilter from "./components/StudentFilter";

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
      <StudentFilter
        students={filteredStudents}
        keyword={keyword}
        setKeyword={setKeyword}
        major={major}
        setMajor={setMajor}
      />
      <StudentList students={filteredStudents} onDel={deleteStudent} />
    </div>
  );
}

export default App;
