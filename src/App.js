import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Addresses from "./pages/Address";
import ShoppingList from "./pages/ShoppingList";
import ThankYou from "./pages/ThankYou";
import NotFound from "./pages/NotFound";

function App() {
  const [cart, setCart] = useState([]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Products cart={cart} setCart={setCart} />} />
        <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
        <Route path="/address" element={<Addresses />} />
        <Route path="/list" element={<ShoppingList />} />
        <Route path="/thank-you" element={<ThankYou />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
