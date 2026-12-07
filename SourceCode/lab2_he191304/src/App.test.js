import { act, fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App";
import MovieList from "./components/MovieList";
import movies from "./data/movies";
import { formatPrice } from "./formatPrice";

test("starts with six now-showing movies and no purchased tickets", () => {
  render(<App />);
  const showing = screen.getByRole("region", { name: "Now Showing" });
  const soldOut = screen.getByRole("article", { name: "Inside Out 2" });

  expect(within(showing).getAllByRole("article")).toHaveLength(6);
  expect(within(soldOut).getByText("OUT OF STOCK")).toHaveClass("bg-danger");
  expect(within(soldOut).getByRole("button", { name: "Buy Ticket" })).toBeDisabled();
  expect(screen.getByText("My Tickets (0)")).toBeInTheDocument();
});

test("shows the Coming Soon message only when the list is empty", () => {
  const message = "No upcoming movies.";
  const commonProps = {
    id: "coming-soon",
    title: "Coming Soon",
    emptyMessage: message,
  };
  const { rerender } = render(<MovieList {...commonProps} movies={[]} />);

  expect(screen.getByText(message)).toBeInTheDocument();

  const movie = movies[0];
  rerender(<MovieList {...commonProps} movies={[movie]} />);

  expect(screen.getByRole("article", { name: movie.name })).toBeInTheDocument();
  expect(screen.queryByText(message)).not.toBeInTheDocument();
});

test("combines repeated purchases and prevents buying beyond the available stock", () => {
  render(<App />);
  const movie = screen.getByRole("article", { name: "Kung Fu Panda 4" });
  const button = within(movie).getByRole("button", { name: "Buy Ticket" });

  act(() => {
    for (let click = 0; click < 31; click += 1) {
      fireEvent.click(button);
    }
  });

  expect(within(movie).getByText("Available Tickets: 0")).toBeInTheDocument();
  expect(within(movie).getByText("Sold Tickets: 40")).toBeInTheDocument();
  expect(within(movie).getByText("OUT OF STOCK")).toHaveClass("bg-danger");
  expect(button).toBeDisabled();
  expect(screen.getByText("My Tickets (30)")).toBeInTheDocument();

  const tickets = within(screen.getByRole("table", { name: "Purchased tickets" }));
  expect(tickets.getAllByRole("row")).toHaveLength(3);
  const movieRow = within(tickets.getByRole("row", { name: /^Kung Fu Panda 4/ }));
  expect(movieRow.getByRole("rowheader", { name: "Kung Fu Panda 4" })).toBeInTheDocument();
  expect(movieRow.getByRole("cell", { name: "30" })).toBeInTheDocument();
  expect(movieRow.getByRole("cell", { name: formatPrice(2400000) })).toBeInTheDocument();
  expect(within(screen.getByRole("article", { name: "Dune: Part Two" }))
    .getByText("Available Tickets: 60")).toBeInTheDocument();
});

test("adds the prices of all purchased tickets in the total row", () => {
  render(<App />);
  const avengers = within(screen.getByRole("article", { name: "Avengers: Endgame" }));
  const dune = within(screen.getByRole("article", { name: "Dune: Part Two" }));

  fireEvent.click(avengers.getByRole("button", { name: "Buy Ticket" }));
  fireEvent.click(avengers.getByRole("button", { name: "Buy Ticket" }));
  fireEvent.click(dune.getByRole("button", { name: "Buy Ticket" }));

  const totalRow = within(screen.getByRole("row", { name: /^Total:/ }));
  expect(totalRow.getByRole("cell", { name: formatPrice(280000) })).toBeInTheDocument();
});
