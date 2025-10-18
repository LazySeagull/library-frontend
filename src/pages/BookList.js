import React from "react";
import { motion } from "framer-motion";

export default function BookList() {
  const books = [
    { title: "Fiction", img: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80" },
    { title: "Science", img: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=800&q=80" },
    { title: "History", img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80" },
    { title: "Technology", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80" },
  ];

  return (
    <div className="container py-5">
      <motion.h2 className="text-center text-white mb-4"
                 initial={{opacity:0}} animate={{opacity:1}} transition={{duration:1}}>
        Browse Books
      </motion.h2>
      <div className="row g-4">
        {books.map((b, i) => (
          <motion.div key={i}
            className="col-md-3 col-sm-6"
            initial={{opacity:0, y:40}}
            animate={{opacity:1, y:0}}
            transition={{delay:i*0.2}}>
            <div className="card shadow-lg">
              <img src={b.img} alt={b.title} style={{height:"250px",objectFit:"cover"}} />
              <div className="card-body text-center">
                <h5>{b.title}</h5>
                <button className="btn btn-gradient btn-sm">Borrow</button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
