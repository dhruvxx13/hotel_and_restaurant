
import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import "./Contact.css";

const WHATSAPP_NUMBER = "919876543210";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "Room Booking",
    message: "",
  });

  // Handle Input Changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    const whatsappMessage = `*New Booking / Inquiry — Elite Escape*

*Name:* ${formData.name}
*Phone:* ${formData.phone}
*Email:* ${formData.email || "Not provided"}
*Inquiry Type:* ${formData.subject}
*Message:* ${formData.message}`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    // Reset Form
    setFormData({
      name: "",
      phone: "",
      email: "",
      subject: "Room Booking",
      message: "",
    });
  };

  return (
    <div className="elite-contact-page">

      {/* Contact Banner */}
      <div className="elite-contact-banner">
        <p className="elite-contact-breadcrumb">
          Home / Contact Us
        </p>

        <h1>Contact Us &amp; Reservations</h1>
      </div>

      {/* Inquiry Form */}
      <form
        onSubmit={handleSubmit}
        className="elite-inquiry-box"
      >
        <h2>Send Your Booking Inquiry</h2>

        <div className="elite-inquiry-row">

          <input
            type="text"
            name="name"
            required
            placeholder="Your Full Name"
            value={formData.name}
            onChange={handleChange}
            className="elite-inquiry-input"
          />

          <input
            type="tel"
            name="phone"
            required
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className="elite-inquiry-input"
          />

        </div>

        <div className="elite-inquiry-row">

          <input
            type="email"
            name="email"
            placeholder="Email Address (Optional)"
            value={formData.email}
            onChange={handleChange}
            className="elite-inquiry-input"
          />

          <select
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            className="elite-inquiry-input"
          >
            <option value="Room Booking">
              Room Booking
            </option>

            <option value="Restaurant Table Reservation">
              Restaurant Table Reservation
            </option>

            <option value="Event / Party Inquiry">
              Event / Party Inquiry
            </option>

            <option value="General Inquiry">
              General Inquiry
            </option>

          </select>

        </div>

        <textarea
          rows="4"
          name="message"
          required
          placeholder="Write check-in/out dates, number of guests, or your message..."
          value={formData.message}
          onChange={handleChange}
          className="elite-inquiry-input elite-inquiry-textarea"
        />

        {/* Submit Button */}
        <button
          type="submit"
          className="elite-colorful-btn"
        >
          <span>Submit</span>
          <ArrowRight size={18} />
        </button>

      </form>

    </div>
  );
}
