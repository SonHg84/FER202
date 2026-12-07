import { Col, Row } from "react-bootstrap";
import ClassItem from "./ClassItem";

const ClassList = ({ class_items }) => {
  return (
    <>
      <Row className="g-3">
        {class_items.map((ci) => (
          <Col key={ci.id} xs={12} md={6} lg={3}>
            <ClassItem class_item={ci} />
          </Col>
        ))}
      </Row>
    </>
  );
};

export default ClassList;
