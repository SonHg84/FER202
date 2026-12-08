import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";
import ListLecturer from "./components/ListLecturer";
import SubjectFilter from "./components/LecturerFilter";
import { Route, Routes, useSearchParams } from "react-router-dom";
import Home from "./pages/Home";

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
        subjectId: subject.id,
        lecture_name: c.lecturerName,
        subjectCode: subject.code,
        class: c.className,
        credit: subject.credits,
        totalStudent: c.enrollments.filter((e) => e.status === "enrolled")
          .length,
      };
    })
    .filter(Boolean);
  console.log("class details");
  console.log(classDetails);

  const groups = classDetails.reduce((acc, c) => {
    const nameTeacher = c.lecture_name;
    if (!acc[nameTeacher]) {
      acc[nameTeacher] = {
        nameTeacher: nameTeacher,
        subjects: [],
        totalClasses: 0,
        totalCredits: 0,
        totalEnrolled: 0,
      };
    }
    if (!acc[nameTeacher].subjects.some((s) => s.code === c.subjectCode)) {
      acc[nameTeacher].subjects.push({
        id: c.subjectId,
        code: c.subjectCode,
      });
    }

    acc[nameTeacher].totalClasses += 1;
    acc[nameTeacher].totalCredits += c.credit;
    acc[nameTeacher].totalEnrolled += c.totalStudent;

    return acc;
  }, {});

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
  const lecturers = Object.values(groups);

  const subjectsSet = [...new Set(lecturers.flatMap((lecturer) => lecturer.subjects.map((s) => s.code)))];
  console.log(subjectsSet)

  const filteredSubjects = Object.values(groups).filter((c) => {
    const matchKeyword = (c.nameTeacher ?? "")
      .toLowerCase()
      .includes(keyword.toLowerCase());
    const matchSubject =
      subject === "" || ((c.subjects?? []).some((s) => (s.code ?.toLowerCase() === subject.toLowerCase())));

    return matchKeyword && matchSubject;
  });

  return (
    <div className="App">
      <Routes>
        <Route path="/lecturers" element={<Home 
          subject={subject}
          lecturers={filteredSubjects}
          subjectsSet={subjectsSet}
          handleSubject={handleSubject}
          keyword={keyword}
          setKeyword={setKeyword}
        />}/>
      </Routes>
    </div>
  );
}

export default App;
