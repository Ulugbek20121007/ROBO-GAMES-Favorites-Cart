import { Link, useParams } from "react-router-dom";

export default function ProductPage({ products, favorites, onToggleFavorite, onAddToCart }) {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id));
  if (!product) return <main className="container"><h2>Mahsulot topilmadi</h2><Link to="/">Bosh sahifaga qaytish</Link></main>;
  const isFavorite = favorites.some(x => x.id === product.id);
  return <main className="container detail">
    <img src={product.image} alt={product.name} onError={e => { e.currentTarget.src = "https://placehold.co/700x500?text=ROBO-GAMES"; }}/>
    <div><p className="eyebrow">{product.brand} · {product.category}</p><h1>{product.name}</h1><h2>${product.price.toLocaleString("en-US")}</h2>
      <p>Sifatli va zamonaviy {product.category.toLowerCase()}. Namuna mahsulot tavsifi.</p>
      <div className="actions">
        <button className={isFavorite ? "favorite active" : "favorite"} onClick={() => onToggleFavorite(product.id)}>⭐ {isFavorite ? "Sevimlidan olish" : "Sevimliga"}</button>
        <button className="primary" onClick={() => onAddToCart(product)}>Savatga qo'shish</button>
      </div>
    </div>
  </main>;
}