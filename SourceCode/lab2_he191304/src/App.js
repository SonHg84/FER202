import { useEffect, useState } from "react";
import { Container } from "react-bootstrap";
import Header from "./components/Header";
import Banner from "./components/Banner";
import MovieList from "./components/MovieList";
import MyTickets from "./components/MyTickets";
import Footer from "./components/Footer";
import initialMovies from "./data/movies";
import "./App.css";

const student = {
  name: "Hoang Van Son",
  id: "HE191304",
  className: "SE2059",
  email: "sonhg845@gmail.com",
  phone: "0359107808",
};

function bookTicket(booking, movieId) {
  // Kiểm tra phim tồn tại và còn vé.
  const movie = booking.movies.find((item) => item.id === movieId);
  if (!movie || movie.availableTickets <= 0) {
    return booking;
  }

  // Giảm vé còn và tăng vé đã bán của phim được chọn.
  const movies = booking.movies.map((item) =>
    item.id === movieId
      ? {
          ...item,
          availableTickets: item.availableTickets - 1,
          soldTickets: item.soldTickets + 1,
        }
      : item,
  );

  // Mua lại thì cộng số lượng, mua lần đầu thì thêm dòng vé.
  const existingTicket = booking.tickets.find(
    (ticket) => ticket.movieId === movieId,
  );
  const tickets = existingTicket
    ? booking.tickets.map((ticket) =>
        ticket.movieId === movieId
          ? { ...ticket, quantity: ticket.quantity + 1 }
          : ticket,
      )
    : [
        ...booking.tickets,
        { movieId, name: movie.name, price: movie.price, quantity: 1 },
      ];

  return { movies, tickets };
}

function App() {
  // Kho vé và vé đã mua được cập nhật cùng nhau.
  const [booking, setBooking] = useState({
    movies: initialMovies,
    tickets: [],
  });

  // ĐÃ XÓA đoạn booking_h và setBooking gây vòng lặp vô hạn ở đây

  const totalTickets = booking.tickets.reduce(
    (total, ticket) => total + ticket.quantity,
    0,
  );

  useEffect(() => {
    document.title = totalTickets
      ? `CINEMA TICKET | My Tickets (${totalTickets})`
      : "CINEMA TICKET";
  }, [totalTickets]);

  function handleBuyTicket(movieId) {
    // Dùng state mới nhất cho mỗi lần bấm mua vé.
    setBooking((currentBooking) => bookTicket(currentBooking, movieId));
  }

  return (
    <>
      <Header studentName={student.name} totalTickets={totalTickets} />

      <Container as="main" className="py-4">
        <Banner />
        <div id="movies">
          <MovieList
            id="now-showing"
            title="Now Showing"
            movies={booking.movies.filter(
              (movie) =>
                movie.status === "Now Showing" && movie.availableTickets > 0,
            )}
            onBuyTicket={handleBuyTicket}
          />
          <MovieList
            id="coming-soon"
            title="Coming Soon"
            emptyMessage="No upcoming movies."
            movies={booking.movies.filter(
              (movie) => movie.status === "Coming Soon",
            )}
            onBuyTicket={handleBuyTicket}
          />
        </div>
        <MyTickets tickets={booking.tickets} />
      </Container>

      <Footer student={student} />
    </>
  );
}

export default App;
