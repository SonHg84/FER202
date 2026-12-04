const ProductItem = ({ product, addCart }) => {
  return (
    <>
      <td className="text-center">{product.id}</td>
      <td>{product.title}</td>
      <td>{product.category}</td>
      <td>{product.price}</td>
      <td className="text-center">
        <button onClick={() => addCart(product)}>Add Cart</button>
      </td>
    </>
  );
};

export default ProductItem;
