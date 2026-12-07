import { useState } from "react";
import { Button, Card, Col } from "react-bootstrap";

const ClassItem = ({ class_item }) => {
  const [tone, setTone] = useState("");
  return (
    <>
      <Card key={class_item.id} className="h-100">
        <Card.Body className="d-flex flex-column align-classs-start">
          <Card.Title>{class_item.className}</Card.Title>
          <Card.Text>
            {class_item.code} - {class_item.name}
          </Card.Text>
          <Card.Text>Lecturer: {class_item.lecturerName}</Card.Text>
          <Card.Text as={Col}>
            Status:{" "}
            <p className={class_item.status === "OPEN" ? "green" : "gray"}>
              {class_item.status}
            </p>
          </Card.Text>
          <Card.Text>Enrolled: {class_item.totalEnroll} student(s)</Card.Text>
          <Button
            variant={tone ? "light" : "primary"}
            className="mt-auto"
            // onClick={() => setSelected(class_item)}
          >
            View Roster
          </Button>
        </Card.Body>
      </Card>
    </>
  );
};

export default ClassItem;
