import { Link } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/firebaseConfig";
import "./Navbar.css";

const Navbar = () => {
    return (
        <nav className="navbar">
            <h2 className="logo">
                <img src="/logo.png" alt="FreshCart" />
                FreshCart
            </h2>


            <div className="nav-links">
                <Link to="/products">Products</Link>
                <Link to="/cart">Cart</Link>
                <button onClick={() => signOut(auth)}>Logout</button>
            </div>
        </nav>
    );
};

export default Navbar;
