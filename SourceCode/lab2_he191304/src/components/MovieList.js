import { Col, Row } from "react-bootstrap";
import MovieCard from "./MovieCard";

export default function MovieList({
  id,
  title,
  movies,
  onBuyTicket,
  emptyMessage = "No movies to display.",
}) {
  const titleId = `${id}-title`;

  return (
    <section id={id} className="mt-4" aria-labelledby={titleId}>
      <h2 id={titleId} className="h4 mb-3">{title}</h2>

      {movies.length === 0 ? (
        <p className="text-body-secondary mb-0">{emptyMessage}</p>
      ) : (
        <Row xs={1} sm={2} lg={3} className="g-3">
          {movies.map((movie) => (
            <Col key={movie.id}>
              <MovieCard movie={movie} onBuyTicket={onBuyTicket} />
            </Col>
          ))}
        </Row>
      )}
    </section>
  );
}
