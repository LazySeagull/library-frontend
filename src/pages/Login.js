import React from "react";
import { motion } from "framer-motion";

export default function Login() {
  return (
    <div className="container py-5 d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
      <motion.div
        className="card p-4 shadow-lg border-0"
        style={{ maxWidth: "420px", width: "100%" }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <h3 className="text-center mb-4 fw-bold">🔐 User Login</h3>
        <form>
          <div className="input-group mb-3">
            <span className="input-group-text"><i className="bi bi-envelope"></i></span>
            <input type="email" className="form-control" placeholder="Email address" required />
          </div>
          <div className="input-group mb-3">
            <span className="input-group-text"><i className="bi bi-lock"></i></span>
            <input type="password" className="form-control" placeholder="Password" required />
          </div>
          <button className="btn btn-gradient w-100">Login</button>
          <p className="text-center mt-3 mb-0">
            New here? <a href="/register">Create an account</a>
          </p>
        </form>
      </motion.div>
    </div>
  );
}
