import { Carousel } from "react-bootstrap";

const slides = [
  {
    image: "banner1.jpg",
    title: "DISCOVER YOUR MOVIE",
    description: "Enjoy the latest movies and exciting cinema experiences.",
  },
  {
    image: "banner2.jpg",
    title: "SPECIAL MOVIE TICKET",
    description: "Get special offers when booking your favorite movie tickets.",
  },
  {
    image: "banner3.jpg",
    title: "BOOK YOUR TICKETS NOW",
    description: "Choose your favorite movie and book your tickets today.",
  },
];

export default function Banner() {
  return (
    <Carousel className="cinema-banner" interval={1000} controls indicators>
      {slides.map(({ image, title, description }) => (
        <Carousel.Item key={image}>
          <img
            className="d-block w-100 banner-image"
            src={`${process.env.PUBLIC_URL}/images/${image}`}
            alt=""
          />
          <Carousel.Caption>
            <h2>{title}</h2>
            <p>{description}</p>
          </Carousel.Caption>
        </Carousel.Item>
      ))}
    </Carousel>
  );
}
