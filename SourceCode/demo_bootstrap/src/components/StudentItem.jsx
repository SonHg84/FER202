function StudentItem({ student, onDelete, onEdit }) {
  return (
    <tr>
      <td>{student.name}</td>
      <td>{student.age}</td>

      <td>
        <button
          onClick={() => onEdit(student)}
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(student.id)}
        >
          Delete
        </button>
      </td>
    </tr>
  );
}

export default StudentItem;