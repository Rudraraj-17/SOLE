import React, { useEffect, useState } from "react";
import "../../styles/AUsers.css";
import axios from "axios";
import AdminNav from "../../components/layout/AdminNav";

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await axios.get(
        "http://localhost:8000/api/users/admin",
        {
          withCredentials: true,
        }
      );
      console.log("👥 Users API Response:", res.data);
      setUsers(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.log(err);
      setError("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div style={{ display: "flex" }}>
      
      <AdminNav />

      <div className="users-page" style={{ flex: 1 }}>
      <h2>Users</h2>
      <button onClick={fetchUsers} style={{ marginBottom: "10px" }}>
        🔄 Refresh
      </button>

      {loading && <p>Loading users...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>

        <tbody>
          {(!users || users.length === 0) ? (
            <tr>
              <td colSpan="2">No users found</td>
            </tr>
          ) : users.map((u) => (
            <tr key={u._id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
  );
}

export default Users;