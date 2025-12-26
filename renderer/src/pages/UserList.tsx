import { useState, useMemo } from "react";
import { initialUsers, User } from "../data/users.data";
import "../styles/users.css";

export default function Users() {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [showActiveOnly, setShowActiveOnly] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // Optimization: Performance ke liye useMemo use kiya hai
  const activeUsers = useMemo(() => users.filter((u) => u.active), [users]);
  const displayedUsers = showActiveOnly ? activeUsers : users;

  const addUser = () => {
    if (!name || !email) return;
    setUsers([
      { id: Date.now(), name, email, active: true },
      ...users, // New user top par dikhega
    ]);
    setName("");
    setEmail("");
  };

  const toggleStatus = (id: number) => {
    setUsers(users.map((u) => u.id === id ? { ...u, active: !u.active } : u));
  };

  const deleteUser = (id: number) => {
    if(window.confirm("Are you sure?")) {
      setUsers(users.filter((u) => u.id !== id));
    }
  };

  return (
    <div className="dashboard-wrapper">
      <div className="users-container">
        <header className="header-section">
          <div>
            <h1>User Management</h1>
            <p className="subtitle">Manage your team members and their account status</p>
          </div>
          <div className="stats-cards">
            <div className="stat-card">
              <span className="stat-label">Total</span>
              <span className="stat-value">{users.length}</span>
            </div>
            <div 
              className={`stat-card clickable ${showActiveOnly ? 'active-filter' : ''}`} 
              onClick={() => setShowActiveOnly(!showActiveOnly)}
            >
              <span className="stat-label">Active</span>
              <span className="stat-value text-success">{activeUsers.length}</span>
            </div>
          </div>
        </header>

        <section className="add-user-card">
          <input
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button className="btn-primary" onClick={addUser}>Add Member</button>
        </section>

        <div className="table-responsive">
          <table className="modern-table">
            <thead>
              <tr>
                <th>User Info</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {displayedUsers.map((user) => (
                <tr key={user.id}>
                  <td>
                    <div className="user-info">
                      <div className="avatar">{user.name.charAt(0)}</div>
                      <div>
                        <div className="user-name">{user.name}</div>
                        <div className="user-email">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={`badge ${user.active ? "badge-success" : "badge-gray"}`}>
                      {user.active ? "● Active" : "○ Inactive"}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <button className="btn-outline" onClick={() => toggleStatus(user.id)}>
                      {user.active ? "Deactivate" : "Activate"}
                    </button>
                    <button className="btn-danger" onClick={() => deleteUser(user.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {displayedUsers.length === 0 && <div className="empty-state">No users found.</div>}
        </div>
      </div>
    </div>
  );
}