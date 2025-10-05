import { Link } from "react-router-dom";

export default function MainPage() {
  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <h1> REACT MACHINE CODING CHALLENGES</h1>
      <Link to="/tic-tac-toe"> Tic-Tac-Toe </Link>
      <Link to="/traffic-signal"> Traffic Signal Simulation </Link>
      <Link to="/form-validation">Form validation using formik & yup</Link>
      <Link to="/redux-cart">Cart using Redux</Link>
    </div>
  );
}
