import { useState, useEffect } from "react";

import Nav from "./components/layout/Nav";
import Footer from "./components/layout/Footer";

import Home from "./pages/user/Home";
import Shop from "./pages/user/Shop";
import ProductDetail from "./pages/user/ProductDetail";
import Cart from "./pages/user/Cart";
import Checkout from "./pages/user/Checkout";
import Orders from "./pages/user/Orders";
import Profile from "./pages/user/Profile";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import AdminLogin from "./pages/admin/AdminLogin";
import Admin from "./pages/admin/Admin";
import AEditpage from "./pages/admin/AEditpage";

import { getCurrentUser, logoutUser } from "./data/profile";

function App() {
  // ✅ Always start from Home
  const [activePage, setActivePage] = useState("Home");
  const [editId, setEditId] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [isLogged, setIsLogged] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);
  const [loggedUser, setLoggedUser] = useState(null);

  // ✅ Only restore user, NOT page
  useEffect(() => {
    getCurrentUser().then((data) => {
      if (data) {
        setLoggedUser(data);
        setIsLogged(true);
      } else {
        setLoggedUser(null);
        setIsLogged(false);
      }
      setAuthChecked(true);
    });
  }, []);

  const openProduct = (p) => {
    setSelectedProduct(p);
    setActivePage("Product");
    window.scrollTo(0, 0);
  };

  const addToCart = (product) => {
    const productWithId = {
      ...product,
      id: product.id || product._id || product.name + Date.now()
    };

    setCart((prev) => {
      const exist = prev.find((i) => i.id === productWithId.id);

      if (exist) {
        return prev.map((i) =>
          i.id === productWithId.id
            ? { ...i, qty: i.qty + 1 }
            : i
        );
      }

      return [...prev, { ...productWithId, qty: 1 }];
    });
  };

  const inc = (id) =>
    setCart((p) =>
      p.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i))
    );

  const dec = (id) =>
    setCart((p) =>
      p
        .map((i) => (i.id === id ? { ...i, qty: i.qty - 1 } : i))
        .filter((i) => i.qty > 0)
    );

  const remove = (id) =>
    setCart((p) => p.filter((i) => i.id !== id));

  const placeOrder = () => {
    alert("✅ Order Placed Successfully!");
    setCart([]);
    setActivePage("Home");
  };

  // 🔥 FINAL WORKING LOGOUT
  const handleLogout = async () => {
    try { await logoutUser(); } catch (e) {}

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setIsLogged(false);
    setLoggedUser(null);
    setActivePage("Home");
  };

  return (
    <>
      {activePage !== "Admin" && activePage !== "Edit" && (
        <Nav
          active={activePage}
          onChange={setActivePage}
          isLogged={isLogged}
          user={loggedUser}
        />
      )}

      {activePage === "Home" && <Home />}

      {activePage === "Shop" && (
        <Shop onSelect={openProduct} onAddToCart={addToCart} />
      )}

      {activePage === "Product" && selectedProduct && (
        <ProductDetail
          product={selectedProduct}
          onAddToCart={addToCart}
          onBack={() => setActivePage("Shop")}
        />
      )}

      {activePage === "Cart" && (
        <Cart
          cart={cart}
          onIncrease={inc}
          onDecrease={dec}
          onRemove={remove}
          onCheckout={() => setActivePage("Checkout")}
        />
      )}

      {activePage === "Checkout" && (
        <Checkout cart={cart} onPlaceOrder={placeOrder} isLogged={isLogged} />
      )}

      {activePage === "Orders" && authChecked && (
        <Orders isLogged={isLogged} />
      )}

      {activePage === "Profile" &&
        (isLogged ? (
          <Profile user={loggedUser} onLogout={handleLogout} />
        ) : (
          <Login
            onLoginSuccess={(user) => {
              setLoggedUser(user);
              setIsLogged(true);

              if (user.role === "admin") {
                setActivePage("Admin");
              } else {
                setActivePage("Profile");
              }
            }}
            onSwitchRegister={() => setActivePage("Register")}
          />
        ))}

      {activePage === "Login" && (
        <Login
          onLoginSuccess={(user) => {
            setLoggedUser(user);
            setIsLogged(true);

            if (user.role === "admin") {
              setActivePage("Admin");
            } else {
              setActivePage("Profile");
            }
          }}
          onSwitchRegister={() => setActivePage("Register")}
        />
      )}

      {activePage === "Register" && (
        <Register
          onRegisterSuccess={() => setActivePage("Login")}
          onSwitchLogin={() => setActivePage("Login")}
        />
      )}

      {activePage === "AdminLogin" && (
        <AdminLogin onSuccess={() => setActivePage("Admin")} />
      )}

      {activePage === "Admin" && (
        isLogged && loggedUser?.role === "admin" ? (
          <Admin
            setActivePage={setActivePage}
            setEditId={setEditId}
            onLogout={handleLogout}
          />
        ) : (
          <Login
            onLoginSuccess={(user) => {
              setLoggedUser(user);
              setIsLogged(true);
              setActivePage(user.role === "admin" ? "Admin" : "Profile");
            }}
            onSwitchRegister={() => setActivePage("Register")}
          />
        )
      )}

      {activePage === "Edit" && <AEditpage id={editId} />}

      {activePage !== "Login" &&
        activePage !== "Register" &&
        activePage !== "Admin" &&
        activePage !== "AdminLogin" && <Footer />}
    </>
  );
}

export default App;
