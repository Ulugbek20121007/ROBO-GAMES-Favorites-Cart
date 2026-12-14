import ProductList from "../components/ProductList.jsx";

export default function Home({ products, favorites, onToggleFavorite, onAddToCart }) {
  return <main className="container">
    <section className="hero"><p className="eyebrow">TEXNOLOGIYA OLAMI</p><h1>Sevimli qurilmalaringiz<br/>bir joyda.</h1><p>Eng yangi smartfonlar, planshetlar va noutbuklar.</p></section>
    <h2>Barcha mahsulotlar</h2>
    <ProductList items={products} favorites={favorites} onToggleFavorite={onToggleFavorite} onAddToCart={onAddToCart}/>
  </main>;
}