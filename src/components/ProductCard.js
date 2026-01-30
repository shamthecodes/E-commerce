import "../styles/ProductCard.css";
import Button from "./Button";

function ProductCard({ product, onAdd }) {
  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="product-details">
        <h4 className="product-name">{product.name}</h4>
        <p className="product-price">₹{product.price}</p>
        <p className="product-desc">
          High quality {product.name} with best performance.
        </p>

        <Button label="Add to Cart" onClick={() => onAdd(product)} />
      </div>
    </div>
  );
}

export default ProductCard;
