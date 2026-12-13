
import React, { useState } from "react";
import PageHero from "../../Components/PageHero/PageHero";
import { images } from "../Data/siteData";
import "./Contact.css";

const API_URL =
  "http://localhost/hotel_and_restaurant/contact.php";

export default function Contact({ standalone = true }) {
  const getToday = () => {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    check_in: "",
    check_out: "",
    room_type: "Deluxe Room",
    guests: "2",
    rooms: "1",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // NAME VALIDATION
  const handleNameChange = (e) => {
    const value = e.target.value;

    if (/^[a-zA-Z\s]*$/.test(value)) {
      setFormData((prev) => ({
        ...prev,
        name: value,
      }));
    }
  };

  // PHONE VALIDATION - Only 10 digits
  const handlePhoneChange = (e) => {
    const value = e.target.value;

    if (/^\d{0,10}$/.test(value)) {
      setFormData((prev) => ({
        ...prev,
        phone: value,
      }));
    }
  };

  // FORM SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    setSuccess("");
    setError("");

    // NAME VALIDATION
    const name = formData.name.trim();

    if (name.length < 2) {
      setError("Please enter a valid name (minimum 2 characters).");
      return;
    }

    if (!/^[a-zA-Z]+(?:\s+[a-zA-Z]+)*$/.test(name)) {
      setError(
        "Name must contain only letters and spaces. Numbers are not allowed."
      );
      return;
    }

    // PHONE VALIDATION
    if (!/^[0-9]{10}$/.test(formData.phone)) {
      setError("Phone number must contain exactly 10 digits.");
      return;
    }

    // EMAIL VALIDATION - .COM IS COMPULSORY
    const email = formData.email.trim();

    const emailRegex =
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.com$/;

    if (!email) {
      setError("Email address is required.");
      return;
    }

    if (!emailRegex.test(email)) {
      setError(
        "Please enter a valid email address ending with .com only. Example: abc@gmail.com"
      );
      return;
    }

    // DATE VALIDATION
    if (formData.check_in < getToday()) {
      setError("Check-in date cannot be in the past.");
      return;
    }

    if (formData.check_out <= formData.check_in) {
      setError("Check-out date must be after check-in date.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          ...formData,
          name: name,
          email: email,
        }).toString(),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to submit your booking request."
        );
      }

      setSuccess(
        result.message ||
          "Your booking request has been submitted successfully!"
      );

      setFormData({
        name: "",
        phone: "",
        email: "",
        check_in: "",
        check_out: "",
        room_type: "Deluxe Room",
        guests: "2",
        rooms: "1",
        message: "",
      });

    } catch (err) {
      setError(
        err.message ||
          "Something went wrong. Please check your PHP server and database."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">

      {standalone && (
        <PageHero
          title="Contact Us"
          subtitle="Get in touch with Elite Escape Hotel & Restaurant"
          image={images.hotel}
        />
      )}

      <section className="contact-section">

        <div className="contact-heading">
          <span>GET IN TOUCH</span>
          <h2>Book Your Perfect Stay</h2>
          <p>
            Plan your stay with Elite Escape. Fill out the booking
            form below and our team will get in touch with you.
          </p>
        </div>

        <div className="contact-container">

          {/* CONTACT INFORMATION */}

          <div className="contact-info">

            <span className="contact-small-title">
              CONTACT INFORMATION
            </span>

            <h2>We Are Here For You</h2>

            <p>
              Have a question or planning your next visit?
              Contact our team for booking assistance.
            </p>

            <div className="contact-info-item">
              <div className="contact-icon">📍</div>
              <div>
                <h4>Our Location</h4>
                <p>
                  City Centre2, Mandvi Highway,
                  Mandvi, Gujarat 370465
                </p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon">📞</div>
              <div>
                <h4>Phone Number</h4>
                <p>+91 83202 80558</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon">✉️</div>
              <div>
                <h4>Email Address</h4>
                <p>info@eliteescape.com</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon">🕒</div>
              <div>
                <h4>Booking Assistance</h4>
                <p>Contact us for booking enquiries.</p>
              </div>
            </div>

          </div>

          {/* BOOKING FORM */}

          <div className="contact-form-wrapper">

            <div className="contact-form-heading">
              <h2>Booking Enquiry</h2>
              <p>Enter your details to submit your booking request.</p>
            </div>

            <form onSubmit={handleSubmit} className="contact-form">

              {/* NAME / PHONE */}

              <div className="contact-form-row">

                <div className="form-group">
                  <label>Full Name *</label>

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleNameChange}
                    required
                    maxLength="100"
                    pattern="[A-Za-z ]{2,100}"
                    title="Name must contain only letters and spaces."
                  />
                </div>

                <div className="form-group">
                  <label>Phone Number *</label>

                  <input
                    type="tel"
                    name="phone"
                    placeholder="Enter 10 digit mobile number"
                    value={formData.phone}
                    onChange={handlePhoneChange}
                    required
                    maxLength="10"
                    inputMode="numeric"
                    pattern="[0-9]{10}"
                    title="Phone number must contain exactly 10 digits."
                  />

                  <small>
                    {formData.phone.length}/10 digits
                  </small>
                </div>

              </div>

              {/* EMAIL VALIDATION */}

              <div className="form-group">
                <label>Email Address *</label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter email (example@gmail.com)"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  maxLength="100"
                  pattern="[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.com"
                  title="Email must end with .com only. Example: abc@gmail.com"
                />
                
              </div>

              {/* CHECK IN / CHECK OUT */}

              <div className="contact-form-row">

                <div className="form-group">
                  <label>Check-in Date *</label>

                  <input
                    type="date"
                    name="check_in"
                    min={getToday()}
                    value={formData.check_in}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Check-out Date *</label>

                  <input
                    type="date"
                    name="check_out"
                    min={formData.check_in || getToday()}
                    value={formData.check_out}
                    onChange={handleChange}
                    required
                  />
                </div>

              </div>

              {/* ROOM TYPE / GUESTS */}

              <div className="contact-form-row">

                <div className="form-group">
                  <label>Room Type *</label>

                  <select
                    name="room_type"
                    value={formData.room_type}
                    onChange={handleChange}
                    required
                  >
                    <option value="Deluxe Room">Deluxe Room</option>
                    <option value="Premium Room">Premium Room</option>
                    <option value="Family Room">Family Room</option>
                    <option value="Suite Room">Suite Room</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Number of Guests *</label>

                  <select
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    required
                  >
                    {[1, 2, 3, 4, 5, 6].map((number) => (
                      <option key={number} value={number}>
                        {number} {number === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                  </select>
                </div>

              </div>

              {/* NUMBER OF ROOMS */}

              <div className="form-group">
                <label>Number of Rooms *</label>

                <select
                  name="rooms"
                  value={formData.rooms}
                  onChange={handleChange}
                  required
                >
                  {[1, 2, 3, 4].map((number) => (
                    <option key={number} value={number}>
                      {number} {number === 1 ? "Room" : "Rooms"}
                    </option>
                  ))}
                </select>
              </div>

              {/* MESSAGE */}

              <div className="form-group">
                <label>Additional Message</label>

                <textarea
                  name="message"
                  placeholder="Write your requirements here..."
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  maxLength="2000"
                />
              </div>

              {/* SUCCESS MESSAGE */}

              {success && (
                <div className="form-success">
                  ✓ {success}
                </div>
              )}

              {/* ERROR MESSAGE */}

              {error && (
                <div className="form-error">
                  ✕ {error}
                </div>
              )}

              {/* SUBMIT BUTTON */}

              <button
                type="submit"
                className="contact-submit-btn"
                disabled={loading}
              >
                {loading
                  ? "Submitting..."
                  : "Submit Booking Request"}

                {!loading && <span> →</span>}
              </button>

              <p className="form-note">
                Your booking information will be securely submitted
                to our booking database.
              </p>

            </form>

          </div>

        </div>

      </section>

    </div>
  );
}
