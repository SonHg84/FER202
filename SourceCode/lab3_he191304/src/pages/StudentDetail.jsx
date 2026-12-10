import { Alert, Badge, Button, Card, Col, Row, Table } from "react-bootstrap";
import { Link, useLocation, useParams } from "react-router-dom";
import avatar from "../assets/sonhg84.jpg";
import students from "../data/student";

const majorNames = {
  SE: "Software Engineering",
  BA: "Business Administration",
  MC: "Multimedia Communication",
};

const StudentDetail = ({ favorites, onToggleFavorite }) => {
  const { id } = useParams();
  const location = useLocation();
  const student = students.find((item) => item.id === id);
  const backUrl = location.state?.from || "/students";

  if (!student) {
    return (
      <Alert variant="warning">
        <h1 className="h4">Student not found</h1>
        <p>No student exists with ID "{id}".</p>
        <Link to={backUrl}>Back to Students</Link>
      </Alert>
    );
  }

  const isFavorite = favorites.includes(student.id);

  return (
    <section aria-labelledby="detail-title">
      <Button as={Link} role="link" to={backUrl} variant="outline-secondary" className="mb-4">
        <span aria-hidden="true">← </span>Back to Students
      </Button>
      <Card className="detail-card">
        <Card.Body className="p-4 p-md-5">
          <Row className="align-items-center gy-4">
            <Col md={4} className="text-center">
              <img className="student-avatar student-avatar-large" src={avatar} alt={`${student.name}'s avatar`} />
              <p className="fw-semibold mt-3 mb-2">{student.name}</p>
              <Badge bg="light" text="dark" className="major-badge">{student.major}</Badge>
            </Col>
            <Col md={8}>
              <h1 id="detail-title" className="h3 fw-bold mb-4">Student Information</h1>
              <Table responsive className="student-information mb-4">
                <tbody>
                  <tr><th scope="row">Student ID</th><td>{student.id}</td></tr>
                  <tr><th scope="row">Full Name</th><td>{student.name}</td></tr>
                  <tr><th scope="row">Major</th><td>{student.major} ({majorNames[student.major]})</td></tr>
                  <tr><th scope="row">GPA</th><td>{student.gpa.toFixed(2)}</td></tr>
                </tbody>
              </Table>
              <Button variant={isFavorite ? "warning" : "outline-dark"} aria-pressed={isFavorite}
                onClick={() => onToggleFavorite(student.id)}>
                <span aria-hidden="true">{isFavorite ? "⭐" : "🌟"} </span>
                {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
              </Button>
            </Col>
          </Row>
        </Card.Body>
      </Card>
    </section>
  );
};

export default StudentDetail;
