import ProductCard from "./ProductCard.jsx";

export default function ProductList({ items, favorites, onToggleFavorite, onAddToCart }) {
  if (!items.length) return <p className="empty">Mahsulotlar topilmadi.</p>;
  return <div className="products-grid">{items.map(product =>
    <ProductCard key={product.id} product={product} isFavorite={favorites.some(x => x.id === product.id)}
      onToggleFavorite={onToggleFavorite} onAddToCart={onAddToCart} />
  )}</div>;
}