import { Link, useParams } from "react-router-dom";
import Header from "./Header";
import { Table } from "react-bootstrap";
import { useState } from "react";
import axios from "axios";

const SubjectCurriculum = ({ subjects, classes, setClasses }) => {
  const [striped, setStriped] = useState("rows");
  const [dark, setDark] = useState(false);
  const [small, setSmall] = useState(false);
  const [bordered, setBordered] = useState(true);

  const { id } = useParams();
  const subjectCurriculum = classes
    .filter((f) => f.subjectId === id)
    .map((c) => {
      return {
        id: c.id,
        className: c.className,
        status: c.status,
        enrolled: c.enrollments.filter((f) => f.status === "enrolled").length,
        dropped: c.enrollments.filter((f) => f.status === "dropped").length,
      };
    });

  const subject = subjects.find((code) => code.id === id);
  console.log(subject);

  const [selectionHobbies, setSelectionHobbies] = useState("");

  const handleCheckBoxChange = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      setSelectionHobbies((prev) => [...prev, value]);
    } else {
      setSelectionHobbies((prev) => prev.filter((item) => item !== value));
    }
  };
  const [result, setResult] = useState("");

  const handleClose = async () => {
    if (subject?.status !== "ACTIVE") return;

    if (selectionHobbies.length === 0) {
      setResult("Please select at least one class to close");
      return;
    }

    setResult(`${selectionHobbies.length} class(es) closed successfully`);
    console.log("select");

    try {
      await Promise.all(
        selectionHobbies.map((id) =>
          axios.patch(`http://localhost:9999/classes/${id}`, {
            status: "CLOSED",
          }),
        ),
      );

      setSelectionHobbies((prev) =>
        prev.map((c) =>
          selectionHobbies.includes(c.id) ? { ...c, status: "CLOSED" } : c,
        ),
      );

      setClasses((prev) =>
        prev.map((c) =>
          selectionHobbies.includes(c.id) ? { ...c, status: "CLOSED" } : c,
        ),
      );

      setSelectionHobbies([]);
    } catch (error) {
      console.log("Loi khi dong lop: ", error);
    }
  };

  return (
    <>
      <Header url={window.location.href} />
      {!subject ? (
        "Subject is not exits."
      ) : (
        <>
          <div>
            <h1>{subject.code} Curriculum</h1>
            <p>
              {subject.name} | Credits: {subject.credits} | Status:{" "}
              <strong
                className={
                  subject.status === "ACTIVE"
                    ? "subjectActive"
                    : "subjectInactive"
                }
              >
                {subject.status}
              </strong>
            </p>
          </div>
          {subject?.status === "ACTIVE"
            ? ""
            : "This subject is inactive. Classes cannot be updated."}

          <div>{result}</div>
          <div>
            {subjectCurriculum.length !== 0 ? (
              <Table
                responsive
                hover
                striped={striped === "columns" ? "columns" : striped === "rows"}
                bordered={bordered}
                variant={dark ? "dark" : undefined}
                size={small ? "sm" : undefined}
              >
                <thead>
                  <tr>
                    <th scope="col"></th>
                    <th scope="col">CLASS NAME</th>
                    <th scope="col">STATUS</th>
                    <th scope="col">ENROLLED</th>
                    <th scope="col">DROPPED</th>
                  </tr>
                </thead>
                <tbody>
                  {subjectCurriculum.map((sc) => (
                    <tr key={sc.id}>
                      <td>
                        {" "}
                        <input
                          type="checkbox"
                          value={sc.id}
                          checked={selectionHobbies.includes(sc.id)}
                          onChange={handleCheckBoxChange}
                          disabled={
                            sc.status !== "OPEN"
                          }
                        ></input>
                      </td>
                      <td>{sc.className}</td>
                      <td>{sc.status}</td>
                      <td>{sc.enrolled}</td>
                      <td>{sc.dropped}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            ) : (
              <p>No classes found for this subject</p>
            )}

            <Link
              className=" handle-center"
              to={`/subjects/${subject.id}/curriculum`}
            >
              <button
                onClick={handleClose}
                disabled={subject.status !== "ACTIVE"}
                variant="primary"
              >
                Closed selected class
              </button>
            </Link>
          </div>
        </>
      )}
    </>
  );
};

export default SubjectCurriculum;
