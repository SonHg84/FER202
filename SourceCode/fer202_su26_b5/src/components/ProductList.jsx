import { Table } from "react-bootstrap";
import ProductItem from "./ProductItem";
import { useState } from "react";

const ProductList = ({ products, addCart }) => {
  const [striped, setStriped] = useState("rows");
  const [dark, setDark] = useState(false);
  const [small, setSmall] = useState(false);
  const [bordered, setBordered] = useState(true);

  return (
    <>
      <Table
        responsive
        hover
        striped={striped === "columns" ? "columns" : striped === "rows"}
        bordered={bordered}
        variant={dark ? "dark" : undefined}
        size={small ? "sm" : undefined}
      >
        <thead className="fw-bold">
          <tr>
            <td className="text-center">Id</td>
            <td>Title</td>
            <td>Category</td>
            <td>Price</td>
            <td className="text-center">Function</td>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <ProductItem product={p} addCart={addCart}/>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  );
};

export default ProductList;
