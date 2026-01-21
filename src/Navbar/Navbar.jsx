
import React from "react";
import "./Navbar.css";

const Navbar = () => {
  return (
    <div className="navbar">
      <div id="fifa" >Mouad</div>

      <ul>
  <li><a href="#home">Home</a></li>
  <li><a href="#services">Services</a></li>
  <li><a href="#experience">Experience</a></li>
  <li><a href="#portfolio">Portfolio</a></li>
  <li><a href="#testimonial">Testimonial</a></li>
</ul>


<button className="n-button" onClick={() => {
  const contactSection = document.getElementById("contact");
  contactSection.scrollIntoView({ behavior: "smooth" });
}}>
  Contact
</button>
    </div>
  );
};

export default Navbar;
