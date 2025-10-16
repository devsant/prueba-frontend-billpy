const Bill = ({ onClose, client, products }) => {
  return (
    <div className="bill">
      <h1>Factura</h1>
      <div className="client-details">
        <p>{client.name}</p>
        <p>{client.ruc}</p>
      </div>

      <table>
        <thead>
          <tr>
            <th>Descripcion</th>
            <th>Cantidad</th>
            <th>Precio</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.description}</td>
              <td>{product.quantity}</td>
              <td>{product.price}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <button onClick={onClose}>Cerrar Factura</button>
    </div>
  );
};

export default Bill;
