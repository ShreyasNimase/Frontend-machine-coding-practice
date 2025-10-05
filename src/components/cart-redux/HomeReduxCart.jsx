import Product from "./Product";
import Cart from "./Cart";
import { Provider } from "react-redux";
import { store } from "./redux/store";
import "./cart-redux.css";
import Navbar from "./Navbar";

export default function HomeReduxCart() {
  return (
    <div className="home-container">
      <div className="content">
        <Provider store={store}>
          <Navbar />
          <Product />
          <Cart />
        </Provider>
      </div>
    </div>
  );
}
