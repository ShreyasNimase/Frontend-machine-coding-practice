import { Routes, Route } from "react-router-dom";
import HomeReduxCart from "./components/cart-redux/HomeReduxCart";
import SimpleForm from "./components/form-validation/SimpleForm";
import MainPage from "./components/MainPage";
import TicTacToe from "./components/tic-tac-toe/TicTacToe";
import TrafficSignal from "./components/traffic-light/TrafficSignal";
import "./styles.css";

export default function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/tic-tac-toe" element={<TicTacToe />} />
        <Route path="/traffic-signal" element={<TrafficSignal />} />
        <Route path="/form-validation" element={<SimpleForm />} />
        <Route path="/redux-cart" element={<HomeReduxCart />} />
      </Routes>
    </div>
  );
}
