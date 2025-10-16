import ProductRow from "./ProductRow";

const ProductTable = ({ products, setProducts }) => {
  const addProduct = (product) => {
    setProducts([...products, { ...product, id: Date.now() }]);
  };

  const updateProduct = (updatedProduct) => {
    setProducts(
      products.map((p) => (p.id === updatedProduct.id ? updatedProduct : p)),
    );
  };

  const deleteProduct = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <>
      <table className="product-table">
        <thead>
          <tr>
            <th>Descripción</th>
            <th>Precio Unitario</th>
            <th>Cantidad</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <ProductRow
              key={product.id}
              product={product}
              onUpdate={updateProduct}
              onDelete={deleteProduct}
            />
          ))}
        </tbody>
      </table>
      <div className="product-actions">
        <button
          onClick={() =>
            addProduct({
              id: Date.now(),
              description: "",
              price: 0,
              quantity: 1,
            })
          }
        >
          Agregar Producto
        </button>
      </div>
    </>
  );
};

export default ProductTable;
