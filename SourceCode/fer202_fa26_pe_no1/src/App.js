import logo from "./logo.svg";
import "./App.css";
import { useEffect, useState } from "react";
import axios from "axios";
import ClassList from "./components/ClassList";
import ClassFilter from "./components/ClassFilter";
import { Navigate, Route, Routes, useSearchParams } from "react-router-dom";
import Classes from "./pages/Classes";
import NotFound from "./pages/NotFound";

function App() {
  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [students, setStudents] = useState([]);
  useEffect(() => {
    const getData = async () => {
      try {
        const [classRes, subjectRes, studentRes] = await Promise.all([
          axios.get("http://localhost:9999/classes"),
          axios.get("http://localhost:9999/subjects"),
          axios.get("http://localhost:9999/students"),
        ]);

        setClasses(classRes.data);
        setSubjects(subjectRes.data);
        setStudents(studentRes);
      } catch (e) {
        console.log("Loi khong tai duoc du lieu", e);
      }
    };
    getData();
  }, []);

  // Handle list of card
  const classList = classes
    .map((c) => {
      const subject = subjects.find((s) => s.id === c.subjectId);
      if (!subject) return null;
      return {
        id: c.id,
        className: c.className,
        lecturerName: c.lecturerName,
        code: subject.code,
        name: subject.name,
        status: c.status,
        totalEnrolled:
          c.enrollments?.filter((e) => e.status === "enrolled").length ?? 0,
      };
    })
    .filter(Boolean);

  // take status filter
  const statuses = [...new Set(classes.map((sm) => sm.status))];
  const [keyword, setKeyword] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const status = searchParams.get("status") || "";
  const setStatus = (value) => {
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
  const filteredClass = classList.filter((c) => {
    const matchKeyword = (c.className ?? "")
      .toLowerCase()
      .includes(keyword.toLowerCase());
    const matchStatus =
      status === "" || c.status.toLowerCase() === status.toLowerCase();

    return matchKeyword && matchStatus;
  });

  // Handle question 2
  // Handle list of card


  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Navigate to="/classes" replace />} />
        <Route
          path="/classes"
          element={
            <Classes
              keyword={keyword}
              setKeyword={setKeyword}
              status={status}
              setStatus={setStatus}
              statuses={statuses}
              classList={filteredClass}
            />
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
