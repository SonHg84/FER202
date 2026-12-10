import { Col, Form, Row } from "react-bootstrap";

const ClassFilter = ({
  subject,
  setSubject,
  status,
  setStatus,
  subjects = [],
}) => {
  return (
    <>
      <Form>
        <Row className="my-3 align-items-center justify-content-betwee">
          <Form.Group
            as={Col}
            md={2}
            controlId="controls-subject"
            className="d-flex align-items-center gap-3"
          >
            <Form.Label>Subject: </Form.Label>
            <Form.Select
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
            >
              <option value={""}>All</option>
              {subjects.map((m) => (
                <option key={m}>{m}</option>
              ))}
            </Form.Select>
          </Form.Group>
          <Form.Group
            as={Col}
            md={4}
            controlId="controls-status"
            className="d-flex justify-content-center gap-3"
          >
            <Form.Label>Status: </Form.Label>

            <Form.Check
              type="radio"
              id="status-all"
              name="statusFilter"
              label="All"
              value=""
              checked={status === ""}
              onChange={(e) => setStatus(e.target.value)}
            />
            <Form.Check
              type="radio"
              id="status-open"
              name="statusFilter"
              label="OPEN"
              value="OPEN"
              checked={status === "OPEN"}
              onChange={(e) => setStatus(e.target.value)}
            />
            <Form.Check
              type="radio"
              id="status-closed"
              name="statusFilter"
              label="CLOSED"
              value="CLOSED"
              checked={status === "CLOSED"}
              onChange={(e) => setStatus(e.target.value)}
            />
          </Form.Group>
        </Row>
      </Form>
    </>
  );
};

export default ClassFilter;
