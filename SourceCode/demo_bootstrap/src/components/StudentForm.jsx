import { useState, useEffect } from "react";

function StudentForm({
  onAdd,
  onUpdate,
  editingStudent,
  onCancel
}) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  // Khi editingStudent thay doi
  useEffect(() => {
    if (editingStudent) {
      setName(editingStudent.name);
      setAge(editingStudent.age);
    } else {
      setName("");
      setAge("");
    }
  }, [editingStudent]);

  // Xu ly submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || Number(age) <= 0) {
      return;
    }

    const student = {
      name: name.trim(),
      age: Number(age)
    };

    if (editingStudent) {
      // Dang o che do Edit
      onUpdate({
        ...editingStudent,
        ...student
      });
    } else {
      // Dang o che do Add
      onAdd(student);
    }

    setName("");
    setAge("");
  };

  return (
    <form onSubmit={handleSubmit}>

      <h2>
        {editingStudent ? "Edit Student" : "Add Student"}
      </h2>

      <input
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={e => setName(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="Enter age"
        value={age}
        onChange={e => setAge(e.target.value)}
        min="1"
        required
      />

      <button type="submit">
        {editingStudent ? "Update" : "Add"}
      </button>

      {editingStudent && (
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      )}

    </form>
  );
}

export default StudentForm;