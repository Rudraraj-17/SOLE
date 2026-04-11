import "../../styles/cart.css";

function Cart({ cart, onIncrease, onDecrease, onCheckout }) {
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const totalItems = cart.reduce(
    (sum, item) => sum + item.qty,
    0
  );

  // Premium delivery rule
  // 3 or more items → Free delivery
  // Less than 3 items → ₹349 delivery charge
  const deliveryCharge =
    totalItems === 0 ? 0 : totalItems >= 3 ? 0 : 349;

  const total = subtotal + deliveryCharge;

  return (
    <>
      

      {/* CART */}
      <section className="cart-wrapper">
        <h2 className="cart-title">YOUR CART</h2>

        <div className="cart-grid">
          {/* LEFT : ITEMS */}
          <div>
            {cart.length === 0 && (
              <p style={{ opacity: 0.6, letterSpacing: "2px" }}>
                Your cart is empty
              </p>
            )}

            {cart.map((item, index) => (
              <div className="cart-item" key={item._id || index}>
                <div className="item-info">
                  {/* Product Image */}
                  <div className="item-img">
                    {item.image || item.images ? (
                      <img
                        src={
                          item.image ||
                          (item.images && item.images.length > 0
                            ? `http://localhost:8000/uploads/${item.images[0]}`
                            : "")
                        }
                        alt={item.name}
                        style={{ width: "100%", height: "100%", objectFit: "contain" }}
                      />
                    ) : (
                      <div style={{ opacity: 0.5 }}>No Image</div>
                    )}
                  </div>

                  <div>
                    <div className="item-name">{item.name}</div>
                    <div className="item-price">₹{item.price}</div>
                  </div>
                </div>

                {/* QTY CONTROLS */}
                <div className="qty">
                  <button onClick={() => onDecrease(item._id)}>-</button>
                  <span>{item.qty}</span>
                  <button
                    onClick={() => {
                      if (item.qty >= item.stock) {
                        alert(`Only ${item.stock} items available in stock.`);
                        return;
                      }
                      onIncrease(item._id);
                    }}
                  >
                    +
                  </button>
                </div>
                {item.qty > item.stock && (
                  <p style={{ color: "#ff4d4f", fontSize: "12px", marginTop: "5px" }}>
                    Only {item.stock} available
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* RIGHT : SUMMARY */}
          <div className="summary">
            <h3>SUMMARY</h3>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>

            <div className="summary-row">
              <span>Delivery</span>
              <span>
                {deliveryCharge === 0 ? "Free" : `₹${deliveryCharge}`}
              </span>
            </div>

            <div className="summary-row total">
              <span>Total</span>
              <span>₹{total}</span>
            </div>

            <p className="reservation-note">
              Limited items reserved for you
            </p>

            <button
              className="checkout"
              disabled={cart.length === 0}
              onClick={() => {
                const invalidItem = cart.find(
                  (item) => item.qty > item.stock
                );

                if (invalidItem) {
                  alert(
                    `${invalidItem.name} exceeds available stock. Only ${invalidItem.stock} available.`
                  );
                  return;
                }

                onCheckout();
              }}
            >
              CHECKOUT
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

export default Cart;