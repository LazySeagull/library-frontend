import React from "react";

export default function AdminDashboard() {
  return (
    <div className="container mt-5">
      <h2 className="text-center">Admin Dashboard</h2>
      <ul className="list-group mt-3">
        <li className="list-group-item">📚 Manage Books</li>
        <li className="list-group-item">👥 Manage Users</li>
        <li className="list-group-item">📈 View Reports</li>
      </ul>
    </div>
  );
}
