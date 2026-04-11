import { useEffect, useState } from "react";
import { getUserOrders } from "../../services/orderApi";
import "../../styles/Order.css";

function Orders({ isLogged }) {
  const [orders, setOrders] = useState(null);

  if (!isLogged) {
    return null;
  }

  useEffect(() => {
    async function loadOrders() {
      if (!isLogged) return;

      try {
        const data = await getUserOrders();

        if (Array.isArray(data)) {
          setOrders(data);
        } else if (data && Array.isArray(data.orders)) {
          setOrders(data.orders);
        } else {
          setOrders([]);
        }
      } catch (err) {
        console.error("Failed to fetch orders:", err);
        setOrders([]);
      }
    }

    loadOrders();
  }, [isLogged]);

  return (
    <div className="orders-container">
      <h2 className="orders-title">My Orders</h2>

      {orders === null && (
        <p className="no-orders">Loading orders...</p>
      )}

      {orders !== null && orders.length === 0 && (
        <p className="no-orders">No orders available.</p>
      )}

      {orders !== null &&
        orders.map((order) => (
          <div className="order-card" key={order._id}>
            <div className="order-header">
              <span className="order-id">Order ID: {order._id}</span>
              <span className="order-date">
                {order.date || "Recent"}
              </span>
            </div>

            <div className="order-details">
              <p>Status: {order.status || "In Process"}</p>
              <p>Total Items: {order.totalItems}</p>

              <h4>Products</h4>

              {order.items &&
                order.items.map((item, i) => (
                  <p key={i}>
                    {item.name} × {item.qty} — ₹{item.price}
                  </p>
                ))}

              <p className="order-total">Total: ₹{order.total}</p>
            </div>
          </div>
        ))}
    </div>
  );
}

export default Orders;