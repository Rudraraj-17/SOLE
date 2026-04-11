import React, { useState } from "react";

import AdminNav from "../../components/layout/AdminNav";
import Dashboard from "./Dashboard";
import ProductList from "./ProductList";
import AddProduct from "./AddProduct";
import Orders from "./Orders";
import Users from "./Users";

function Admin({ setActivePage, setEditId, onLogout }) {
  const [page, setPage] = useState("dashboard");

  // 🔹 Render selected admin page
  const renderPage = () => {
    switch (page) {
      case "dashboard":
        return <Dashboard setPage={setPage} onLogout={onLogout} />;
      case "products":
        return <ProductList setActivePage={setActivePage} setEditId={setEditId} />;
      case "add":
        return <AddProduct />;
      case "orders":
        return <Orders />;
      case "users":
        return <Users />;
      default:
        return <Dashboard setPage={setPage} onLogout={onLogout} />;
    }
  };

  return (
    <div className="admin-container">
      <main className="admin-content">
        {renderPage()}
      </main>

      <AdminNav page={page} setPage={setPage} />
    </div>
  );
}

export default Admin;