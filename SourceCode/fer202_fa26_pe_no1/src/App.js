import "./App.css";
import Header from "./components/Header";
import ClassFilter from "./components/ClassFilter";
import { useEffect, useState } from "react";
import axios from "axios";
import { Route, Routes, useSearchParams } from "react-router-dom";
import ClassPage from "./pages/ClassPage";
import NotFound from "./pages/NotFound";

function App() {
  const API_SUBJECTS = "http://localhost:9999/subjects";
  const API_CLASSES = "http://localhost:9999/classes";
  const API_STUDENTS = "http://localhost:9999/students";


  // Take data
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => {
    const getData = async () => {
      try {
        const [subjectesRes, classesRes, studentsRes] = await Promise.all([
          axios.get(API_SUBJECTS),
          axios.get(API_CLASSES),
          axios.get(API_STUDENTS),

        ]);
        setClasses(classesRes.data);
        setSubjects(subjectesRes.data);
        setStudents(studentsRes.data);
      } catch (e) {
        console.log("Khong tai duoc du lieu: ", e);
        setError(e.message || "Loi khong tai duoc du lieu");
      }
    };
    getData();
  }, []);

  // THONG TIN
  const classDetails = classes.map((c) => {
    const subject = subjects.find((s) => s.id === c.subjectId);
    if (!subject) return null;
    return {
      id: c.id,
      className: c.className,
      code: subject.code,
      name: subject.name,
      lecturerName: c.lecturerName,
      status: c.status,
      totalEnroll: c.enrollments.filter((ce) => ce.status === "enrolled")
        .length,
    };
  });

  // === THUC HIEN TIM KIEM ===
  const [keyword, setKeyword] = useState("");
  // LAY STATUS TU URL
  const [searchParams, setSearchParams] = useSearchParams();
  const status = searchParams.get("status") || "";
  // CAP NHAP STATUS TREN URL
  const handleStatus = (value) => {
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      if (value === "") {
        params.delete("status");
      } else {
        params.set("status", value);
      }
      return params;
    });
  };
  // LAY RA CAC TRANG THAI
  const statuses = [...new Set(classes.map((c) => c.status))];

  const filteredClasses = classDetails.filter((c) => {
    const matchKeyword = c.className
      .toLowerCase()
      .includes(keyword.toLowerCase());
    const matchStatus = status === "" || c.status === status;

    return matchKeyword && matchStatus;
  });


  // Xu ly thong tin cua ve viec loc lay thong tin
  // const roster = classes.filter((c) => {
  //   const student = students.find((s) => s.id === c.enrollments.studentId);
  //   if (!student) return null;
  //   return {
  //     code: c.code,
  //   }
  // });

  console.log(students.find((s) => s.id === "65dd00000000000000000001"));

  return (
    <div className="App">
      <Routes>
        <Route
          path="/classes"
          element={
            <ClassPage
              classDetails={filteredClasses}
              statuses={statuses}
              keyword={keyword}
              setKeyword={setKeyword}
              status={status}
              handleStatus={handleStatus}
            />
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
