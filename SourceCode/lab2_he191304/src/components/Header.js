import { Container, Nav, Navbar } from "react-bootstrap";
import { FaFilm, FaTicketAlt } from "./Icons";

export default function Header({ studentName, totalTickets }) {
  return (
    <Navbar id="home" expand="lg" bg="dark" data-bs-theme="dark" collapseOnSelect>
      <Container>
        <Navbar.Brand href="#home">
          <FaFilm className="me-2" />
          {studentName} CINEMA
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="cinema-nav" />

        <Navbar.Collapse id="cinema-nav">
          <Nav className="ms-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#movies">Movies</Nav.Link>
            <Nav.Link href="#now-showing">Now Showing</Nav.Link>
            <Nav.Link href="#coming-soon">Coming Soon</Nav.Link>
            <Nav.Link href="#my-tickets">
              <FaTicketAlt className="me-2" />
              <span aria-live="polite">My Tickets ({totalTickets})</span>
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
