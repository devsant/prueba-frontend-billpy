import React, { useState } from "react";

const ProductRow = ({ product, onUpdate, onDelete }) => {
  const [editedProduct, setEditedProduct] = useState(product);

  const handleChange = (field, value) => {
    const updated = { ...editedProduct, [field]: value };
    setEditedProduct(updated);
    onUpdate(updated);
  };

  const totalPrice = editedProduct.price * editedProduct.quantity;

  return (
    <tr>
      <td>
        <input
          value={editedProduct.description}
          onChange={(e) => handleChange("description", e.target.value)}
        />
      </td>
      <td>
        <input
          type="number"
          value={editedProduct.price}
          onChange={(e) => handleChange("price", e.target.value)}
        />
      </td>
      <td>
        <input
          type="number"
          value={editedProduct.quantity}
          onChange={(e) => handleChange("quantity", e.target.value)}
        />
      </td>
      <td>{totalPrice}</td>
      <td>
        <button onClick={() => onDelete(product.id)}>Eliminar</button>
      </td>
    </tr>
  );
};

export default ProductRow;
