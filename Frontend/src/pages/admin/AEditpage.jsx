import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "../../styles/AAddProduct.css";
import AdminNav from "../../components/layout/AdminNav";

function AEditpage({ id: propId }) {
  const { id: paramId } = useParams();
  const id = propId || paramId;
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    brand: "",
    type: "",
    gender: [],
    price: "",
    stock: "",
    description: "",
    images: [],
  });

  const [previews, setPreviews] = useState([]);
  const [existingImages, setExistingImages] = useState([]);

  // 🔥 Fetch existing product
  useEffect(() => {
    console.log("Edit page loaded with id:", id);
    if (!id) return;

    axios
      .get(`http://localhost:8000/api/products/${id}`)
      .then((res) => {
        const data = res.data;

        setForm({
          name: data.name || "",
          brand: data.brand || "",
          type: data.type || "",
          gender: data.gender || [],
          price: data.price || "",
          stock: data.stock || "",
          description: data.description || "",
          images: [], // keep empty for new uploads
        });

        // existing image previews
        if (data.images) {
          setExistingImages(data.images); // 🔥 store original paths

          setPreviews(
            data.images.map((img) =>
              img.startsWith("/")
                ? `http://localhost:8000${img}`
                : `http://localhost:8000/uploads/${img}`
            )
          );
        }
      })
      .catch((err) => console.log(err));
  }, [id]);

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

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);

    setForm({ ...form, images: files });

    const previewUrls = files.map((file) => URL.createObjectURL(file));
    setPreviews(previewUrls);
  };

  const removeImage = (index) => {
    const updatedPreviews = [...previews];
    updatedPreviews.splice(index, 1);
    setPreviews(updatedPreviews);

    // also remove from existingImages if no new upload
    if (form.images.length === 0) {
      const updatedExisting = [...existingImages];
      updatedExisting.splice(index, 1);
      setExistingImages(updatedExisting);
    }
  };

  // 🔥 Update product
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

      form.gender.forEach((g) => formData.append("gender", g));

      // if new images uploaded
      if (form.images.length > 0) {
        form.images.forEach((img) => {
          formData.append("images", img);
        });
      } else {
        // keep existing images
        existingImages.forEach((img) => {
          formData.append("existingImages", img);
        });
      }

      await axios.put(
        `http://localhost:8000/api/products/${id}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Product updated successfully.");
      window.location.href = "/admin";
    } catch (err) {
      console.log("UPDATE ERROR:", err);
    }
  };

  return (
    <div style={{ display: "flex" }}>
      <AdminNav />

      <div className="add-product" style={{ flex: 1 }}>
        <h1>Edit Product</h1>

        <div className="form-container">
          <form onSubmit={handleSubmit} className="form-grid">
            <label>Product Name</label>
            <input
              type="text"
              name="name"
              placeholder="Product Name"
              value={form.name}
              onChange={handleChange}
            />

            <label>Brand</label>
            <input
              type="text"
              name="brand"
              placeholder="Brand"
              value={form.brand}
              onChange={handleChange}
            />

            <label>Type</label>
            <select name="type" value={form.type} onChange={handleChange}>
              <option value="">Select Type</option>
              <option value="Sneakers">Sneakers</option>
              <option value="Running">Running</option>
              <option value="Casual">Casual</option>
            </select>

            <label>Price</label>
            <input
              type="number"
              name="price"
              placeholder="Price"
              value={form.price}
              onChange={handleChange}
            />

            <label>Stock</label>
            <input
              type="number"
              name="stock"
              placeholder="Stock"
              value={form.stock}
              onChange={handleChange}
            />

            <label>Description</label>
            <textarea
              name="description"
              placeholder="Description"
              value={form.description}
              onChange={handleChange}
            />

            <div className="checkbox-group">
              <span>Gender:</span>
              <label>
                <input
                  type="checkbox"
                  value="Men"
                  checked={form.gender.includes("Men")}
                  onChange={handleCheckbox}
                />
                Men
              </label>
              <label>
                <input
                  type="checkbox"
                  value="Women"
                  checked={form.gender.includes("Women")}
                  onChange={handleCheckbox}
                />
                Women
              </label>
            </div>

            <div className="image-group">
              <label>Upload Images</label>
              <input type="file" multiple onChange={handleImageUpload} />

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
                        borderRadius: "8px",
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
                      }}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <button type="submit" className="add-btn">
              Update Product
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AEditpage;