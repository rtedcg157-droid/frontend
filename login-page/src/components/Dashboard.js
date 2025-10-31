import React from "react";
import "./Dashboard.css"


function Dashboard({ onLogout }) {
  const userId = localStorage.getItem("userId") || "User";

  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-nav">
        <h2 className="dashboard-title">Dashboard</h2>
        <button className="logout-btn" onClick={onLogout}>
          Logout
        </button>
      </div>

      <div className="dashboard-main">
        <h3>Welcome, <strong>{userId}</strong>!</h3>
        <p>This is your dashboard content.</p>

        <div className="dashboard-box">
          <p>No data saved yet.</p>
        </div>
      </div>
      <footer className="dashboard-footer">
        <p>© 2025 INEXTRIX. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Dashboard;