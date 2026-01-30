import { useState } from "react";
import productsData from "../data/products.json";
import ProductCard from "../components/ProductCard";
import { Link } from "react-router-dom";
import "../styles/Products.css";
import Button from "../components/Button";

function Products({ cart, setCart }) {
  const [products, setProducts] = useState(productsData);
  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearch(value);

    const filtered = productsData.filter((item) =>
      item.name.toLowerCase().includes(value.toLowerCase()),
    );
    setProducts(filtered);
  };

  const refreshProducts = () => {
    setSearch("");
    setProducts(productsData);
  };

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div className="products-container">
      <div className="top-bar">
        <h2>Products</h2>
        <Link to="/cart">Cart ({cart.length})</Link>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search product"
          value={search}
          onChange={handleSearch}
        />
        <Button label="Refresh" onClick={refreshProducts} />
      </div>

      <div className="products-grid">
        {products.map((item) => (
          <ProductCard key={item.id} product={item} onAdd={addToCart} />
        ))}
      </div>
    </div>
  );
}

export default Products;
