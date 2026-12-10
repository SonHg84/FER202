import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";
import ClassList from "./components/ClassList";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import ClassFilter from "./components/ClassFilter";
import Classes from "./pages/Classes";
import { Navigate, Route, Routes, useSearchParams } from "react-router-dom";
import NotFound from "./pages/NotFound";

function App() {
  const API_CLASSES = "http://localhost:9999/classes";
  const API_SUBJECTS = "http://localhost:9999/subjects";

  // Take data
  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => {
    const getData = async () => {
      try {
        const [classesRes, subjectsRes] = await Promise.all([
          axios.get(API_CLASSES),
          axios.get(API_SUBJECTS),
        ]);
        setClasses(classesRes.data);
        setSubjects(subjectsRes.data);
      } catch (e) {
        console.log("Khong tai duoc du lieu: ", e);
        setError(e.message || "Loi khong tai duoc du lieu");
      }
    };
    getData();
  }, []);

  // take list of cards
  const classDetails = classes
    .map((c) => {
      const subject = subjects.find((s) => s.id === c.subjectId);
      if (!subject) return null;
      return {
        id: c.id,
        className: c.className,
        subject: subject.name,
        lecturer: c.lecturerName,
        totalEnrolled: c.enrollments?.filter((ce) => ce.status === "enrolled")
          .length,
        status: c.status,
      };
    })
    .filter(Boolean);
  // Xu ly trang thai tim kiem
  const [subject, setSubject] = useState("");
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

  const selectionSubject = subjects.map((s) => s.name);

  const filteredClass = classDetails.filter((c) => {
    const matchSubject = (c.subject ?? "")
      .toLowerCase()
      .includes(subject.trim().toLowerCase());
    const matchStatus =
      status === "" || c.status.toLowerCase() === status.toLowerCase();

    return matchSubject && matchStatus;
  });

  console.log(subject);
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Navigate to="/classes" replace />} />
        <Route
          path="/classes"
          element={
            <Classes
              status={status}
              setStatus={setStatus}
              subject={subject}
              setSubject={setSubject}
              subjects={selectionSubject}
              classList={filteredClass}
              classOri={classDetails}
            />
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
