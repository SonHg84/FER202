import { Col, Row } from "react-bootstrap";
import MovieCard from "./MovieCard";

export default function MovieList({ id, title, movies, onBuyTicket }) {
  const titleId = `${id}-title`;

  return (
    <section id={id} className="mt-4" aria-labelledby={titleId}>
      <h2 id={titleId} className="h4 mb-3">{title}</h2>

      <Row xs={1} sm={2} lg={3} className="g-3">
        {movies.map((movie) => (
          <Col key={movie.id}>
            <MovieCard movie={movie} onBuyTicket={onBuyTicket} />
          </Col>
        ))}
      </Row>
    </section>
  );
}
