import Navbar from "../components/Navbar";
import qr from "../assets/qr.png";
import "./Checkout.css";

const Checkout = () => {
  return (
    <>
      <Navbar />
      <div className="checkout">
        <h2>Payment</h2>

        <div style={{
          background: "#fff3cd",
          color: "#856404",
          border: "1px solid #ffeeba",
          padding: "1rem",
          borderRadius: "8px",
          margin: "1rem 0",
          fontWeight: "bold",
          textAlign: "center"
        }}>
          🚚 Delivery Partner: <span style={{ fontSize: "1.2rem", color: "#d32f2f" }}>will be assigned shortly.</span>
        </div>

        <img src={qr} alt="Payment QR Code" />

        <p>Scan the QR code to complete payment</p>
        <p>After payment, your order will be confirmed ✅</p>
      </div>
    </>
  );
};

export default Checkout;
