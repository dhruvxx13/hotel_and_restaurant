
import React, { useState } from "react";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock
} from "react-icons/fa";

import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: ""
    });
  };

  return (
    <div className="contact-page">

      <section className="contact-hero">
        <span className="contact-label">GET IN TOUCH</span>
        <h1>Contact Us</h1>
        <p>
          We'd love to hear from you. Get in touch with us
          for reservations, questions, or special requests.
        </p>
      </section>

      <section className="contact-section">
        <div className="contact-grid">

          {/* Contact Information */}
          <div className="contact-info-card">
            <h2>Contact Information</h2>

            <p>
              Have a question or need assistance?
              Our team is always happy to help.
            </p>

            <div className="contact-info-item">
              <FaMapMarkerAlt />
              <div>
                <h3>Our Location</h3>
                <p>Ahmedabad, Gujarat, India</p>
              </div>
            </div>

            <div className="contact-info-item">
              <FaPhoneAlt />
              <div>
                <h3>Phone Number</h3>
                <p>+91 98765 43210</p>
              </div>
            </div>

            <div className="contact-info-item">
              <FaEnvelope />
              <div>
                <h3>Email Address</h3>
                <p>info@example.com</p>
              </div>
            </div>

            <div className="contact-info-item">
              <FaClock />
              <div>
                <h3>Opening Hours</h3>
                <p>Monday - Sunday</p>
                <p>10:00 AM - 10:00 PM</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-card">
            <h2>Send Us a Message</h2>
            <p className="form-subtitle">
              Fill out the form below and we'll get back to you.
            </p>

            {submitted ? (
              <div className="contact-success">
                <h3>Thank You!</h3>
                <p>Your message has been submitted successfully.</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="contact-submit-btn"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>

                <div className="contact-input-row">
                  <div className="contact-field">
                    <label>Your Name</label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="contact-field">
                    <label>Email Address</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="contact-input-row">
                  <div className="contact-field">
                    <label>Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Enter your phone"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="contact-field">
                    <label>Subject</label>
                    <input
                      type="text"
                      name="subject"
                      placeholder="Enter subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="contact-field">
                  <label>Your Message</label>
                  <textarea
                    name="message"
                    placeholder="Write your message..."
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button type="submit" className="contact-submit-btn">
                  Send Message
                </button>

              </form>
            )}
          </div>

        </div>
      </section>
    </div>
  );
}

export default Contact;