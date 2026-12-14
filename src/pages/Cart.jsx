import { Link } from "react-router-dom";

export default function Cart({ cart, onIncrease, onDecrease, onRemove }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return <main className="container"><div className="page-heading"><h1>Savat</h1></div>
    {cart.length === 0 ? <p className="empty">Savatingiz hozircha bo'sh. <Link to="/">Mahsulotlarni ko'rish</Link></p> :
      <><div className="cart-list">{cart.map(item => <div className="cart-item" key={item.id}>
        <img src={item.image} alt={item.name} onError={e => { e.currentTarget.src = "https://placehold.co/120x100?text=Item"; }}/>
        <div className="cart-description"><b>{item.name}</b><span>${item.price.toLocaleString("en-US")} × {item.quantity}</span></div>
        <div className="quantity"><button onClick={() => onDecrease(item.id)}>−</button><b>{item.quantity}</b><button onClick={() => onIncrease(item.id)}>+</button></div>
        <b>${(item.price * item.quantity).toLocaleString("en-US")}</b>
        <button className="remove" onClick={() => onRemove(item.id)}>O'chirish</button>
      </div>)}</div><div className="total">Umumiy: <strong>${total.toLocaleString("en-US")}</strong></div></>}
  </main>;
}