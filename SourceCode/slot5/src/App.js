import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";

function App() {
  const API = "http://localhost:9999/students";
  
  // Lay du lieu tu api
  console.log(">>> Day la hanh dong lay du lieu tu API");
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

  if (!error) {
    console.log(students);
  }

  // Them du lieu moi
  console.log(">>> Đây là hành động thêm dữ liệu.");
  const newStudent = {
    studentCode: "HE180010",
    name: "Nguyen Thi Thao",
    age: 21,
    gender: "Female",
    email: "thao@example.com",
    major: "Artificial Intelligence",
    gpa: 9.0,
    status: true,
  };

  const addData = async () => {
    try {
      const res = await axios.post(API, newStudent);
      console.log(res.data);
    } catch (e) {
      console.log("Them that bai: ", e);
    }
  };

  // Cap nhap tuoi cua nguoi co thanh 50 cua thao@example.com
  const updateStudentByAge = async () => {
    const changeAge = students.find((s) => s.email === "thao@example.com");
    if (changeAge) {
      const idAge = changeAge.id;
      try {
        const res = await axios.patch(`${API}/${idAge}`, { age: 50 });
        console.log(res.status);
      } catch (e) {
        console.log("Cap nhap that bai: ", e);
      }
    }
  };

  // Cap nhap toan bo du lieu
  const updateStudent = async () => {
    const changeAge = students.find((s) => s.email === "thao@example.com");
    if (changeAge) {
      const idAge = changeAge.id;
      const updateS = {
        id: "10",
        studentCode: "HE191304",
        name: "Hoang Van Son",
        age: 50,
        gender: "Female",
        email: "sonhg84@example.com",
        major: "Artificial Intelligence",
        gpa: 10,
        status: true,
      };
      try {
        const res = await axios.put(`${API}/${idAge}`, updateS);
        console.log(res.status);
      } catch (e) {
        console.log("Cap nhap that bai: ", e);
      }
    }
  };

  // Xoa du lieu cua student co email la an@example.com
  const deleteStudent = async () => {
    const student = students.find((s) => s.email === "an@example.com");
    if (student) {
      const id = student.id;
      try {
        const res = await axios.delete(`${API}/${id}`);
        console.log(res.status);
        setStudents((prev) => prev.filter((s) => s.id !== id));

      } catch (e) {
        console.log("Xoa that bai: ", e);
      }
    }
  };
  return (
    <div className="App">
      <button onClick={addData}>Them student</button>
      <button onClick={updateStudentByAge}>Update age</button>
      <button onClick={updateStudent}>Update Student</button>
      <button onClick={deleteStudent}>delete</button>
    </div>
  );
}

export default App;
