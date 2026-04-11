import React, { useEffect, useState } from "react";
import "../../styles/AProductList.css";
import axios from "axios";
import AdminNav from "../../components/layout/AdminNav";

function ProductList({ setActivePage, setEditId }) {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/products");
      setProducts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8000/api/products/${id}`);
      fetchProducts();
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div style={{ display: "flex" }}>
      
      <AdminNav />

      <div className="product-list" style={{ flex: 1 }}>
      <h2>Product List</h2>

      <table>
        <thead>
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.map((p) => (
            <tr key={p._id}>
              <td>
                {p.images && p.images.length > 0 ? (
                  <img
                    src={`http://localhost:8000/uploads/${p.images[0]}`}
                    alt={p.name}
                    style={{ width: "60px", height: "60px", objectFit: "cover", borderRadius: "8px" }}
                  />
                ) : (
                  "No Image"
                )}
              </td>
              <td>{p.name}</td>
              <td>₹{p.price}</td>
              <td>
                <button
                  onClick={() => {
                    setEditId(p._id);
                    setActivePage("Edit");
                  }}
                  style={{ marginRight: "8px" }}
                >
                  ✏️ Edit
                </button>
                <button onClick={() => handleDelete(p._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
  );
}

export default ProductList;