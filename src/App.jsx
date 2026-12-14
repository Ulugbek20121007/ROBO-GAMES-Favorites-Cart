import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Home from "./pages/Home.jsx";
import BrandPage from "./pages/BrandPage.jsx";
import Favorites from "./pages/Favorites.jsx";
import Cart from "./pages/Cart.jsx";
import ProductPage from "./pages/ProductPage.jsx";
import { products as sampleProducts } from "./data/products.js";

export default function App() {
  const [products] = useState(sampleProducts);
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState([]);

  const toggleFavorite = id => setFavorites(current =>
    current.some(item => item.id === id) ? current.filter(item => item.id !== id) : [...current, products.find(p => p.id === id)]
  );
  const addToCart = product => setCart(current => {
    const found = current.some(item => item.id === product.id);
    return found ? current.map(item => item.id === product.id ? {...item, quantity: item.quantity + 1} : item)
      : [...current, {...product, quantity: 1}];
  });
  const increase = id => setCart(current => current.map(item => item.id === id ? {...item, quantity: item.quantity + 1} : item));
  const decrease = id => setCart(current => current.map(item => item.id === id ? {...item, quantity: Math.max(1, item.quantity - 1)} : item));
  const remove = id => setCart(current => current.filter(item => item.id !== id));

  return <><Header favoritesCount={favorites.length} cartCount={cart.reduce((n, item) => n + item.quantity, 0)}/>
    <Routes>
      <Route path="/" element={<Home products={products} favorites={favorites} onToggleFavorite={toggleFavorite} onAddToCart={addToCart}/>}/>
      {["Samsung", "Apple", "Honor", "Huawei"].map(brand =>
        <Route key={brand} path={`/${brand.toLowerCase()}`} element={<BrandPage brand={brand} products={products} favorites={favorites} onToggleFavorite={toggleFavorite} onAddToCart={addToCart}/>}/>
      )}
      <Route path="/favorites" element={<Favorites favorites={favorites} onToggleFavorite={toggleFavorite} onAddToCart={addToCart}/>}/>
      <Route path="/cart" element={<Cart cart={cart} onIncrease={increase} onDecrease={decrease} onRemove={remove}/>}/>
      <Route path="/product/:id" element={<ProductPage products={products} favorites={favorites} onToggleFavorite={toggleFavorite} onAddToCart={addToCart}/>}/>
      <Route path="*" element={<main className="container"><h1>404 — Sahifa topilmadi</h1></main>}/>
    </Routes>
    <footer>© 2026 ROBO-GAMES · Barcha huquqlar himoyalangan</footer>
  </>;
}