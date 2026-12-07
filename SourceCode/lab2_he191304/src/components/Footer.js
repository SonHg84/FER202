import { Col, Container, Row } from "react-bootstrap";

export default function Footer({ student }) {
  return (
    <footer className="bg-dark text-white py-4">
      <Container>
        <Row className="gy-3">
          <Col md={7}>
            <p className="mb-1">Student Name: {student.name}</p>
            <p className="mb-1">Student ID: {student.id}</p>
            <p className="mb-1">Class Name: {student.className}</p>
            <p className="mb-0">
              Email: <a className="text-white" href={`mailto:${student.email}`}>{student.email}</a>
            </p>
          </Col>
          <Col md={5}>
            <p className="fw-bold mb-1">CINEMA TICKET</p>
            <p className="mb-1">
              Contact: <a className="text-white" href={`tel:${student.phone}`}>{student.phone}</a>
            </p>
            <small>&copy; {new Date().getFullYear()} CINEMA TICKET.</small>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}
