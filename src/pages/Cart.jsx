import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import "./Cart.css";

const Cart = () => {
  const { cart, removeFromCart, total } = useCart();

  return (
    <>
      <Navbar />
      <div className="cart-container">
        <h2>Your Cart</h2>

        {cart.length === 0 && <p>Your cart is empty</p>}

        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <span>{item.name} × {item.qty}</span>
            <span>₹{item.price * item.qty}</span>
            <button onClick={() => removeFromCart(item.id)}>Remove</button>
          </div>
        ))}

        {cart.length > 0 && (
          <>
            <h3>Total: ₹{total}</h3>
            <Link to="/checkout">
              <button className="checkout-btn">Proceed to Pay</button>
            </Link>
          </>
        )}
      </div>
    </>
  );
};

export default Cart;
