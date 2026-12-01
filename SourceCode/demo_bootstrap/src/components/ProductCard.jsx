import { Button, Card, Col } from "react-bootstrap";

const ProductCard = ({ product }) => {
  return (
    <Col key={product.id} xs={12} md={6} lg={3}>
      <Card className="h-100">
        <Card.Img
          variant="top"
          src={product.image}
          loading="lazy"
          className="product-card-img"
        />
        <Card.Body className="d-flex flex-column align-items-center">
          <Card.Text>{product.name}</Card.Text>
          <Card.Text>{product.price}</Card.Text>
          <Button className="d-flex justify-content-center">Add To Card</Button>
        </Card.Body>
      </Card>
    </Col>
  );
};

export default ProductCard;
