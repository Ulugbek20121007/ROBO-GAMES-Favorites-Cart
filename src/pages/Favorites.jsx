import ProductList from "../components/ProductList.jsx";

export default function Favorites({ favorites, onToggleFavorite, onAddToCart }) {
  return <main className="container"><div className="page-heading"><h1>Sevimlilar</h1></div>
    {favorites.length === 0 ? <p className="empty">Hali sevimli yo'q</p> :
      <ProductList items={favorites} favorites={favorites} onToggleFavorite={onToggleFavorite} onAddToCart={onAddToCart}/>}
  </main>;
}