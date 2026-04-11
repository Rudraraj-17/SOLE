import React, { useEffect, useState } from "react";
import "../../styles/AOrders.css";
import axios from "axios";
import AdminNav from "../../components/layout/AdminNav";

function Orders() {
  const [orders, setOrders] = useState([]);

  const updateStatus = async (id, status) => {
    try {
      await axios.put(
        `http://localhost:8000/api/orders/${id}/status`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      fetchOrders();
    } catch (err) {
      console.log(err);
    }
  };

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:8000/api/orders/admin", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setOrders(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div style={{ display: "flex" }}>
      
      <AdminNav />

      <div className="orders-page" style={{ flex: 1 }}>
        <h2>Orders</h2>

        <table>
          <thead>
            <tr>
              <th>User</th>
              <th>Products</th>
              <th>Total</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order, index) => (
              <tr key={index}>
                <td>{order.name || order.email || "N/A"}</td>

                <td>
                  {order.items?.map((item, i) => (
                    <div key={i}>
                      {item.name || "Product"} × {item.qty}
                    </div>
                  ))}
                </td>

                <td>₹{order.total || order.totalItems || 0}</td>

                <td>
                  <span style={{ 
                    color: order.status === "Delivered" ? "green" : 
                           order.status === "Processing" ? "orange" : "red"
                  }}>
                    {order.status}
                  </span>
                </td>

                <td>
                  {order.status !== "Out for Delivery" && (
                    <button
                      onClick={() => updateStatus(order._id, "Out for Delivery")}
                      style={{ marginRight: "8px" }}
                    >
                      Out for Delivery
                    </button>
                  )}

                  {order.status !== "Delivered" && (
                    <button
                      onClick={() => updateStatus(order._id, "Delivered")}
                    >
                      Mark Delivered
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Orders;
