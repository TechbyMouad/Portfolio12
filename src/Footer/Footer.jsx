import React from "react";
import "./Footer.css";
import { UilInstagram, UilFacebook, UilGithub } from "@iconscout/react-unicons";

const Footer = () => {
  return (
    <footer className="footer">
      {/* Wave décorative */}

      <div className="f-content">
        <div className="f-left">
          <p>© 2026 Mouad Mabrouk . All Rights Reserved.</p>
        </div>
        <div className="f-right">
          <span>mouadmabrouk68@gmail.com</span>
          <div className="f-icons">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <UilInstagram color="white" size="2rem" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <UilFacebook color="white" size="2rem" />
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              <UilGithub color="white" size="2rem" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
