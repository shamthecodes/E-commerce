import ProductCard from "../components/ProductCard";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import "../styles/Cart.css";
import Button from "../components/Button";

function Cart({ cart, setCart }) {
  const navigate = useNavigate();

  useEffect(() => {
    if (cart.length === 0) {
      navigate("/");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const clearCart = () => {
    setCart([]);
    navigate("/");
  };

  const purchase = () => {
    setCart([]);
    navigate("/address");
  };

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>

      <div className="cart-items">
        {cart.map((item, index) => (
          <ProductCard key={index} product={item} onAdd={() => {}} />
        ))}
      </div>

      <div className="cart-summary">
        <p>Total Items: {cart.length}</p>
        <div className="cart-buttons">
          <Button label="Clear Cart" onClick={clearCart} />
          <Button label="Purchase" onClick={purchase} />
        </div>
      </div>
    </div>
  );
}

export default Cart;
