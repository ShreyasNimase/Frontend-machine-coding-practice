import { useDispatch } from "react-redux";
import { addToCart } from "./redux/cartSlice";
import "./cart-redux.css";

export default function Product() {
  const dispatch = useDispatch();

  let productData = [
    {
      id: 1,
      name: "iPhone 15 Pro",
      description:
        "Apple's latest iPhone with A17 Pro chip and titanium frame.",
      price: 139900,
      image: "https://example.com/images/iphone15pro.jpg",
      category: "Mobile",
      stock: 12,
    },
    {
      id: 2,
      name: "Samsung Galaxy S24 Ultra",
      description:
        "Flagship Android phone with powerful camera and AI features.",
      price: 129999,
      image: "https://example.com/images/galaxyS24ultra.jpg",
      category: "Mobile",
      stock: 20,
    },
    {
      id: 3,
      name: "Sony WH-1000XM5 Headphones",
      description: "Industry-leading noise-canceling wireless headphones.",
      price: 29990,
      image: "https://example.com/images/sonywh1000xm5.jpg",
      category: "Headphones",
      stock: 15,
    },
  ];

  return (
    <div className="container">
      <h1>Product List</h1>
      <div className="product-list">
        {productData.map((product) => (
          <div key={product.id} className="product-item">
            <p id="name">{product.name}</p>
            <p id="price">Rs.{product.price}</p>
            <button onClick={() => dispatch(addToCart(product))}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
