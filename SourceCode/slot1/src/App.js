import { Person } from "./models/Person.js";
import Student from "./models/Student.js";
import {
  addStudent,
  findStudentById,
  getStudents,
} from "./services/studentService.js";
import {
  calculateAverage as getStudentAverage,
  calculateClassAverage,
  calculateTotal as getStudentTotal,
  filterExcellentStudents,
  getGrade,
} from "./utils/statistics.js";

const students = getStudents();

const showSection = (title) => {
  console.log(`\n========== ${title} ==========`);
};

// Bài 2: Arrow Functions và Template Literals.
const calculateTotal = (scores) => getStudentTotal(scores);
const calculateAverage = (scores) => getStudentAverage(scores);
const introduceStudent = ({ id, name, age, email }) =>
  `Mã: ${id} | Họ tên: ${name} | Tuổi: ${age} | Email: ${email}`;

const isValidStudentList = (studentList) =>
  studentList.every((student, index) => {
    if (!student || typeof student !== "object") {
      return false;
    }

    const hasUniqueId =
      studentList.findIndex((item) => item && item.id === student.id) === index;

    return (
      hasUniqueId &&
      typeof student.id === "string" &&
      student.id.length > 0 &&
      typeof student.name === "string" &&
      student.name.length > 0 &&
      typeof student.age === "number" &&
      typeof student.email === "string" &&
      student.email.length > 0 &&
      Array.isArray(student.scores) &&
      student.scores.length >= 3 &&
      student.scores.every(
        (score) => typeof score === "number" && score >= 0 && score <= 10
      )
    );
  });

// Bài 9: Promise dùng chung cho phần Async/Await ở Bài 10.
const evaluateStudent = (student) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      const hasValidScores =
        student &&
        Array.isArray(student.scores) &&
        student.scores.length > 0 &&
        student.scores.every(
          (score) => typeof score === "number" && score >= 0 && score <= 10
        );

      if (!hasValidScores) {
        reject(`Điểm của ${student ? student.name : "sinh viên"} không hợp lệ.`);
        return;
      }

      const average = calculateAverage(student.scores);
      resolve({
        id: student.id,
        name: student.name,
        average,
        evaluation: average >= 8 ? "Excellent Student" : "Need Improvement",
      });
    }, 100);
  });

async function evaluateMultipleStudents(studentList) {
  for (const student of studentList) {
    try {
      const result = await evaluateStudent(student);
      console.log(
        `${result.id} | ${result.name} | Trung bình: ${result.average} | ${result.evaluation}`
      );
    } catch (error) {
      console.log(`Lỗi Async/Await: ${error}`);
    }
  }
}

