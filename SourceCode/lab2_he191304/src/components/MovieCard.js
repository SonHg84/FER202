import { Badge, Button, Card } from "react-bootstrap";
import { formatPrice } from "../formatPrice";

export default function MovieCard({ movie, onBuyTicket }) {
  const outOfStock = movie.availableTickets <= 0;
  const titleId = `movie-${movie.id}`;

  return (
    <Card as="article" className="h-100" aria-labelledby={titleId}>
      <Card.Img
        variant="top"
        className="movie-image"
        src={`${process.env.PUBLIC_URL}/${movie.image}`}
        alt=""
      />

      <Card.Body className="d-flex flex-column align-items-start">
        <Card.Title as="h3" id={titleId}>{movie.name}</Card.Title>
        <p className="mb-2">{movie.genre}</p>
        <Badge bg={outOfStock ? "danger" : "success"} className="mb-3">
          {outOfStock ? "OUT OF STOCK" : "AVAILABLE"}
        </Badge>
        <p className="mb-1">Ticket Price: {formatPrice(movie.price)}</p>
        <p className="mb-1">Available Tickets: {movie.availableTickets}</p>
        <p className="mb-3">Sold Tickets: {movie.soldTickets}</p>

        <Button
          type="button"
          className="mt-auto"
          disabled={outOfStock}
          onClick={() => onBuyTicket(movie.id)}
        >
          Buy Ticket
        </Button>
      </Card.Body>
    </Card>
  );
}
