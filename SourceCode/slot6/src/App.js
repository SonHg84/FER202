import { useEffect, useState } from "react";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import Header from "./components/Header";
import StudentList from "./components/StudentList";
import axios from "axios";

function App() {
  const API = "http://localhost:9999/students";

  // Lay du lieu tu api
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

  const deleteStudent = async (id) => {
    const student = students.find((s) => s.id === id);
    if (student) {
      try {
        const res = await axios.delete(`${API}/${id}`);
        setStudents((prev) => prev.filter((s) => s.id !== id));
      } catch (e) {
        console.log("Xoa that bai: ", e);
      }
    }
  };

  return (
    <div className="App">
      <Header />
      <StudentList students={students} onDel={deleteStudent}/>
    </div>
  );
}

export default App;
