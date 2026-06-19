import Search from "./Search"
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";


export default function Header(){
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const updateCartCount = () => {
      const cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
      const totalItems = cartItems.reduce((acc, item) => acc + item.qty, 0);
      setCartCount(totalItems);
    };

    updateCartCount();
    window.addEventListener("storage", updateCartCount);
    window.addEventListener("cart-updated", updateCartCount);

    return () => {
      window.removeEventListener("storage", updateCartCount);
      window.removeEventListener("cart-updated", updateCartCount);
    };
  }, []);

  return <nav className="navbar row">
       
        <div className="col-12 col-md-3">
          <Link to="/" className="navbar-brand">
            <img width="150px" src="/images/logo.png" />
          </Link>
        </div>

        <div className="col-12 col-md-6 mt-2 mt-md-0">
          <Search/>
        </div>

        <div className="col-12 col-md-3 mt-4 mt-md-0 text-center">
          <Link to="/cart" id="cart" className="ml-3">
            Cart
          </Link>
          <span className="ml-1" id="cart_count">
            {cartCount}
          </span>
        </div>
        
    </nav>
}
