import React from "react";
import { motion } from "framer-motion";

export default function IssueBook() {
  return (
    <div className="container py-5 d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
      <motion.div
        className="card p-4 shadow-lg border-0"
        style={{ maxWidth: "420px", width: "100%" }}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h3 className="text-center mb-4 fw-bold">📘 Issue Book</h3>
        <form>
          <div className="mb-3">
            <label className="form-label">Student ID</label>
            <input className="form-control" placeholder="Enter Student ID" required />
          </div>
          <div className="mb-3">
            <label className="form-label">Book ID</label>
            <input className="form-control" placeholder="Enter Book ID" required />
          </div>
          <div className="mb-3">
            <label className="form-label">Issue Date</label>
            <input type="date" className="form-control" required />
          </div>
          <button className="btn btn-gradient w-100">Issue</button>
        </form>
      </motion.div>
    </div>
  );
}
