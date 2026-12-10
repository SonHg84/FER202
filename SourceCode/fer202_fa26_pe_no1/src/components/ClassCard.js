import { useState } from "react";
import { Button, Card, Col } from "react-bootstrap";

const ClassCard = ({ item }) => {
  const [selected, setSelected] = useState(null);
  const [decoration, setDecoration] = useState(true);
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
            <Card.Title>{item.className}</Card.Title>
            <Card.Text>{item.code} - {item.name}</Card.Text>
            <Card.Text>Lecturer: {item.lecturerName}</Card.Text>

            <Card.Text>Status: {item.status}</Card.Text>
            <Card.Text>Enrolled: {item.totalEnrolled}</Card.Text>
            <Button
              variant={tone ? "light" : "primary"}
              className="mt-auto fix-button"
              onClick={() => setSelected(item)}
            >
              View Roster
            </Button>
          </Card.Body>
        </Card>
    </>
  );
};

export default ClassCard;
