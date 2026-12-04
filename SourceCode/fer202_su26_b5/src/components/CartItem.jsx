const CartItem = ({ cart, increase, decrease }) => {
  return (
    <>
      <td className="text-center">{cart.id}</td>
      <td>{cart.title}</td>
      <td>{cart.price}</td>
      <td>{cart.quantity}</td>
      <td className="text-center">
        <tr>
          <table>
            <tbody>
              <td>
                <button onClick={() => decrease(cart.id)}>-</button>
              </td>
              <td>
                <button onClick={() => increase(cart.id)}>+</button>
              </td>
            </tbody>
          </table>
        </tr>
      </td>
    </>
  );
};

export default CartItem;
