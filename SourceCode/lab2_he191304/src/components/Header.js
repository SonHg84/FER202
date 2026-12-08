import { Container, Nav, Navbar } from "react-bootstrap";
import { FaFilm, FaTicketAlt } from "react-icons/fa";

export default function Header({ studentName, totalTickets }) {
  return (
    <div id="fix-stick">
          <Navbar id="home" expand bg="dark" data-bs-theme="dark">
      <Container>
        <Navbar.Brand href="#home">
          <FaFilm className="me-2" aria-hidden="true" />
          {studentName} CINEMA
        </Navbar.Brand>

        <Nav className="ms-auto">
          <Nav.Link href="#home">Home</Nav.Link>
          <Nav.Link href="#movies">Movies</Nav.Link>
          <Nav.Link href="#now-showing">Now Showing</Nav.Link>
          <Nav.Link href="#coming-soon">Coming Soon</Nav.Link>
          <Nav.Link href="#my-tickets">
            <FaTicketAlt className="me-2" aria-hidden="true" />
            <span aria-live="polite">My Tickets ({totalTickets})</span>
          </Nav.Link>
        </Nav>
      </Container>
    </Navbar>
    </div>
  );
}
