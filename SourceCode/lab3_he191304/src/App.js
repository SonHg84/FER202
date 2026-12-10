import { Alert, Container } from "react-bootstrap";
import { Link, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import useFavorites from "./hooks/useFavorites";
import Home from "./pages/Home";
import Students from "./pages/Students";
import StudentDetail from "./pages/StudentDetail";
import "./App.css";

function App() {
  const { favorites, toggleFavorite } = useFavorites();

  return (
    <>
      <Navbar totalFavorites={favorites.length} />
      <Container as="main" id="main-content" className="py-4 py-md-5">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/students"
            element={<Students favorites={favorites} onToggleFavorite={toggleFavorite} />}
          />
          <Route
            path="/students/:id"
            element={<StudentDetail favorites={favorites} onToggleFavorite={toggleFavorite} />}
          />
          <Route
            path="/favorites"
            element={<Students onlyFavorites favorites={favorites} onToggleFavorite={toggleFavorite} />}
          />
          <Route
            path="*"
            element={
              <Alert variant="warning">
                <h1 className="h4">Page not found</h1>
                <p>The page you are looking for does not exist.</p>
                <Link to="/students">Back to Students</Link>
              </Alert>
            }
          />
        </Routes>
      </Container>
      <footer className="app-footer py-3 text-center text-body-secondary small">
        Student Management System · Lab 3 · HE191304
      </footer>
    </>
  );
}

export default App;
