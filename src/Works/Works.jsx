import React from "react";
import { motion } from "framer-motion";
import "./Works.css";

import Upwork from "../img copie/Upwork.png";
import Fiverr from "../img copie/fiverr.png";
import Amazon from "../img copie/Amazon.png";
import Shopify from "../img copie/Shopify.png";
import Facebook from "../img copie/Facebook.png";

const logos = [Upwork, Fiverr, Amazon, Shopify, Facebook];

const Works = () => {
  return (
    <div className="works" id="works">
      {/* LEFT SIDE */}
      <motion.div
        className="w-left"
        initial={{ x: -150, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="awesome">
          <span>Trusted by Top Brands</span>
          <span>Our Clients & Partners</span>
          <br></br>
          <span>
            I collaborate with a wide range of clients, from startups to established 
            brands, to deliver modern and high-quality digital solutions.
            <br />
            From web development to UI/UX design, I ensure every project is 
            professional, user-friendly, and optimized for performance.
            <br />
            Let’s create something amazing together and take your business to the next level.
          </span>

          <br />

          <br></br>

          <motion.button
            className="button s-button"
            whileHover={{ scale: 1.1, backgroundColor: "#ff7f50" }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            Hire Me
          </motion.button>

          <div
            className="blur s-blur1"
            style={{ background: "#ABF1FF94" }}
          ></div>
        </div>
      </motion.div>

      {/* RIGHT SIDE */}
      <div className="w-right">
        {/* cercle visible */}
        <motion.div
          className="w-mainCircle"
          initial={{ rotate: 0 }}
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
        >
          {/* logos fixes sur le cercle */}
          {logos.map((logo, index) => {
            const angle = (360 / logos.length) * index;
            const radius = 120;
            const x = radius * Math.cos((angle * Math.PI) / 180);
            const y = radius * Math.sin((angle * Math.PI) / 180);

            return (
              <motion.div
                key={index}
                className="w-secCircle"
                style={{ transform: `translate(${x}px, ${y}px)` }}
                initial={{ scale: 0, y: -20, opacity: 0 }}
                whileInView={{ scale: 1, y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, type: "spring", stiffness: 250 }}
                whileHover={{ scale: 1.3, rotate: 10, boxShadow: "0px 8px 20px rgba(0,0,0,0.3)" }}
              >
                <img src={logo} alt="" />
              </motion.div>
            );
          })}

          {/* cercle décoratif */}
          <div className="w-circleRing"></div>
        </motion.div>

        {/* background circles décoratifs */}
        <div className="w-backCircle blueCircle"></div>
        <div className="w-backCircle yellowCircle"></div>
      </div>
    </div> 
  );
};

export default Works;
