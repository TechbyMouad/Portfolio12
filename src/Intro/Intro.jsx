import React from "react";
import { motion } from "framer-motion";
import "./Intro.css";
import boy from "../img copie/avif.png";

const Intro = () => {
  return (
    <motion.div
      className="intro-section"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {/* LEFT TEXT AREA */}
      <motion.div
        className="intro-left"
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.7 }}
      >
        <motion.h1
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 150 }}
        >
          Hello, I am Mouad Mabrouk
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          Web Developer & Designer
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          I create modern, fast, and user-friendly web applications
          with clean UI and strong performance. Let's build something great!
        </motion.p>

        <motion.button
          className="intro-btn"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2 }}
        >
          Hire Me
        </motion.button>
      </motion.div>

      {/* RIGHT IMAGE AREA */}
      <motion.div
        className="intro-right"
        initial={{ x: 70, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        <motion.img
          src={boy}
          alt="boy"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.8 }}
          whileHover={{ scale: 1.05 }}
        />
      </motion.div>
    </motion.div>
  );
};

export default Intro;
