import { useState } from "react";
import { Button, Card } from "react-bootstrap";
import { Link } from "react-router-dom";

const Lecturer = ({ lecturer }) => {
  const [selected, setSelected] = useState(null);
  const [tone, setTone] = useState("");
  return (
    <>
      <Card
        className="h-100"
        bg={tone || undefined}
        text={tone ? "white" : undefined}
        border={tone || undefined}
      >
        <Card.Body className="d-flex flex-column align-items-start">
          <Card.Title>{lecturer.lecture_name}</Card.Title>
          <Card.Text>Subject: {lecturer.subjectCode}</Card.Text>
          <hr />
          <Card.Text>Total Classes: {lecturer.class}</Card.Text>
          <Card.Text>Total Credits: {lecturer.credit}</Card.Text>
          <Card.Text>
            Total Enrolled Students: {lecturer.totalStudent}
          </Card.Text>

          <Link className=" handle-center" to={`/subjects/${lecturer.subjectId}/curriculum`}>
            {" "}
            <Button
              variant={tone ? "light" : "primary"}
              className="mt-auto"
              // onClick={() => setSelected(product)}
            >
              View Curriculum
            </Button>
          </Link>
        </Card.Body>
      </Card>
    </>
  );
};

export default Lecturer;
