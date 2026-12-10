import { Container, Nav, Navbar as BootstrapNavbar } from "react-bootstrap";
import { Link, NavLink } from "react-router-dom";

const Navbar = ({ totalFavorites }) => {
  return (
    <BootstrapNavbar expand="md" bg="dark" data-bs-theme="dark">
      <Container>
        <BootstrapNavbar.Brand as={Link} to="/" className="d-flex align-items-center gap-2">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="m2 9 10-5 10 5-10 5L2 9Z" fill="currentColor" />
            <path d="M6 12v5c3.5 2.7 8.5 2.7 12 0v-5M22 9v7" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          </svg>
          <span>Student Management System</span>
        </BootstrapNavbar.Brand>
        <BootstrapNavbar.Toggle aria-controls="main-navigation" />
        <BootstrapNavbar.Collapse id="main-navigation">
          <Nav className="ms-auto align-items-md-center gap-md-3">
            <Nav.Link as={NavLink} to="/" end>Home</Nav.Link>
            <Nav.Link as={NavLink} to="/students">Students</Nav.Link>
            <Nav.Link as={NavLink} to="/favorites" className="favorites-link">
              <span aria-hidden="true">★ </span>
              Favorites (<span aria-live="polite">{totalFavorites}</span>)
            </Nav.Link>
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
};

export default Navbar;
