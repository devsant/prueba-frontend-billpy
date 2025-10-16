const Sumary = ({ products, onShowBill }) => {
  const totalPrice = products.reduce(
    (acc, product) => acc + product.price * product.quantity,
    0,
  );

  return (
    <div>
      <p className="text-right">Total: {totalPrice}</p>
      <button onClick={onShowBill}>Generar Factura</button>
    </div>
  );
};

export default Sumary;
