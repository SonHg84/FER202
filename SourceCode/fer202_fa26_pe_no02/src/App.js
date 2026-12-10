import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";
import ListLecturer from "./components/ListLecturer";
import SubjectFilter from "./components/LecturerFilter";
import { Route, Routes, useSearchParams } from "react-router-dom";
import Home from "./pages/Home";
import SubjectCurriculum from "./components/SubjectCurriculum";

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

  const classDetails = classes
    .map((c) => {
      const subject = subjects.find((s) => s.id === c.subjectId);
      if (!subject) return null;
      return {
        id: c.id,
        subjectId: subject.id,
        lecture_name: c.lecturerName,
        subjectCode: subject.code,
        class: 1,
        credit: subject.credits,
        totalStudent: c.enrollments.filter((e) => e.status === "enrolled")
          .length,
      };
    })
    .filter(Boolean);
  console.log("CLASS DETAILS");
  console.log(classDetails);

  const [keyword, setKeyword] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const subject = searchParams.get("subject") || "";
  const handleSubject = (value) => {
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      if (value === "") {
        params.delete("subject");
      } else {
        params.set("subject", value);
      }
      return params;
    });
  };

  const subjectsSet = [...new Set(classDetails.map((cd) => cd.subjectCode))];
  console.log("==========");
  console.log(subjectsSet);

  const filteredSubjects = classDetails.filter((c) => {
    const matchKeyword = (c.lecture_name ?? "")
      .toLowerCase()
      .includes(keyword.toLowerCase());
    const matchSubject =
      subject === "" || c.subjectCode.toLowerCase() === subject.toLowerCase();

    return matchKeyword && matchSubject;
  });

  // Xu ly logic cho Question 2

  return (
    <div className="App">
      <Routes>
        <Route
          path="/lecturers"
          element={
            <Home
              subject={subject}
              lecturers={filteredSubjects}
              subjectsSet={subjectsSet}
              handleSubject={handleSubject}
              keyword={keyword}
              setKeyword={setKeyword}
            />
          }
        />
        <Route
          path="/subjects/:id/curriculum"
          element={<SubjectCurriculum subjects={subjects} classes={classes} setClasses={setClasses}/>}
        />
      </Routes>
    </div>
  );
}

export default App;
