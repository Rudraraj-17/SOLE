import "../../styles/checkout.css";
import { useState, useEffect } from "react";

function Checkout({ cart = [], onPlaceOrder, user }) {
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [address, setAddress] = useState(user?.address1 || "");
  const [loggedUser, setLoggedUser] = useState(user || null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    // first priority → prop user
    if (user) {
      setLoggedUser(user);
      setName(user.name || "");
      setEmail(user.email || "");
      setPhone(user.phone || "");
      setAddress(user.address1 || "");
      return;
    }

    // second priority → localStorage
    const stored = localStorage.getItem("currentUser");
    if (stored) {
      const parsedUser = JSON.parse(stored);
      setLoggedUser(parsedUser);
      setName(parsedUser.name || "");
      setEmail(parsedUser.email || "");
      setPhone(parsedUser.phone || "");
      setAddress(parsedUser.address1 || "");
    }
  }, [user]);

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const invalidItem = cart.find(item => item.qty > item.stock);

    if (invalidItem) {
      setError(`${invalidItem.name} exceeds available stock. Only ${invalidItem.stock} available.`);
      return;
    }

    console.log("ORDER ITEMS:", cart);

    const order = {
      name,
      email,
      phone,
      address,
      items: cart,
      totalItems,
      total: totalPrice
    };

    try {
      setLoading(true);

      const res = await fetch("http://localhost:8000/api/orders", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(order)
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Order failed");
      }

      setSuccess("Order placed successfully.");

      if (onPlaceOrder) onPlaceOrder(data);

    } catch (err) {
      console.error("Order failed:", err);
      setError(err.message || "Failed to place order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="checkout-wrapper">
      <h2 className="checkout-title">Checkout</h2>

      <div className="checkout-grid">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <h3>SHIPPING DETAILS</h3>

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            readOnly={!!loggedUser}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            readOnly={!!loggedUser}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />

          <textarea
            placeholder="Delivery Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />

          {error && <p className="form-error">{error}</p>}
          {success && <p className="form-success">{success}</p>}

          <button type="submit" className="place-order" disabled={loading}>
            {loading ? "Placing Order..." : "Place Order"}
          </button>
        </form>

        <div className="checkout-summary">
          <h3>ORDER SUMMARY</h3>

          <div className="summary-row">
            <span>Total Items</span>
            <span>{totalItems}</span>
          </div>

          <div className="summary-row summary-total">
            <span>Total</span>
            <span>₹{totalPrice}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Checkout;