function runStudentProgram() {
  // Bài 1: Dữ liệu mẫu, const, let và kiểm tra dữ liệu.
  showSection("Bài 1 - Danh sách sinh viên ban đầu");
  console.log(students);
  console.log(`Dữ liệu hợp lệ: ${isValidStudentList(students)}`);

  let displayedStudentCount = 0;
  students.forEach((student) => {
    displayedStudentCount += 1;
  });
  console.log(`Số sinh viên đã duyệt: ${displayedStudentCount}`);

  // Bài 2: Tính tổng, trung bình và giới thiệu ba sinh viên.
  showSection("Bài 2 - Arrow Functions và Template Literals");
  students.slice(0, 3).forEach((student) => {
    console.log(introduceStudent(student));
    console.log(`Tổng điểm: ${calculateTotal(student.scores)}`);
    console.log(`Điểm trung bình: ${calculateAverage(student.scores)}`);
  });

  // Bài 3: Object Destructuring và Array Destructuring.
  showSection("Bài 3 - Destructuring Assignment");
  const { id, name, age, email, scores } = students[0];
  const [firstSubject, secondSubject, thirdSubject] = scores;
  console.log({ id, name, age, email, scores });
  console.log({ firstSubject, secondSubject, thirdSubject });

  const { id: anotherId, name: anotherName, scores: anotherScores } =
    students[1];
  const [anotherFirstSubject, anotherSecondSubject, anotherThirdSubject] =
    anotherScores;
  console.log({ anotherId, anotherName });
  console.log({ anotherFirstSubject, anotherSecondSubject, anotherThirdSubject });

  // Bài 4: Classes và Inheritance.
  showSection("Bài 4 - Classes và Inheritance");
  const personExample = new Person("Lê Minh", 30);
  console.log(`Person: ${personExample.introduce()}`);

  const studentObjects = students
    .slice(0, 3)
    .map(({ id, name, age, email, scores }) =>
      new Student(id, name, age, email, scores)
    );
  studentObjects.forEach((student) => {
    console.log(`Giới thiệu: ${student.introduce()}`);
    console.log(`Điểm trung bình: ${student.calculateAverage()}`);
    student.displayInfo();
  });

  // Bài 5: Default Parameters.
  showSection("Bài 5 - Default Parameters");
  const createStudent = (name = "Unknown", age = 18, scores = []) => ({
    name,
    age,
    scores,
  });
  console.log(createStudent("Nguyễn Nam", 20, [7, 8, 9]));
  console.log(createStudent("Trần Mai", 19));
  console.log(createStudent("Lê Hoa"));
  console.log(createStudent());

  // Bài 6: Rest và Spread Operators.
  showSection("Bài 6 - Rest và Spread Operators");
  const createScores = (...scoreValues) => scoreValues;
  console.log(`Điểm tạo bằng Rest: ${createScores(7, 8.5, 9).join(", ")}`);

  const scores1 = [7, 8];
  const scores2 = [8.5, 9];
  const allScores = [...scores1, ...scores2];
  const copiedScores = [...scores1];
  copiedScores.push(10);
  console.log({ scores1, scores2, allScores, copiedScores });

  // Bài 7: Các phương thức xử lý mảng.
  showSection("Bài 7 - Array Methods");
  const studentNames = students.map((student) => student.name);
  console.log("map() - Danh sách tên:", studentNames);

  const excellentStudents = students.filter(
    (student) => calculateAverage(student.scores) >= 8
  );
  console.log(
    "filter() - Điểm trung bình từ 8.0:",
    excellentStudents.map(
      (student) => `${student.name}: ${calculateAverage(student.scores)}`
    )
  );

  const studentIdToFind = "S003";
  const foundStudent = students.find(
    (student) => student.id === studentIdToFind
  );
  console.log(
    foundStudent
      ? `find() - Đã tìm thấy: ${introduceStudent(foundStudent)}`
      : `find() - Không tìm thấy mã ${studentIdToFind}`
  );

  const totalOfAverages = students.reduce(
    (total, student) => total + calculateAverage(student.scores),
    0
  );
  const classAverage = Number((totalOfAverages / students.length).toFixed(2));
  console.log(`reduce() - Điểm trung bình chung: ${classAverage}`);

  const hasExcellentStudent = students.some(
    (student) => calculateAverage(student.scores) >= 9
  );
  console.log(
    `some() - Có sinh viên đạt từ 9.0: ${hasExcellentStudent}`
  );

  const everyonePassed = students.every(
    (student) => calculateAverage(student.scores) >= 5
  );
  console.log(`every() - Tất cả đạt từ 5.0: ${everyonePassed}`);
  console.log(
    `includes() - Có tên Nguyễn An: ${studentNames.includes("Nguyễn An")}`
  );

  // Bài 8: Property Shorthand và Method Shorthand.
  showSection("Bài 8 - Enhanced Object Manipulation");
  {
    const { id, name, age, email } = students[0];
    const shorthandStudent = {
      id,
      name,
      age,
      email,
      introduce() {
        return `Mã: ${this.id} | Họ tên: ${this.name} | Tuổi: ${this.age}`;
      },
    };
    console.log(shorthandStudent);
    console.log(shorthandStudent.introduce());
  }

  // Bài 9: Promise, then(), catch() và setTimeout().
  showSection("Bài 9 - Promise");
  const promiseStudents = [
    students[0],
    students[2],
    { id: "S999", name: "Dữ liệu lỗi", scores: [11] },
  ];
  promiseStudents.forEach((student) => {
    evaluateStudent(student)
      .then((result) => {
        console.log(
          `${result.id} | ${result.name} | Trung bình: ${result.average} | ${result.evaluation}`
        );
      })
      .catch((error) => {
        console.log(`Lỗi Promise: ${error}`);
      });
  });

  // Bài 10: Async/Await và xử lý dữ liệu không hợp lệ.
  showSection("Bài 10 - Async/Await");
  evaluateMultipleStudents([
    ...students.slice(0, 3),
    { id: "S998", name: "Sinh viên kiểm tra", scores: [12] },
  ]);

  // Bài 11: Modules - import/export giữa các tệp.
  showSection("Bài 11 - Modules (Export / Import)");
  console.log(
    `Điểm trung bình lớp từ statistics.js: ${calculateClassAverage(students)}`
  );
  console.log(
    "Sinh viên Giỏi từ statistics.js:",
    filterExcellentStudents(students).map((student) => student.name)
  );

  const addedStudent = addStudent({
    id: "S006",
    name: "Đỗ Lan",
    age: 20,
    email: "lan.do@example.com",
    scores: [7, 8, 8],
  });
  console.log("Sinh viên được thêm:", addedStudent);
  console.log("Tìm S006:", findStudentById("S006"));
  console.log(`Danh sách sau khi thêm: ${getStudents().length} sinh viên`);

  // Yêu cầu tích hợp: xếp loại và kiểm tra các mốc biên.
  showSection("Xếp loại học tập");
  students.forEach((student) => {
    const average = calculateAverage(student.scores);
    console.log(`${student.name} | Trung bình: ${average} | ${getGrade(average)}`);
  });

  [4.99, 5, 6.49, 6.5, 7.99, 8].forEach((average) => {
    console.log(`Mốc ${average}: ${getGrade(average)}`);
  });
}

runStudentProgram();

// CRA cũng có thể nạp tệp này; không render giao diện.
function App() {
  return null;
}

export default App;
