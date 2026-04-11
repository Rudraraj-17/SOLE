import React, { useState } from "react";
import axios from "axios";
import "../../styles/AAddProduct.css";
import AdminNav from "../../components/layout/AdminNav";

function AddProduct() {
  const [previews, setPreviews] = useState([]);
  const [form, setForm] = useState({
    name: "",
    brand: "",
    type: "",
    gender: [],
    price: "",
    stock: "",
    description: "",
    images: [""],
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCheckbox = (e) => {
    const { value, checked } = e.target;

    if (checked) {
      setForm({ ...form, gender: [...form.gender, value] });
    } else {
      setForm({
        ...form,
        gender: form.gender.filter((g) => g !== value),
      });
    }
  };

  const handleImageChange = (index, value) => {
    const updated = [...form.images];
    updated[index] = value;
    setForm({ ...form, images: updated });
  };

  const addImageField = () => {
    setForm({ ...form, images: [...form.images, ""] });
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);

    setForm({ ...form, images: files });

    const previewUrls = files.map((file) => URL.createObjectURL(file));
    setPreviews(previewUrls);
  };

  const removeImage = (index) => {
    const updatedImages = [...form.images];
    updatedImages.splice(index, 1);

    const updatedPreviews = [...previews];
    updatedPreviews.splice(index, 1);

    setForm({ ...form, images: updatedImages });
    setPreviews(updatedPreviews);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      formData.append("name", form.name);
      formData.append("brand", form.brand);
      formData.append("type", form.type);
      formData.append("price", Number(form.price));
      formData.append("stock", Number(form.stock));
      formData.append("description", form.description);
      formData.append("launchDate", new Date().toISOString().split("T")[0]);
      formData.append("isLimited", false);
      formData.append("totalSales", 0);

      form.gender.forEach((g) => {
        formData.append("gender", g);
      });

      form.images.forEach((img) => {
        formData.append("images", img);
      });

      await axios.post("http://localhost:8000/api/products", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Product added successfully.");

      setForm({
        name: "",
        brand: "",
        type: "",
        gender: [],
        price: "",
        stock: "",
        description: "",
        images: [""],
      });
    } catch (err) {
      console.log("ADD ERROR:", err);
    }
  };

  return (
    <div style={{ display: "flex" }}>
      
      <AdminNav />

      <div className="add-product" style={{ flex: 1 }}>
      <h1>Add New Product</h1>

      <div className="form-container"><form onSubmit={handleSubmit} className="form-grid">
        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          type="text"
          name="brand"
          placeholder="Brand"
          value={form.brand}
          onChange={handleChange}
        />

        <select name="type" value={form.type} onChange={handleChange}>
          <option value="">Select Type</option>
          <option value="Sneakers">Sneakers</option>
          <option value="Running">Running</option>
          <option value="Casual">Casual</option>
        </select>

        <div className="checkbox-group"><span>Gender:</span>
          <label>
            <input type="checkbox" value="Men" onChange={handleCheckbox} /> Men
          </label>
          <label>
            <input type="checkbox" value="Women" onChange={handleCheckbox} /> Women
          </label>
        </div>

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
        />

        <input
          type="number"
          name="stock"
          placeholder="Stock"
          value={form.stock}
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
        />

        <div className="image-group">
          <label>Upload Images:</label>
          <input
            type="file"
            multiple
            onChange={handleImageUpload}
          />
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            {previews.map((src, index) => (
              <div key={index} style={{ position: "relative" }}>
                
                <img
                  src={src}
                  alt="preview"
                  style={{
                    width: "80px",
                    height: "80px",
                    objectFit: "cover",
                    borderRadius: "8px"
                  }}
                />

                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  style={{
                    position: "absolute",
                    top: "4px",
                    right: "4px",
                    background: "#ff3b3b",
                    color: "#fff",
                    border: "none",
                    borderRadius: "50%",
                    width: "22px",
                    height: "22px",
                    cursor: "pointer",
                    fontSize: "13px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.4)"
                  }}
                >
                  ×
                </button>

              </div>
            ))}
          </div>
        </div>

        <button type="submit" className="add-btn">Add Product</button>
      </form></div>
      </div>
    </div>
  );
}

export default AddProduct;