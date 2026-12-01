const students = [
  {
    id: "S001",
    name: "Nguyễn An",
    age: 20,
    email: "an.nguyen@example.com",
    scores: [9, 9, 9],
  },
  {
    id: "S002",
    name: "Trần Bình",
    age: 21,
    email: "binh.tran@example.com",
    scores: [8, 8, 8],
  },
  {
    id: "S003",
    name: "Lê Chi",
    age: 20,
    email: "chi.le@example.com",
    scores: [6.5, 6.5, 6.5],
  },
  {
    id: "S004",
    name: "Phạm Dũng",
    age: 22,
    email: "dung.pham@example.com",
    scores: [5, 5, 5],
  },
  {
    id: "S005",
    name: "Võ Hà",
    age: 19,
    email: "ha.vo@example.com",
    scores: [4, 4.5, 4],
  },
];

export const getStudents = () => [...students];

export const addStudent = (student) => {
  students.push(student);
  return student;
};

export const findStudentById = (id) =>
  students.find((student) => student.id === id);
