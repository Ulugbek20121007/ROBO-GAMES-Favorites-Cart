import ProductList from "../components/ProductList.jsx";

export default function BrandPage({ brand, products, favorites, onToggleFavorite, onAddToCart }) {
  const items = products.filter(p => p.brand.toLowerCase() === brand.toLowerCase());
  return <main className="container"><div className="page-heading"><p className="eyebrow">BREND</p><h1>{brand}</h1><p>{brand} mahsulotlari</p></div>
    <ProductList items={items} favorites={favorites} onToggleFavorite={onToggleFavorite} onAddToCart={onAddToCart}/>
  </main>;
}