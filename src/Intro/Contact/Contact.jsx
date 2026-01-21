import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import "./Contact.css";

const Contact = () => {
  const form = useRef();
  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
  
    emailjs.sendForm(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      form.current,
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    )
    .then(
      (result) => {
        console.log("EmailJS Success:", result.text);
        form.current.reset();
      },
      (error) => {
        console.error("EmailJS Error detail:", error); // هادي مهمة باش نشوفو السبب
        alert("❌ Une erreur est survenue lors de l'envoi.");
      }
    );
  };
  

  return (
    <div className="contact-form" id="contact">

      {/* Partie gauche */}
      <div className="w-left">
        <div className="awesome">
          <span>Get in Touch</span>
          <span>Contact Me</span>
          <div className="blur s-blur1" style={{ background: "#ABF1FF94" }}></div>
        </div>
      </div>

      {/* Partie droite – formulaire */}
      <div className="c-right">
        <form ref={form} onSubmit={sendEmail}>
          <input
            type="text"
            name="name"       // Doit correspondre au template EmailJS
            className="user"
            placeholder="Nom"
            required
          />
          <input
            type="email"
            name="email"      // Doit correspondre au template EmailJS
            className="user"
            placeholder="Email"
            required
          />
          <textarea
            name="message"    // Doit correspondre au template EmailJS
            className="user"
            placeholder="Message"
            required
          />
          <button type="submit" className="button">
            {loading ? "Envoi..." : "Envoyer"}
          </button>
          <div className="blur c-blur1" style={{ background: "var(--purple)" }}></div>
        </form>
      </div>

    </div>
  );
};

export default Contact;
