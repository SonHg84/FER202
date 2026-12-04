import { useEffect, useState } from "react";
import { Table } from "react-bootstrap";
import CartItem from "./CartItem";

const CartList = ({ carts, increase, decrease, onSave }) => {
  const [striped, setStriped] = useState("rows");
  const [dark, setDark] = useState(false);
  const [small, setSmall] = useState(false);
  const [bordered, setBordered] = useState(true);

    const totalPrice = carts.reduce((acc, c) => acc + c.price*c.quantity, 0);

  return (
    <>
      {carts.length ? (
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
                <td>Price</td>
                <td>Quantity</td>
                <td className="text-center">Increment/ Decrement</td>
              </tr>
            </thead>
            <tbody>
              {carts.map((c) => (
                <tr key={c.id}>
                  <CartItem cart={c} increase={increase} decrease={decrease} />
                </tr>
              ))}
            </tbody>
          </Table>

          <div className="text-end">
            <p>Total Price: ${totalPrice.toFixed(2)}</p>
            <button onClick={() => onSave(carts)}>Save to Cart</button>
          </div>
        </>
      ) : (
        <p>Cart is empty</p>
      )}
    </>
  );
};

export default CartList;
