import "./App.css";
import { useState } from "react";

import Header from "./components/Header";
import ClientForm from "./components/ClientForm";
import ProductTable from "./components/ProductTable";
import Sumary from "./components/Sumary";
import Bill from "./components/Bill";

const App = () => {
  const [client, setClient] = useState([]);
  const [showBill, setShowBill] = useState(false);
  const [products, setProducts] = useState([
    {
      id: Date.now(),
      description: "",
      price: 0,
      quantity: 1,
    },
  ]);

  const handleShowBill = () => setShowBill(true);
  const handleHideBill = () => setShowBill(false);

  return (
    <>
      <Header />
      <ClientForm client={client} setClient={setClient} />
      <ProductTable products={products} setProducts={setProducts} />
      <Sumary products={products} onShowBill={handleShowBill} />
      {showBill && (
        <Bill onClose={handleHideBill} client={client} products={products} />
      )}
    </>
  );
};

export default App;
