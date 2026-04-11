import React, { useState, useEffect } from "react";
import "../../styles/AEditProduct.css";
import axios from "axios";
import AdminNav from "../../components/layout/AdminNav";
import { useParams, useNavigate } from "react-router-dom";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState({
    name: "",
    price: "",
    description: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setError("");
        const res = await axios.get(`http://localhost:8000/api/products/${id}`);
        setData(res.data);
      } catch (err) {
        console.log(err);
        setError("Failed to load product.");
      }
    };
    fetchProduct();
  }, [id]);

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!data.name || !data.price) {
      setError("Name and price are required.");
      return;
    }

    try {
      setLoading(true);
      const payload = {
        ...data,
        price: Number(data.price)
      };

      await axios.put(`http://localhost:8000/api/products/${id}`, payload);

      setSuccess("Product updated successfully.");
      setTimeout(() => navigate("/admin/products"), 800);
    } catch (err) {
      console.log(err);
      setError("Update failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: "flex" }}>
      
      <AdminNav />

      <div className="edit-product" style={{ flex: 1 }}>
        <h2>Edit Product</h2>

        <form onSubmit={handleUpdate} className="form-grid">
          <label>Product Name</label>
          <input
            type="text"
            name="name"
            value={data.name}
            onChange={handleChange}
            placeholder="Product Name"
            required
          />

          <label>Price</label>
          <input
            type="number"
            name="price"
            value={data.price}
            onChange={handleChange}
            placeholder="Price"
            min="0"
            required
          />

          <label>Description</label>
          <textarea
            name="description"
            value={data.description}
            onChange={handleChange}
            placeholder="Description"
          />

          {error && <p className="form-error">{error}</p>}
          {success && <p className="form-success">{success}</p>}

          <button type="submit" disabled={loading}>
            {loading ? "Updating..." : "Update Product"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditProduct;