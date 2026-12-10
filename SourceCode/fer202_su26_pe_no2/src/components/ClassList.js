import { useState } from "react";
import { Table, Button } from "react-bootstrap";

const ClassList = ({ classList }) => {
  const [striped, setStriped] = useState("rows");
  const [dark, setDark] = useState(false);
  const [small, setSmall] = useState(false);
  const [bordered, setBordered] = useState(true);
  const [tone, setTone] = useState("");

  return (
    <>
      <Table
        responsive
        hover
        striped={striped === "columns" ? "columns" : striped === "rows"}
        bordered={bordered}
        variant={dark ? "danger" : undefined}
        size={small ? "sm" : undefined}
      >
        <thead>
          <tr className="header_background">
            <th scope="col">NO</th>
            <th scope="col">CLASS NAME</th>
            <th scope="col">SUBJECT</th>
            <th scope="col">LECTURER</th>
            <th scope="col">ENROLLED</th>
            <th scope="col">STATUS</th>
            <th scope="col">ACTION</th>
          </tr>
        </thead>
        <tbody>
          {classList.map((cl, index) => (
            <tr key={cl.id}>
              <td>{index + 1}</td>
              <td>{cl.className}</td>
              <td>{cl.subject}</td>
              <td>{cl.lecturer}</td>
              <td>{cl.totalEnrolled}</td>
              <td>
                <p className={cl.status.toLowerCase() === 'open' ? 'open' : 'closed'}>{cl.status}</p>
              </td>

              <td>
                <Button
                  variant={tone ? "light" : "warning"}
                  className="mt-auto"
                  // onClick={() => setSelected(product)}
                >
                  View Summary
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  );
};

export default ClassList;
