import "../../styles/shop.css";
import { useState, useEffect } from "react";

const BASE_URL = "http://localhost:8000";

function Shop({ onAddToCart, onSelect, cart }) {

  const [category, setCategory] = useState([]);
  const [brand, setBrand] = useState([]);
  const [priceRange, setPriceRange] = useState([]);
  const [gender, setGender] = useState([]);

  const [products, setProducts] = useState([]);

  // ✅ FETCH PRODUCTS
  useEffect(() => {
    const loadProducts = async () => {
      try {
        const res = await fetch(`${BASE_URL}/api/products`, {
          credentials: "include",
          headers: {
            "Accept": "application/json"
          }
        });

        const contentType = res.headers.get("content-type") || "";

        if (!res.ok) {
          const text = await res.text();
          throw new Error("Server error: " + text);
        }

        if (!contentType.includes("application/json")) {
          const text = await res.text();
          throw new Error("Expected JSON, got: " + text.slice(0, 100));
        }

        const data = await res.json();
        console.log("PRODUCTS:", data);
        setProducts(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("FETCH ERROR:", err.message);
      }
    };

    loadProducts();
  }, []);

  // ✅ SAFE IMAGE URL
  const getImage = (product) => {
    if (!product || !product.images || product.images.length === 0) {
      return `${BASE_URL}/products/placeholder.jpg`;
    }

    // 🔥 SAME LOGIC AS ADMIN PANEL
    return `${BASE_URL}/uploads/${product.images[0]}`;
  };

  // 🔥 GET CURRENT CART QTY
  const getCartQty = (productId) => {
    if (!cart) return 0;
    const item = cart.find(i => i._id === productId);
    return item ? item.qty : 0;
  };

  // ✅ FILTER LOGIC
  const handleCheckbox = (value, state, setState) => {
    if (state.includes(value)) {
      setState(state.filter(v => v !== value));
    } else {
      setState([...state, value]);
    }
  };

  const filteredProducts = products.filter(p => {

    const categoryMatch =
      category.length === 0 || category.includes(p.type);

    const brandMatch =
      brand.length === 0 || brand.includes(p.brand);

    const genderMatch =
      gender.length === 0 ||
      gender.some(g => Array.isArray(p.gender) && p.gender.includes(g));

    const priceMatch =
      priceRange.length === 0 ||
      priceRange.some(range => {
        if (range === "UNDER10") return p.price < 10000;
        if (range === "10TO15") return p.price <= 15000;
        if (range === "ABOVE15") return p.price > 15000;
        return true;
      });

    return categoryMatch && brandMatch && genderMatch && priceMatch;
  });

  // 🔥 Improved unique function for filter options
  const unique = (arr) => {
    const seen = new Map();

    arr.forEach(item => {
      if (!item) return;

      const clean = item.trim();
      const key = clean.toLowerCase();

      if (!seen.has(key)) {
        // 🔥 Normalize display (Nike, Adidas)
        const formatted =
          clean.charAt(0).toUpperCase() + clean.slice(1).toLowerCase();

        seen.set(key, formatted);
      }
    });

    return Array.from(seen.values()).sort();
  };

  // 🔥 DYNAMIC FILTER OPTIONS using improved unique
  const categoriesList = unique(products.map(p => p.type));
  const brandsList = unique(products.map(p => p.brand));
  const gendersList = unique(
    products.flatMap(p => Array.isArray(p.gender) ? p.gender : [])
  );

  return (
    <section className="shop-wrapper">

      <div className="shop-layout">

        {/* FILTER */}
        <aside className="shop-filters">
          <h3>Filters</h3>

          <div className="filter-group">
            <p className="filter-title">Category</p>
            {categoriesList.map(c => (
              <label key={c}>
                <input
                  type="checkbox"
                  onChange={() => handleCheckbox(c, category, setCategory)}
                /> {c}
              </label>
            ))}
          </div>

          <div className="filter-group">
            <p className="filter-title">Brand</p>
            {brandsList.map(b => (
              <label key={b}>
                <input
                  type="checkbox"
                  onChange={() => handleCheckbox(b, brand, setBrand)}
                /> {b}
              </label>
            ))}
          </div>

          <div className="filter-group">
            <p className="filter-title">Gender</p>
            {gendersList.map(g => (
              <label key={g}>
                <input
                  type="checkbox"
                  onChange={() => handleCheckbox(g, gender, setGender)}
                /> {g}
              </label>
            ))}
          </div>

          <div className="filter-group">
            <p className="filter-title">Price</p>
            <label>
              <input
                type="checkbox"
                onChange={() => handleCheckbox("UNDER10", priceRange, setPriceRange)}
              /> Under ₹10k
            </label>
            <label>
              <input
                type="checkbox"
                onChange={() => handleCheckbox("10TO15", priceRange, setPriceRange)}
              /> ₹10k – ₹15k
            </label>
            <label>
              <input
                type="checkbox"
                onChange={() => handleCheckbox("ABOVE15", priceRange, setPriceRange)}
              /> Above ₹15k
            </label>
          </div>
        </aside>

        {/* PRODUCTS */}
        <div className="product-grid">

          {filteredProducts.map(product => (

            <div
              className="product-card fade-item"
              key={product._id}
              onClick={() => onSelect(product)}
            >

              <div className="product-image">
                <img
                  src={getImage(product)}
                  alt={product.name}
                  className="real-img"
                />
              </div>

              <div className="product-data">
                <h3>{product.name}</h3>
                <p className="brand-text">{product.brand}</p>

                <div className="price">₹{product.price}</div>

                <div className={product.stock > 0 ? "in-stock" : "out-stock"}>
                  {product.stock > 0
                    ? `In Stock (${product.stock})`
                    : "Out of Stock"}
                </div>

                <button
                  onClick={(e)=>{
                    e.preventDefault();
                    e.stopPropagation();

                    if (product.stock === 0) {
                      alert("Out of stock");
                      return;
                    }

                    const currentQty = getCartQty(product._id);

                    if (currentQty >= product.stock) {
                      alert(`Only ${product.stock} available`);
                      return;
                    }

                    onAddToCart({
                      _id: product._id,
                      name: product.name,
                      price: product.price,
                      image: getImage(product),
                      stock: product.stock,
                      qty: 1
                    });
                  }}
                  disabled={product.stock === 0}
                >
                  {product.stock > 0 ? "Add to Cart" : "Out of Stock"}
                </button>
              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Shop;