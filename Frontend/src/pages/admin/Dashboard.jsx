import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import AdminNav from "../../components/layout/AdminNav";
import "../../styles/ADashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    products: 0,
    orders: 0,
    users: 0,
    revenue: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const productsRes = await axios.get("http://localhost:8000/api/products");
        const ordersRes = await axios.get("http://localhost:8000/api/orders/admin");

        const products = productsRes.data.length;
        const orders = ordersRes.data.length;

        const revenue = ordersRes.data.reduce(
          (sum, order) => sum + (order.total || 0),
          0
        );

        setStats({
          products,
          orders,
          users: 0, // optional if no API yet
          revenue,
        });
      } catch (err) {
        console.log("DASHBOARD ERROR:", err);
      }
    };

    fetchStats();
  }, []);

  const handleLogout = () => {
    try {
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      // 🔥 force reset app state
      window.location.href = "/";
    } catch (err) {
      console.log("Logout error:", err);
    }
  };

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>
      <p className="subtitle">Overview and management of store operations</p>

      <button
        className="logout-btn"
        onClick={handleLogout}
        style={{
          marginTop: "15px",
          padding: "10px 20px",
          background: "#ff4d4f",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: "bold",
          zIndex: 9999,
          position: "relative",
        }}
      >
        Logout
      </button>

      {/* Stats Section */}
      <div className="stats">
        <div className="stat-card">
          <h3>Total Products</h3>
          <p>{stats.products}</p>
        </div>

        <div className="stat-card">
          <h3>Total Orders</h3>
          <p>{stats.orders}</p>
        </div>

        <div className="stat-card">
          <h3>Total Users</h3>
          <p>{stats.users}</p>
        </div>

        <div className="stat-card">
          <h3>Revenue</h3>
          <p>₹{stats.revenue}</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="dashboard-cards">

        <div className="card" onClick={() => navigate("/admin/products")}>
          <h2>Manage Products</h2>
          <p>Add, edit and delete products</p>
        </div>

        <div className="card" onClick={() => navigate("/admin/orders")}>
          <h2>Manage Orders</h2>
          <p>Track and update orders</p>
        </div>

        <div className="card" onClick={() => navigate("/admin/users")}>
          <h2>Manage Users</h2>
          <p>View and control users</p>
        </div>

        <div className="card" onClick={() => navigate("/admin/add-product")}>
          <h2>Add Product</h2>
          <p>Quickly add new product</p>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;
