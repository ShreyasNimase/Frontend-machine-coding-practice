import { useSelector } from "react-redux";
import "./cart-redux.css";

export default function Navbar() {
  const cart = useSelector((state) => state.cart);

  return (
    <div className="navbar-container">
      <h1>Navbar</h1>
      <p id="cart">🛒 {cart.length === 0 ? "" : cart.length}</p>
    </div>
  );
}
