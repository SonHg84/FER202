import { act, fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App";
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
  expect(tickets.getAllByRole("row")).toHaveLength(2);
  expect(tickets.getByRole("rowheader", { name: "Kung Fu Panda 4" })).toBeInTheDocument();
  expect(tickets.getByRole("cell", { name: "30" })).toBeInTheDocument();
  expect(tickets.getByRole("cell", { name: formatPrice(2400000) })).toBeInTheDocument();
  expect(within(screen.getByRole("article", { name: "Dune: Part Two" }))
    .getByText("Available Tickets: 60")).toBeInTheDocument();
});
