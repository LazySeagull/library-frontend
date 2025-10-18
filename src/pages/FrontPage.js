import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function FrontPage() {
  // Background image + overlay setup
  const bgStyle = {
    backgroundImage:
      "url('https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1350&q=80')", // library shelves
    backgroundSize: "cover",
    backgroundPosition: "center",
    minHeight: "100vh",
    position: "relative",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "white",
    overflow: "hidden",
  };

  const overlayStyle = {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0, 0, 0, 0.6)", // dark overlay
    zIndex: 0,
  };

  const contentStyle = {
    position: "relative",
    zIndex: 1,
    textAlign: "center",
    padding: "20px",
  };

  return (
    <div style={bgStyle}>
      <div style={overlayStyle}></div>

      <div style={contentStyle}>
        <motion.h1
          className="fw-bold display-3 mb-3"
          initial={{ opacity: 0, y: -60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          📚 Welcome to Your Digital Library
        </motion.h1>

        <motion.p
          className="fs-5 mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Explore, borrow, and share the joy of reading.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <Link
            to="/books"
            className="btn btn-gradient mx-2 px-4 py-2"
            style={{ fontWeight: "600", borderRadius: "30px" }}
          >
            Explore Books
          </Link>
          <Link
            to="/login"
            className="btn btn-light mx-2 px-4 py-2"
            style={{
              fontWeight: "600",
              borderRadius: "30px",
              color: "#333",
            }}
          >
            Login
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
