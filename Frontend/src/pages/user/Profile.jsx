import { useState, useEffect } from "react"
import "../../styles/profile.css"

export default function Profile({ onLogout, user }) {
  if (!user) {
    window.location.href = "/login";
    return null;
  }
  const [editPersonal, setEditPersonal] = useState(false)
  const [editAddress, setEditAddress] = useState(false)

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")

  // Update state when user changes (fix for refresh issue)
  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setEmail(user.email || "");
      setPhone(user.phone || "");
      setAddr1(user.address1 || "");
      setAddr2(user.address2 || "");
    }
  }, [user]);

  const [addr1, setAddr1] = useState("")
  const [addr2, setAddr2] = useState("")

  return (
    <main className="profile">
      <div className="profile-container">

      {/* HERO */}
      <section className="profile-hero">

        <div className="profile-img-wrap">
          <img
            src="https://i.pravatar.cc/300"
            alt="profile"
            className="profile-img"
          />
        </div>

        <div className="profile-hero-right">
          <h2 className="hello">Welcome</h2>
          <h1 className="username">{name}</h1>
          <p className="member">Premium Member</p>
        </div>

      </section>


      {/* DETAILS GRID */}
      <section className="profile-grid">

        {/* PERSONAL */}
        <div className="profile-card">
          <h3>Personal Details</h3>

          {
            editPersonal ? (
              <>
                <input className="profile-input" value={name} onChange={(e)=>setName(e.target.value)} />
                <input className="profile-input" value={email} onChange={(e)=>setEmail(e.target.value)} />
                <input className="profile-input" value={phone} onChange={(e)=>setPhone(e.target.value)} />

                <button className="profile-btn" onClick={()=>setEditPersonal(false)}>Save</button>
              </>
            ) : (
              <>
                <p><span>Name:</span> {name}</p>
                <p><span>Email:</span> {email}</p>
                <p><span>Phone:</span> {phone}</p>

                <button className="profile-btn" onClick={()=>setEditPersonal(true)}>Edit</button>
              </>
            )
          }
        </div>


        {/* ADDRESS */}
        <div className="profile-card">
          <h3>Address</h3>

          {
            editAddress ? (
              <>
                <input className="profile-input" value={addr1} onChange={(e)=>setAddr1(e.target.value)} />
                <input className="profile-input" value={addr2} onChange={(e)=>setAddr2(e.target.value)} />

                <button className="profile-btn" onClick={()=>setEditAddress(false)}>Save</button>
              </>
            ) : (
              <>
                <p>{addr1}</p>
                <p>{addr2}</p>

                <button className="profile-btn" onClick={()=>setEditAddress(true)}>Edit</button>
              </>
            )
          }
        </div>


        {/* ORDERS */}
        <div className="profile-card">
          <h3>Recent Orders</h3>

          <div className="orders-list">
            <p>Nike Air Force 1 — Delivered</p>
            <p>Adidas Ultraboost — In Process</p>
          </div>
        </div>


        {/* MEMBERSHIP */}
        <div className="profile-card">
          <h3>Membership</h3>

          <div className="loyalty-box">
            <p>Status: Premium</p>
            <p>Points: 4200</p>
          </div>
        </div>


        {/* SETTINGS */}
        <div className="profile-card">
          <h3>Account</h3>

          <div className="settings-list">
            <p>Change Password</p>
            <p>Notification Settings</p>
          </div>
          <button
            type="button"
            className="logout"
            style={{ position: "relative", zIndex: 9999, pointerEvents: "auto" }}
            onClick={async () => {
              try {
                await fetch("http://localhost:8000/api/users/logout", {
                  method: "POST",
                  credentials: "include"
                });

                if (onLogout) onLogout();
                localStorage.removeItem("user");

                window.location.href = "/";
              } catch (err) {
                console.error("Logout error:", err);
              }
            }}
          >
            Logout
          </button>
        </div>

      </section>

      </div>
    </main>
  )
}