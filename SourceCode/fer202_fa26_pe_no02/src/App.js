import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";
import ListLecturer from "./components/ListLecturer";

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

  const classDetails = classes.map((c) => {
    const subject = subjects.find((s) => s.id === c.subjectId);
    if (!subject) return null;
    return {
      lecture_name: c.lecturerName,
      subjectCode: subject.code,
      class: c.className,
      credit: subject.credits,
      totalStudent: c.enrollments.filter((e) => e.status === "enrolled").length,
    };
  }).filter(Boolean);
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

  console.log(groups);

  return <div className="App">
    <ListLecturer lecturers={Object.values(groups)}/>
  </div>;
}

export default App;
