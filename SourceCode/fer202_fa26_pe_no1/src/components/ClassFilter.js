import { Col, Form, Row } from "react-bootstrap";

const ClassFilter = ({keyword, setKeyword, statuses, status, setStatus}) => {
  return (
    <Form>
      <Row className="gx-2 my-2">
        <Form.Group as={Col} md={4} controlId="controls-class">
          <Form.Control
            type="text"
            placeholder="Search class name ..."
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
          />
        </Form.Group>
        <Form.Group as={Col} md={2} controlId="controls-subject">
          <Form.Select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            <option value={""}>All</option>
            {statuses.map((m) => (
              <option key={m}>{m}</option>
            ))}
          </Form.Select>
        </Form.Group>
      </Row>
    </Form>
  );
};


export default ClassFilter;