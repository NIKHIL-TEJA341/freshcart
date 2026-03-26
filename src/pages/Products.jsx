import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import "./Products.css";
import apple from "../assets/products/apple.jpg";
import banana from "../assets/products/banana.jpg";
import mango from "../assets/products/mango.jpg";
import tomato from "../assets/products/tomato.jpg";
import potato from "../assets/products/potato.jpg";
import onion from "../assets/products/onion.jpg";
import chips from "../assets/products/chips.jpg";
import biscuits from "../assets/products/biscuits.jpg";
import cookies from "../assets/products/cookies.jpg";
import coke from "../assets/products/coke.jpg";
import pepsi from "../assets/products/pepsi.jpg";
import sprite from "../assets/products/sprite.jpg";
import orange from "../assets/products/orange.jpg";
import grapes from "../assets/products/grapes.jpg";
import carrot from "../assets/products/carrot.jpg";
import cabbage from "../assets/products/cabbage.jpg";
import popcorn from "../assets/products/popcorn.jpg";
import chocolate from "../assets/products/chocolate.jpg";


const products = [
  { id: 1, name: "Apple", price: 120, category: "Fruits", image: apple },
  { id: 2, name: "Banana", price: 60, category: "Fruits", image: banana },
  { id: 3, name: "Mango", price: 150, category: "Fruits", image: mango },

  { id: 4, name: "Tomato", price: 40, category: "Vegetables", image: tomato },
  { id: 5, name: "Potato", price: 35, category: "Vegetables", image: potato },
  { id: 6, name: "Onion", price: 50, category: "Vegetables", image: onion },

  { id: 7, name: "Chips", price: 30, category: "Snacks", image: chips },
  { id: 8, name: "Biscuits", price: 25, category: "Snacks", image: biscuits },
  { id: 9, name: "Cookies", price: 45, category: "Snacks", image: cookies },

  { id: 10, name: "Coke", price: 40, category: "Cool Drinks", image: coke },
  { id: 11, name: "Pepsi", price: 40, category: "Cool Drinks", image: pepsi },
  { id: 12, name: "Sprite", price: 40, category: "Cool Drinks", image: sprite },

  { id: 13, name: "Orange", price: 80, category: "Fruits", image: orange },
  { id: 14, name: "Grapes", price: 90, category: "Fruits", image: grapes },
  { id: 15, name: "Carrot", price: 45, category: "Vegetables", image: carrot },
  { id: 16, name: "Cabbage", price: 35, category: "Vegetables", image: cabbage },
  { id: 17, name: "Popcorn", price: 50, category: "Snacks", image: popcorn },
  { id: 18, name: "Chocolate", price: 60, category: "Snacks", image: chocolate }
];

const Products = () => {
  return (
    <>
      <Navbar />
      <div className="products-container">
        <div className="products-grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </>
  );
};

export default Products;
