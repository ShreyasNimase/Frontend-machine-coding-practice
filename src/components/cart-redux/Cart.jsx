import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { removeFromCart, updateQuantity } from "./redux/cartSlice";
import "./cart-redux.css";

export default function Cart() {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  return (
    <div className="cart-container">
      <h1>Cart: {cart.length} items</h1>
      <div className="cart-items">
        {cart.map((item) => (
          <div key={item.id}>
            <p>
              {item.name} - Rs. {item.price} : quantity {item.quantity}
            </p>
            <input
              id="updateQuantity"
              type="number"
              min={1}
              value={item.quantity}
              onChange={(e) =>
                dispatch(
                  updateQuantity({
                    id: item.id,
                    quantity: Number(e.target.value),
                  })
                )
              }
            />
            <button
              id="remove"
              onClick={() => {
                dispatch(removeFromCart(item.id));
              }}
            >
              -
            </button>
          </div>
        ))}
        <h2>
          Total: Rs.
          {cart.reduce((acc, curr) => acc + curr.price * curr.quantity, 0)}
        </h2>
      </div>
    </div>
  );
}
