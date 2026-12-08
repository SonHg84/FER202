import { Table } from "react-bootstrap";
import { FaTicketAlt } from "react-icons/fa";
import { formatPrice } from "../formatPrice";

export default function MyTickets({ tickets }) {
  const totalPrice = tickets.reduce(
    (total, { price, quantity }) => total + price * quantity,
    0,
  );

  return (
    <section id="my-tickets" className="mt-4" aria-labelledby="tickets-title">
      <h2 id="tickets-title" className="h4 mb-3">
        <FaTicketAlt className="me-2" aria-hidden="true" />
        My Tickets
      </h2>

      {tickets.length === 0 ? (
        <p className="text-body-secondary">You have no purchased tickets yet.</p>
      ) : (
        <Table bordered responsive aria-label="Purchased tickets">
          <thead>
            <tr>
              <th scope="col">Movie</th>
              <th scope="col">Quantity</th>
              <th scope="col">Ticket Price</th>
              <th scope="col">Total Price</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map(({ movieId, name, price, quantity }) => (
              <tr key={movieId}>
                <th scope="row">{name}</th>
                <td>{quantity}</td>
                <td>{formatPrice(price)}</td>
                <td>{formatPrice(quantity * price)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row" colSpan={3} className="text-start">Total:</th>
              <td className="fw-bold">{formatPrice(totalPrice)}</td>
            </tr>
          </tfoot>
        </Table>
      )}
    </section>
  );
}
