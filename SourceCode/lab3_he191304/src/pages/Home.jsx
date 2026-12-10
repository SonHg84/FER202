import { Button, Card, Col, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import students from "../data/student";

const Home = () => {
  const statistics = [
    {
      label: "Total Students",
      value: students.length,
      description: "All majors",
    },
    {
      label: "SE",
      value: students.filter((student) => student.major === "SE").length,
      description: "Software Engineering",
    },
    {
      label: "BA",
      value: students.filter((student) => student.major === "BA").length,
      description: "Business Administration",
    },
    {
      label: "MC",
      value: students.filter((student) => student.major === "MC").length,
      description: "Multimedia Communication",
    },
  ];

  console.log(statistics);

  return (
    <section className="home-section text-center" aria-labelledby="home-title">
      <h1 id="home-title" className="fw-bold mb-3">
        Student Management System
      </h1>
      <p className="text-body-secondary mb-4">
        Manage and explore student information easily.
      </p>
      <Row xs={1} sm={2} lg={4} className="g-3 text-start mb-4">
        {statistics.map((statistic) => (
          <Col key={statistic.label}>
            <Card className="stat-card h-100">
              <Card.Body>
                <h2 className="h6 text-body-secondary mb-2">
                  {statistic.label}
                </h2>
                <p className="display-6 fw-semibold mb-1">{statistic.value}</p>
                <p className="small text-body-secondary mb-0">
                  {statistic.description}
                </p>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
      <Button
        as={Link}
        role="link"
        to="/students"
        variant="dark"
        className="px-4 py-2"
      >
        View Student List
      </Button>
    </section>
  );
};

export default Home;
