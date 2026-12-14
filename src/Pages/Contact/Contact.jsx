<<<<<<< HEAD
=======

>>>>>>> 15f7f803110fb1a921d42dde239036737bd87e55
import React, { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import "./Contact.css";
// Once you place your camel image in src/assets/kutch-camel.png, uncomment the line below:
// import camelIllustration from "../../assets/kutch-camel.png";

<<<<<<< HEAD
const WHATSAPP_NUMBER = "918320280558";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
const API_URL =
  import.meta.env.VITE_API_BASE_URL
    ? `${import.meta.env.VITE_API_BASE_URL}/website_submit.php`
    : "http://localhost/elite_escape/api/website_submit.php";
=======
const API_URL =
  "http://localhost/hotel_and_restaurant/contact.php";
>>>>>>> 15f7f803110fb1a921d42dde239036737bd87e55

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[6-9]\d{9}$/;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const normalizePhone = (rawPhone) => {
    const digits = rawPhone.replace(/\D/g, "");
    if (digits.length === 12 && digits.startsWith("91")) {
      return digits.slice(2);
    }
    if (digits.length === 11 && digits.startsWith("0")) {
      return digits.slice(1);
    }
    return digits;
  };

  const validateField = (name, value) => {
    const trimmed = value.trim();

    switch (name) {
      case "name":
        if (!trimmed) return "Please enter your name.";
        if (trimmed.length < 2) return "Name must be at least 2 characters.";
        return "";

      case "email":
        if (!trimmed) return "Please enter your email address.";
        if (!EMAIL_REGEX.test(trimmed))
          return "Please enter a valid email address (e.g. name@example.com).";
        return "";

      case "phone": {
        if (!trimmed) return "Please enter your phone number.";
        const cleanDigits = normalizePhone(trimmed);
        if (!PHONE_REGEX.test(cleanDigits))
          return "Please enter a valid 10-digit Indian mobile number.";
        return "";
      }

      case "message":
        if (!trimmed) return "Please enter your message.";
        if (trimmed.length < 10)
          return "Message should be at least 10 characters long.";
        return "";

      default:
        return "";
    }
  };

  const validateAll = () => {
    const newErrors = {
      name: validateField("name", formData.name),
      email: validateField("email", formData.email),
      phone: validateField("phone", formData.phone),
      message: validateField("message", formData.message),
    };
    setErrors(newErrors);
    return !Object.values(newErrors).some(Boolean);
  };

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    // Allow only digits, spaces, +, and - in phone field
    const nextValue =
      name === "phone" ? value.replace(/[^\d+\s-]/g, "") : value;

    setFormData((prev) => ({
      ...prev,
      [name]: nextValue,
    }));

    if (submitError) {
      setSubmitError("");
    }

    if (touched[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: validateField(name, nextValue),
      }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name, value),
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
    setTouched({
      name: true,
      email: true,
      phone: true,
      message: true,
    });

<<<<<<< HEAD
    if (!validateAll()) {
      setSubmitted(false);
      return;
    }

    const cleanedPayload = {
      form_type: "contact_inquiry",
      customer_name: formData.name.trim(),
      email: formData.email.trim(),
      phone: normalizePhone(formData.phone),
      subject: "Website Contact Inquiry",
      message: formData.message.trim(),
    };
=======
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
>>>>>>> 15f7f803110fb1a921d42dde239036737bd87e55

    setSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
<<<<<<< HEAD
        body: JSON.stringify(cleanedPayload),
=======
        body: new URLSearchParams({
          ...formData,
          name: name,
          email: email,
        }).toString(),
>>>>>>> 15f7f803110fb1a921d42dde239036737bd87e55
      });

      const result = await response.json();
      if (!response.ok || result.success === false) {
        throw new Error(result.message || "Failed to save inquiry.");
      }

<<<<<<< HEAD
      setSubmitted(true);
      setFormData({ name: "", email: "", phone: "", message: "" });
      setTouched({});
      setErrors({});

      setTimeout(() => setSubmitted(false), 4000);
=======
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

