import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [input, setInput] = useState("");

  const addReview = (e) => {
    e.preventDefault();
    if (input.trim()) setReviews([...reviews, input]);
    setInput("");
  };

  return (
    <div className="container py-5">
      <motion.h2 className="text-center text-white mb-4"
                 initial={{opacity:0}} animate={{opacity:1}}>Book Reviews</motion.h2>
      <div className="card p-4 mx-auto" style={{maxWidth:"500px"}}>
        <form onSubmit={addReview}>
          <input className="form-control mb-3" value={input}
                 onChange={(e)=>setInput(e.target.value)} placeholder="Write your review..." />
          <button className="btn btn-gradient w-100">Submit</button>
        </form>
      </div>

      <div className="mt-4">
        <AnimatePresence>
          {reviews.map((r,i)=>(
            <motion.div key={i}
              initial={{opacity:0, y:20}}
              animate={{opacity:1, y:0}}
              exit={{opacity:0, y:-20}}
              className="alert alert-light mx-auto mt-2 shadow-sm"
              style={{maxWidth:"500px"}}>
              {r}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
