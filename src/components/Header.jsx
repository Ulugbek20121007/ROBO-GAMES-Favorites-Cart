import { Link, NavLink } from "react-router-dom";

const brands = ["Samsung", "Apple", "Honor", "Huawei"];

export default function Header({ favoritesCount, cartCount }) {
  return <header className="header">
    <Link to="/" className="logo">ROBO<span>GAMES</span></Link>
    <nav>
      <NavLink to="/" end>Bosh sahifa</NavLink>
      {brands.map(brand => <NavLink key={brand} to={`/${brand.toLowerCase()}`}>{brand}</NavLink>)}
      <NavLink to="/favorites">♡ Sevimlilar ({favoritesCount})</NavLink>
      <NavLink to="/cart">🛒 Savat ({cartCount})</NavLink>
    </nav>
  </header>;
}