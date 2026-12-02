import { useState } from "react";
import Header from "./components/Header";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Son", age: 21 },
    { id: 2, name: "Nam", age: 20 },
    { id: 3, name: "Hung", age: 22 }
  ]);

  // Sinh vien dang duoc chinh sua
  const [editingStudent, setEditingStudent] = useState(null);

  // CREATE - Them sinh vien
  const handleAdd = (student) => {
    setStudents(prev => [
      ...prev,
      { ...student, id: crypto.randomUUID() }
    ]);
  };

  // DELETE - Xoa sinh vien
  const handleDelete = (id) => {
    setStudents(prev =>
      prev.filter(s => s.id !== id)
    );

    if (editingStudent?.id === id) {
      setEditingStudent(null);
    }
  };

  // EDIT - Chon sinh vien can sua
  const handleEdit = (student) => {
    setEditingStudent(student);
  };

  // UPDATE - Cap nhat thong tin
  const handleUpdate = (updatedStudent) => {
    setStudents(prev =>
      prev.map(s =>
        s.id === updatedStudent.id
          ? updatedStudent
          : s
      )
    );

    setEditingStudent(null);
  };

  // CANCEL - Huy chinh sua
  const handleCancel = () => {
    setEditingStudent(null);
  };

  return (
    <div>
      <Header />

      <StudentForm
        onAdd={handleAdd}
        onUpdate={handleUpdate}
        editingStudent={editingStudent}
        onCancel={handleCancel}
      />

      <StudentList
        students={students}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />

      <p>Total: {students.length}</p>
    </div>
  );
}

export default App;