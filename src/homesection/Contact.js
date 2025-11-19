import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <div className="contact-container">
      <h1 className="contact-title">Contact Us</h1>
      <p className="contact-intro">
        We're here to help! Reach out to us using the details below or visit our office.
      </p>

      <div className="contact-details">
        <div className="contact-item">
          <h2>Phone</h2>
          <p>📞 88888888888</p>
        </div>

        <div className="contact-item">
          <h2>Email</h2>
          <p>📧 <a href="mailto:Rupee-save@gmail.com">Rupee-save@gmail.com</a></p>
        </div>

        <div className="contact-item">
          <h2>Location</h2>
          <p>
            📍 Andhra Pradesh, Visakhapatnam (Vizag),<br />
            Dwarakanagar, Rupee-Save Tower
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
