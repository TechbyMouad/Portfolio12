import React from "react";
import "./Portfolio.css";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { motion } from "framer-motion";

import Sidebar from "../img copie/sidebar.png";
import Ecommerce from "../img copie/ecommerce.png";
import HOC from "../img copie/hoc.png";
import MusicApp from "../img copie/musicapp.png";

const Portfolio = () => {
  return (
    <div className="portfolio" id="portfolio">
      {/* Titres animés */}
      <motion.span
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Recent Projects
      </motion.span>

      <motion.span
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Portfolio
      </motion.span>

      {/* Slider Swiper */}
      <Swiper
        spaceBetween={30}
        slidesPerView={3}
        grabCursor={true}
        className="portfolio-slider"
      >
        {[Sidebar, Ecommerce, MusicApp, HOC].map((img, index) => (
          <SwiperSlide key={index}>
            <motion.img
              src={img}
              alt=""
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Portfolio;
