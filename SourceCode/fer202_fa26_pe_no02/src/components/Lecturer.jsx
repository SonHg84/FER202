import { useState } from "react";
import { Button, Card } from "react-bootstrap";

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
          <Card.Title>{lecturer.nameTeacher}</Card.Title>
          <Card.Text>Subject: {(lecturer.subjects??[]).map((s)=>(s.code))}</Card.Text>
          <hr />
          <Card.Text>Total Classes: {lecturer.totalClasses}</Card.Text>
          <Card.Text>Total Credits: {lecturer.totalCredits}</Card.Text>
          <Card.Text>Total Enrolled Students: {lecturer.totalEnrolled}</Card.Text>
          <Button
            variant={tone ? "light" : "primary"}
            className="mt-auto handle-center"
            // onClick={() => setSelected(product)}
          >
            View Curriculum
          </Button>
        </Card.Body>
      </Card>
    </>
  );
};

export default Lecturer;
