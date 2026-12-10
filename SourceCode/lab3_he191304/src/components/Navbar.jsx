import { Container, Nav, Navbar as BootstrapNavbar } from "react-bootstrap";
import { Link, NavLink } from "react-router-dom";

const Navbar = ({ totalFavorites }) => {
  return (
    <BootstrapNavbar expand="md" bg="dark" data-bs-theme="dark">
      <Container>
        <BootstrapNavbar.Brand
          as={Link}
          to="/"
          className="d-flex align-items-center gap-2"
        >
          <span>Student Management System</span>
        </BootstrapNavbar.Brand>
        <BootstrapNavbar.Toggle aria-controls="main-navigation" />
        <BootstrapNavbar.Collapse id="main-navigation">
          <Nav className="ms-auto align-items-md-center gap-md-3">
            <Nav.Link as={NavLink} to="/" end>
              Home
            </Nav.Link>
            <Nav.Link as={NavLink} to="/students">
              Students
            </Nav.Link>
            <Nav.Link
              as={NavLink}
              to="/favorites"
              className="favorites-link"
              aria-label={`Favorites (${totalFavorites})`}
            >
              <span aria-hidden="true">⭐ </span>
              Favorites (<span aria-live="polite">{totalFavorites}</span>)
            </Nav.Link>
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
};

export default Navbar;
