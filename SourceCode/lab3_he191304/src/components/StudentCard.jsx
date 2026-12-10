import { Badge, Button, Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import avatar from "../assets/sonhg84.jpg";

const StudentCard = ({ student, isFavorite, onToggleFavorite, listUrl }) => {
  return (
    <Card as="article" className="student-card h-100" aria-labelledby={`student-${student.id}`}>
      <Card.Body className="d-flex flex-column">
        <div className="d-flex align-items-center gap-3 mb-3">
          <img className="student-avatar" src={avatar} alt={`${student.name}'s avatar`} />
          <div>
            <p className="small text-body-secondary mb-1">{student.id}</p>
            <Card.Title as="h2" id={`student-${student.id}`} className="student-name mb-0">
              {student.name}
            </Card.Title>
          </div>
        </div>
        <div className="d-flex align-items-center gap-3 mb-4">
          <Badge bg="light" text="dark" className="major-badge">{student.major}</Badge>
          <span className="small">GPA: <strong>{student.gpa.toFixed(2)}</strong></span>
        </div>
        <div className="d-flex flex-wrap gap-2 mt-auto">
          <Button
            as={Link}
            to={`/students/${student.id}`}
            state={{ from: listUrl }}
            variant="outline-secondary"
            size="sm"
            aria-label={`View details for ${student.name}`}
          >
            <span aria-hidden="true">👁️</span>Details
          </Button>
          <Button
            variant={isFavorite ? "warning" : "outline-secondary"}
            size="sm"
            aria-pressed={isFavorite}
            aria-label={`${isFavorite ? "Remove" : "Add"} ${student.name} ${isFavorite ? "from" : "to"} favorites`}
            onClick={() => onToggleFavorite(student.id)}
          >
            <span aria-hidden="true">{isFavorite ? "⭐" : "🌟"} </span>
            {isFavorite ? "Favorited" : "Favorite"}
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default StudentCard;
