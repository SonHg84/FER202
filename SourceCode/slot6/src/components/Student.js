const Student = ({ student, index, onDel, onEdit}) => {
  return (
    <tr>
      <td className="text-center">{index+1}</td>
      <td>{student.studentCode}</td>
      <td>{student.name}</td>
      <td>{student.age}</td>
      <td>{student.gender}</td>
      <td>{student.email}</td>
      <td>{student.major}</td>
      <td>{student.gpa}</td>
      <td id={student.status ? 'status-active' : 'status-inactive'}>{student.status ? 'Active' : 'Inactive'}</td>
      <td>
        <button onClick={() => onEdit(student)}>Sửa</button>
        <button onClick={() => onDel(student.id)}>Xóa</button>
      </td>
    </tr>
  );
};

export default Student;
