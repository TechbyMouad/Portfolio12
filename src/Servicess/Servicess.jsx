import React from "react";
import { motion } from "framer-motion";
import "./Servicess.css";
import CV from "../../public/MOUAD (1).pdf"; // Renomme ton PDF sans espaces ni parenthèses

const Service = () => {
  return (
    <motion.div
      className="services"
      id="services"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      {/* LEFT SIDE */}
      <motion.div
        className="services-left"
        initial={{ x: -50, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
      >

<motion.h1
whileHover={{ scale: 1.05 }}
transition={{ type: "spring", stiffness: 150 }}
>
        <h1 className="title">My Awesome Services</h1>

</motion.h1>
        <p className="desc">
          I offer creative and modern solutions adapted to your business needs.
          High-quality design, fast development and clean code.
        </p>

        <motion.a
          href={CV}
          download
          className="btn-service"
          whileHover={{ scale: 1.1, backgroundColor: "#ff7f50" }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.3 }}
        >
          Download CV
        </motion.a>
      </motion.div>

      {/* RIGHT SIDE CARDS */}
      <div className="services-right">
        {[
          {
            icon: "💻",
            title: "Web Development",
            desc: "Modern websites with React, Node, APIs and responsive UI.",
          },
          {
            icon: "🎨",
            title: "UI / UX Design",
            desc: "Clean, intuitive and user-friendly interfaces for your projects.",
          },
          {
            icon: "📱",
            title: "Mobile Apps",
            desc: "Cross-platform mobile apps with React Native & modern tools.",
          },
        ].map((service, index) => (
          <motion.div
            className="card"
            key={index}
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
            whileHover={{ scale: 1.05 }}
          >
            <div className="icon">{service.icon}</div>
            <h2>{service.title}</h2>
            <p>{service.desc}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Service;
