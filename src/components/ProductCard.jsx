import { Link } from "react-router-dom";

export default function ProductCard({ product, isFavorite, onToggleFavorite, onAddToCart }) {
  return <article className="product-card">
    <Link to={`/product/${product.id}`} className="product-image">
      <img src={product.image} alt={product.name} onError={e => { e.currentTarget.src = "https://placehold.co/600x400?text=ROBO-GAMES"; }} />
    </Link>
    <div className="product-info">
      <small>{product.brand} · {product.category}</small>
      <Link to={`/product/${product.id}`} className="product-name">{product.name}</Link>
      <strong>${product.price.toLocaleString("en-US")}</strong>
      <div className="actions">
        <button className={isFavorite ? "favorite active" : "favorite"} onClick={() => onToggleFavorite(product.id)}>
          ⭐ {isFavorite ? "Sevimlidan olish" : "Sevimliga"}
        </button>
        <button className="primary" onClick={() => onAddToCart(product)}>Savatga qo'shish</button>
      </div>
    </div>
  </article>;
}