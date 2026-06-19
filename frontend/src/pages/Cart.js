import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const savedCartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
    setCartItems(savedCartItems);
  }, []);

  const deleteCartItem = (productId) => {
    const updatedCartItems = cartItems.filter(
      (item) => item.product._id !== productId
    );

    setCartItems(updatedCartItems);
    localStorage.setItem("cartItems", JSON.stringify(updatedCartItems));
    window.dispatchEvent(new Event("cart-updated"));
  };

  const updateCartItemQty = (productId, change) => {
    const updatedCartItems = cartItems.map((item) => {
      if (item.product._id !== productId) {
        return item;
      }

      const updatedQty = item.qty + change;

      if (updatedQty < 1) {
        return item;
      }

      return {
        ...item,
        qty: Math.min(updatedQty, item.product.stock),
      };
    });

    setCartItems(updatedCartItems);
    localStorage.setItem("cartItems", JSON.stringify(updatedCartItems));
    window.dispatchEvent(new Event("cart-updated"));
  };

  const totalAmount = cartItems
    .reduce((acc, item) => acc + item.product.price * item.qty, 0)
    .toFixed(2);

  const placeOrderHandler = async () => {
    if (!cartItems.length) {
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(process.env.REACT_APP_API_URL + "/order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ cartItems }),
      });

      const data = await response.json();

      if (data.success) {
        setCartItems([]);
        localStorage.removeItem("cartItems");
        window.dispatchEvent(new Event("cart-updated"));
        setMessage("Order placed successfully");
      } else {
        setMessage(data.message || "Unable to place order");
      }
    } catch (error) {
      setMessage("Unable to place order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container container-fluid">
      <h2 className="mt-5">{cartItems.length} Items in Cart</h2>
      {message && <p className="mt-3">{message}</p>}

      {cartItems.length === 0 ? (
        <h4 className="mt-4">Your Cart is Empty</h4>
      ) : (
        <div className="row d-flex justify-content-between">
          <div className="col-12 col-lg-8">
            {cartItems.map((item) => (
              <div className="cart-item" key={item.product._id}>
                <div className="row">
                  <div className="col-4 col-lg-3">
                    <img
                      src={item.product.images[0].image}
                      alt={item.product.name}
                      height="90"
                      width="115"
                    />
                  </div>

                  <div className="col-5 col-lg-3">
                    <Link to={"/product/" + item.product._id}>
                      {item.product.name}
                    </Link>
                  </div>

                  <div className="col-4 col-lg-2 mt-4 mt-lg-0">
                    <p id="card_item_price">${item.product.price}</p>
                  </div>

                  <div className="col-4 col-lg-2 mt-4 mt-lg-0">
                    <div className="stockCounter">
                      <span
                        className="btn btn-danger minus"
                        onClick={() => updateCartItemQty(item.product._id, -1)}
                      >
                        -
                      </span>

                      <input
                        type="number"
                        className="form-control count"
                        value={item.qty}
                        readOnly
                      />

                      <span
                        className="btn btn-primary plus"
                        onClick={() => updateCartItemQty(item.product._id, 1)}
                      >
                        +
                      </span>
                    </div>
                  </div>

                  <div className="col-4 col-lg-1 mt-4 mt-lg-0">
                    <button
                      id="delete_cart_item"
                      onClick={() => deleteCartItem(item.product._id)}
                    >
                      <i className="fa fa-trash"></i>
                    </button>
                  </div>
                </div>
                <hr />
              </div>
            ))}
          </div>

          <div className="col-12 col-lg-3 my-4">
            <div id="order_summary">
              <h4>Order Summary</h4>
              <hr />
              <p>
                Subtotal: <span className="order-summary-values">{totalAmount}</span>
              </p>
              <p>
                Total Items:{" "}
                <span className="order-summary-values">
                  {cartItems.reduce((acc, item) => acc + item.qty, 0)}
                </span>
              </p>

              <hr />
              <p>
                Total: <span className="order-summary-values">${totalAmount}</span>
              </p>

              <button
                id="checkout_btn"
                className="btn btn-primary btn-block"
                onClick={placeOrderHandler}
                disabled={loading}
              >
                {loading ? "Placing Order..." : "Check Out"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
