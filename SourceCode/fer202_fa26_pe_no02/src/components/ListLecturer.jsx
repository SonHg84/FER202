import { Col, Row } from "react-bootstrap";
import Lecturer from "./Lecturer";

const ListLecturer = ({ lecturers }) => {
  return (
    <>
      <div>
        <>
            <div className="header-top">
                <h2 className="fix-color">Lecture Workload</h2>
                <h2 className="fix-url">{window.location.href}</h2>
            </div>
        </>
      </div>
      <Row className="g-1">
        {lecturers.map((l) => (
          <Col key={l.id} xs={12} md={6} lg={3}>
            <Lecturer lecturer={l} />
          </Col>
        ))}
      </Row>
    </>
  );
};

export default ListLecturer;
