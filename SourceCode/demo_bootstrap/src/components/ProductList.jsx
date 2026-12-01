import ProductCard from "./ProductCard";
import { Row } from "react-bootstrap";

const ProductList = ({ products }) => {
  return (
    <div className="container">
      <Row className="g-3">
        {products.map((p) => (
          <ProductCard product={p} />
        ))}
      </Row>
    </div>
  );
};

export default ProductList;
