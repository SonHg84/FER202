import { Link, useLocation } from "react-router-dom";

function StudentList() {
  const students = [
    { id: 1, name: "Nguyen Van A", age: 20 },
    { id: 2, name: "Nguyen Van B", age: 21 },
    { id: 3, name: "Nguyen Van C", age: 22 },
  ];

    // const location = useLocation();
  return (

    <div>
      <h1>Student List </h1>

      {students.map((student) => (
        <div key={student.id}>
          <span>{student.name}</span>

          <Link to={`/students/${student.id}`}>
            View Detail
          </Link>
        </div>
      ))}
    </div>
  );
}

export default StudentList;