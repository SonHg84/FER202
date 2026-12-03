import { useState } from "react";
import Student from "./Student";
import { Form, Table, Button } from "react-bootstrap";

const StudentList = ({ students, onDel, onEdit }) => {
  const [striped, setStriped] = useState("rows");
  const [dark, setDark] = useState(false);
  const [small, setSmall] = useState(false);
  const [bordered, setBordered] = useState(true);
  return (
    <>
      <Table
        responsive
        hover
        striped={striped === "columns" ? "columns" : striped === "rows"}
        bordered={bordered}
        variant={dark ? "dark" : undefined}
        size={small ? "sm" : undefined}
        className="text-start"
      >
        <thead>
          <tr>
            <th scope="col" className="text-center">STT</th>
            <th scope="col">Ma SV</th>
            <th scope="col">Ho ten</th>
            <th scope="col">Tuoi</th>
            <th scope="col">Gioi tinh</th>
            <th scope="col">Email</th>
            <th scope="col">Chuyen nganh</th>
            <th scope="col">Gpa</th>
            <th scope="col">Trang thai</th>
            <th scope="col">Action</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s, index) => (
            <Student student={s} key={s.id} index={index} onDel={onDel} onEdit={onEdit}/>
          ))}
          {!students.length && (
            <tr>
              <td colSpan={12}>Không có kết quả.</td>
            </tr>
          )}
        </tbody>
      </Table>
    </>
  );
};

export default StudentList;
