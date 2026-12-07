import { Col, Row } from "react-bootstrap";
import Lecturer from "./Lecturer";

const ListLecturer = ({ lecturers = [] }) => {
  return (
    <Row className="g-3">
      {lecturers.map((lm) => (
        <Col key={lm.nameTeacher} xs={12} md={6} lg={3}>
          <Lecturer lecturer={lm} />
        </Col>
      ))}
    </Row>
  );
};

export default ListLecturer;