>>>>>>> 15f7f803110fb1a921d42dde239036737bd87e55
    } catch (err) {
      setSubmitted(false);
      setSubmitError(err.message || "Could not connect to server.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="contact-section">
      <div className="contact-container">
        {/* Page Heading */}
        <header className="contact-header">
          <h1 className="contact-title">Contact Us</h1>
          <div className="contact-underline" />
        </header>

        {/* Two-Column Card Grid */}
        <div className="contact-grid">
          {/* Left Column */}
          <div className="contact-left-wrapper">
            {/* Uncomment once ../../assets/kutch-camel.png exists:
            <img
              src={camelIllustration}
              alt="Traditional Kutch Camel Herder"
              className="camel-artwork"
            />
            */}

<<<<<<< HEAD
            <div className="contact-card info-card">
              <h2 className="card-heading">Get in Touch</h2>
              <p className="card-subtext">
                We&apos;d love to hear from you. Whether you have a question about
                room availability, pricing, or our multi-cuisine menu, our team
                is ready to answer all your questions.
=======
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
>>>>>>> 15f7f803110fb1a921d42dde239036737bd87e55
              </p>

              <div className="info-list">
                {/* Address */}
                <div className="info-item">
                  <MapPin className="info-icon" size={20} strokeWidth={2} />
                  <div>
                    <h3 className="info-label">Address</h3>
                    <p className="info-value">
                      Usha Park, Nr. Reliance Petrol Pump, Mandvi-Bhuj Highway,
                      Mandvi-Kutch.
                      <br />
                      370465
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="info-item">
                  <Phone className="info-icon" size={20} strokeWidth={2} />
                  <div>
                    <h3 className="info-label">Phone No.</h3>
                    <p className="info-value">
                      <a href="tel:+91 90167 79384">+91 90167 79384</a>
                      <br />
                      <a href="tel:+91 83202 80558">+91 83202 80558</a>
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="info-item">
                  <Mail className="info-icon" size={20} strokeWidth={2} />
                  <div>
                    <h3 className="info-label">Email</h3>
                    <p className="info-value">
                      <a href="mailto:eliteescapehotelandrestaurant@gmail.com">
                        eliteescapehotelandrestaurant@gmail.com
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="social-block">
                <h3 className="info-label">Follow Us</h3>
                <div className="social-icons">
                  {/* Facebook */}
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                    className="social-link fb"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                    </svg>
                  </a>

                  {/* Instagram */}
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="social-link ig"
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  </a>

                  {/* WhatsApp */}
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="WhatsApp"
                    className="social-link wa"
                  >
                    <MessageCircle size={20} strokeWidth={2.2} />
                  </a>

                  {/* YouTube */}
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="YouTube"
                    className="social-link yt"
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form Card */}
          <div className="contact-card form-card">
            <h2 className="card-heading">Send us a Message</h2>

            <form onSubmit={handleSubmit} className="contact-form" noValidate>
              {/* Name */}
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={errors.name ? "input-error" : ""}
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && (
                  <span className="field-error" role="alert">
                    <AlertCircle size={14} /> {errors.name}
                  </span>
                )}
              </div>

              {/* Email */}
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={errors.email ? "input-error" : ""}
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && (
                  <span className="field-error" role="alert">
                    <AlertCircle size={14} /> {errors.email}
                  </span>
                )}
              </div>

              {/* Phone Number */}
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  inputMode="tel"
                  maxLength={15}
                  placeholder="Your 10-digit Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={errors.phone ? "input-error" : ""}
                  aria-invalid={Boolean(errors.phone)}
                />
                {errors.phone && (
                  <span className="field-error" role="alert">
                    <AlertCircle size={14} /> {errors.phone}
                  </span>
                )}
              </div>

              {/* Message */}
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  placeholder="How can we help you?"
                  value={formData.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={errors.message ? "input-error" : ""}
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message && (
                  <span className="field-error" role="alert">
                    <AlertCircle size={14} /> {errors.message}
                  </span>
                )}
              </div>

              <button type="submit" className="submit-btn" disabled={submitting}>
                {submitting ? "SENDING..." : "SEND MESSAGE"}
              </button>

              {submitError && (
                <div className="field-error" role="alert" style={{ marginTop: "10px" }}>
                  <AlertCircle size={14} /> {submitError}
                </div>
              )}

              {submitted && (
                <div className="submit-feedback" role="status">
                  <CheckCircle2 size={18} />
                  <span>Thank you! Your message has been sent.</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="floating-whatsapp"
      >
        <MessageCircle size={28} fill="#ffffff" color="#25d366" />
      </a>
    </section>
  );
};

export default Contact;