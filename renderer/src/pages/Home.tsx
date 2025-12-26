import { useState } from "react";
import "../styles/home.css";
import { clearSession } from "../utils/auth";
import Users from "./UserList";
import Dashboard from "./Dashboard";

type Tab = "dashboard" | "users" | "settings";

export default function Home({ onLogout }: { onLogout: () => void }) {
  const [activeTab, setActiveTab] = useState<Tab>("dashboard");

  const logout = () => {
    clearSession();
    onLogout();
  };

  return (
    <div className="home-container">
      {/* Header */}
      <div className="home-header">
        <h3>Desktop App</h3>
        <button onClick={logout}>Logout</button>
      </div>

      {/* Body */}
      <div className="home-body">
        {/* Sidebar */}
        <div className="sidebar">
          <div
            className={activeTab === "dashboard" ? "active-tab" : ""}
            onClick={() => setActiveTab("dashboard")}
          >
            Dashboard
          </div>

          <div
            className={activeTab === "users" ? "active-tab" : ""}
            onClick={() => setActiveTab("users")}
          >
            Users
          </div>

          <div
            className={activeTab === "settings" ? "active-tab" : ""}
            onClick={() => setActiveTab("settings")}
          >
            Settings
          </div>
        </div>

        {/* Content */}
        <div className="main-content">
          {activeTab === "dashboard" && (
            <Dashboard/>
          )}

          {activeTab === "users" && <Users />}

          {activeTab === "settings" && (
            <>
              <h2>Settings</h2>
              <p>Settings screen coming soon.</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
