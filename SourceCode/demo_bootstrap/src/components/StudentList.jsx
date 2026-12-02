import StudentItem from "./StudentItem";

function StudentList({ students, onDelete, onEdit }) {
  return (
    <table border="1">
      <thead>
        <tr>
          <th>Name</th>
          <th>Age</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {students.map(s => (
          <StudentItem
            key={s.id}
            student={s}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}
      </tbody>
    </table>
  );
}

export default StudentList;