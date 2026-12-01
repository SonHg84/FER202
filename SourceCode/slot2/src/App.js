import { HelloWorld } from "./components/a";
import Exercie from "./components/practice";
import data from "./data/database";

function App() {
  const students = data.students;
  const subjects = data.subjects;
  const classes = data.classes;
  const attendances = data.attendances;
  const attendanceSummaries = data.attendanceSummaries;

  // === Tinh tong so student trong mot lop
  // Lay ra danh sach mon hoc
  const classDetails = classes.map((c) => {
    const subject = subjects.find((s) => s.id === c.subjectId);

    if (!subject) return null;
    return {
      lectureName: c.lecturerName,
      subjectCode: subject.code,
      className: c.className,
      credits: subject.credits,
      totalStudent: c.enrollments.filter((e) => e.status === "enrolled").length,
    };
  });

  const grouped = classDetails.reduce((acc, c) => {
    const nameTeacher = c.lectureName;
    if (!acc[nameTeacher]) {
      acc[nameTeacher] = {
        nameTeacher: nameTeacher,
        subjects: [],
        totalClasses: 0,
        totalCredits: 0,
        totalEnrolledStudents: 0,
      };
    }

    // Them mot mon neu chua ton tai
    if (!acc[nameTeacher].subjects.includes(c.subjectCode)) {
      acc[nameTeacher].subjects.push(c.subjectCode);
    }
    acc[nameTeacher].totalClasses += 1;
    acc[nameTeacher].totalCredits += c.credits;
    acc[nameTeacher].totalEnrolledStudents += c.totalStudent;

    return acc;
  }, {});

  // Tim kiem theo ten or subjects
  const keyword = "";
  const subject = "SWP391";

  const searchName = keyword.trim().toLowerCase();
  const searchSubject = subject.trim().toLowerCase();

  const resultFinding = Object.values(grouped).filter((e) => {
    const matchName =
      searchName === "" || e.nameTeacher.toLowerCase().includes(searchName);

    const matchSubject =
      searchSubject === "" ||
      e.subjects.some((s) => s.toLowerCase() === searchSubject);

    return matchName && matchSubject;
  });

  console.log(grouped);
  console.log("======== Searching ==========");
  console.log(resultFinding);

  return (
    <div>
      <HelloWorld />
      <Exercie />
    </div>
  );
}

export default App;
