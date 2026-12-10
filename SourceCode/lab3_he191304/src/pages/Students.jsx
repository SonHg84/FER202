import { Alert, Col, Form, Row } from "react-bootstrap";
import { useLocation, useSearchParams } from "react-router-dom";
import Pagination from "../components/Pagination";
import StudentCard from "../components/StudentCard";
import students from "../data/student";

// Số sinh viên mỗi trang; đề yêu cầu tối đa 5.
const PAGE_SIZE = 4;

const Students = ({ favorites, onToggleFavorite, onlyFavorites = false }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const keyword = searchParams.get("search") || "";
  const major = searchParams.get("major") || "";
  const sort = searchParams.get("sort") || "";

  // Lọc trước, sắp xếp trên bản sao, rồi mới lấy dữ liệu của trang hiện tại.
  const filteredStudents = students.filter((student) => {
    const matchName = student.name
      .toLowerCase()
      .includes(keyword.toLowerCase());
    const matchMajor = major === "" || student.major === major;
    const matchFavorite = !onlyFavorites || favorites.includes(student.id);
    return matchName && matchMajor && matchFavorite ;
  });
  const sortedStudents = [...filteredStudents];
  if (sort === "asc") sortedStudents.sort((a, b) => a.gpa - b.gpa);
  if (sort === "desc") sortedStudents.sort((a, b) => b.gpa - a.gpa);

  const totalPages = Math.max(1, Math.ceil(sortedStudents.length / PAGE_SIZE));
  const requestedPage = Math.floor(Number(searchParams.get("page"))) || 1;
  const currentPage = Math.min(Math.max(1, requestedPage), totalPages);
  const pageStudents = sortedStudents.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );
  const listUrl = location.pathname + location.search;

  function handleFilterChange(name, value) {
    setSearchParams(
      (previous) => {
        const params = new URLSearchParams(previous);
        if (value) params.set(name, value);
        else params.delete(name);
        params.delete("page");
        return params;
      },
      { replace: true },
    );
  }

  function handlePageChange(page) {
    setSearchParams((previous) => {
      const params = new URLSearchParams(previous);
      if (page === 1) params.delete("page");
      else params.set("page", page);
      return params;
    });
  }

  return (
    <section aria-labelledby="students-title">
      <div className="mb-4">
        <h1 id="students-title" className="h2 fw-bold">
          {onlyFavorites ? "Favorite Students" : "Students"}
        </h1>
        <p className="text-body-secondary mb-0">
          {onlyFavorites
            ? "Your saved students, all in one place."
            : "Browse student profiles and academic information."}
        </p>
      </div>
      <Form
        className="filter-panel mb-4"
        onSubmit={(event) => event.preventDefault()}
        role="search"
      >
        <Row className="g-3 align-items-end">
          <Form.Group as={Col} md={4} controlId="student-search">
            <Form.Label>Search by Name</Form.Label>
            <Form.Control
              type="search"
              placeholder="Search by name..."
              value={keyword}
              onChange={(event) =>
                handleFilterChange("search", event.target.value)
              }
            />
          </Form.Group>
          <Form.Group as={Col} sm={6} md={3} controlId="student-major">
            <Form.Label>Major</Form.Label>
            <Form.Select
              value={major}
              onChange={(event) =>
                handleFilterChange("major", event.target.value)
              }
            >
              <option value="">All Majors</option>
              <option value="SE">SE</option>
              <option value="BA">BA</option>
              <option value="MC">MC</option>
            </Form.Select>
          </Form.Group>
          <Form.Group as={Col} sm={6} md={3} controlId="student-sort">
            <Form.Label>Sort by GPA</Form.Label>
            <Form.Select
              value={sort}
              onChange={(event) =>
                handleFilterChange("sort", event.target.value)
              }
            >
              <option value="">Default (Original Order)</option>
              <option value="asc">Low to High</option>
              <option value="desc">High to Low</option>
            </Form.Select>
          </Form.Group>
          <Col md={2} className="text-md-end">
            <p className="result-count mb-0" role="status">
              Total: <strong>{filteredStudents.length}</strong> Students
            </p>
          </Col>
        </Row>
      </Form>
      {pageStudents.length ? (
        <Row xs={1} sm={2} lg={4} className="g-3">
          {pageStudents.map((student) => (
            <Col key={student.id}>
              <StudentCard
                student={student}
                isFavorite={favorites.includes(student.id)}
                onToggleFavorite={onToggleFavorite}
                listUrl={listUrl}
              />
            </Col>
          ))}
        </Row>
      ) : (
        <Alert variant="light" className="empty-state text-center py-5">
          <h2 className="h5">
            {onlyFavorites && !favorites.length
              ? "No favorite students yet"
              : "No students found"}
          </h2>
          <p className="text-body-secondary mb-0">
            {onlyFavorites && !favorites.length
              ? "Use the Favorite button on a student card to save that student."
              : "Try another name or select a different major."}
          </p>
        </Alert>
      )}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </section>
  );
};

export default Students;
