import { Col, Row } from "react-bootstrap";
import ClassCard from "./ClassCard";

const ClassList = ({ classList }) => {
  return (
    <>
      <Row className="g-1">
        {classList.map((item) => (
          <Col key={item.id} xs={12} md={6} lg={3}>
            <ClassCard item={item} />
          </Col>
        ))}
      </Row>
    </>
  );
};

export default ClassList;
