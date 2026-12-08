
import React, { useState } from "react";
import PageHero from "../../Components/PageHero/PageHero";
import { images } from "../Data/siteData";
import "./Contact.css";

export default function Contact({ standalone = true }) {
  // Get today's date in local time
  const getToday = () => {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const today = getToday();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    checkIn: "",
    checkOut: "",
    roomType: "Deluxe Room",
    guests: "2",
    rooms: "1",
    message: ""
  });

  const [error, setError] = useState("");

  // HANDLE FORM INPUTS
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => {
      const updated = {
        ...prev,
        [name]: value
      };

      // Reset checkout if it is no longer valid
      if (
        name === "checkIn" &&
        updated.checkOut &&
        updated.checkOut <= value
      ) {
        updated.checkOut = "";
      }

      return updated;
    });

    setError("");
  };

  // SEND BOOKING REQUEST TO WHATSAPP
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate name
    if (!form.name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    // Validate phone
    if (!/^[0-9]{10}$/.test(form.phone)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    // Validate dates
    if (!form.checkIn || !form.checkOut) {
      setError("Please select check-in and check-out dates.");
      return;
    }

    if (form.checkIn < today) {
      setError("Check-in date cannot be in the past.");
      return;
    }

    if (form.checkOut <= form.checkIn) {
      setError("Check-out date must be after check-in date.");
      return;
    }

    // RESTAURANT / HOTEL WHATSAPP NUMBER
    const whatsappNumber = "918320280558";

    // BOOKING MESSAGE
    const whatsappMessage = `
*New Booking Request - Elite Escape Hotel & Restaurant*

*Guest Details*

Name: ${form.name.trim()}
Mobile Number: ${form.phone}
Email: ${form.email || "Not provided"}

*Booking Details*

Check-in Date: ${form.checkIn}
Check-out Date: ${form.checkOut}
Room Type: ${form.roomType}
Number of Rooms: ${form.rooms}
Number of Guests: ${form.guests}

*Special Request:*
${form.message.trim() || "None"}

Please confirm availability and booking details.

Thank you!
Elite Escape Hotel & Restaurant
    `;

    // CREATE WHATSAPP URL
    const whatsappURL =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        whatsappMessage
      )}`;

    // OPEN WHATSAPP
    window.open(whatsappURL, "_blank", "noopener,noreferrer");

    setError("");
  };

  return (
    <>
      {/* PAGE HERO */}
      {standalone && (
        <PageHero
          tag="Reservations"
          title="Book Your Stay"
          subtitle="Plan your perfect stay with Elite Escape Hotel & Restaurant."
          image={images?.hotel || images?.heroSlides?.[0]}
        />
      )}

      <section className="section bg-heritage-pattern booking-section">
        <div className="wrap">

          {/* BOOKING HEADING */}
          <div className="section-header-center booking-heading">
            <span className="eyebrow">Reservations</span>
            <h2>Reserve Your Stay</h2>
            <div className="title-bar"></div>

            <p>
              Fill in your details and send your booking request
              directly to our WhatsApp.
            </p>
          </div>

          <div className="booking-layout">

            {/* LEFT BOOKING INFORMATION */}
            <div className="booking-info">
              <span className="eyebrow">Elite Escape</span>

              <h2>Your Comfort Is Our Priority</h2>

              <p>
                Enjoy a relaxing stay with warm hospitality,
                comfortable rooms and memorable dining experiences.
              </p>

              <div className="booking-info-item">
                <span className="booking-info-icon">✦</span>
                <div>
                  <strong>Comfortable Rooms</strong>
                  <p>Relax and enjoy a comfortable stay.</p>
                </div>
              </div>

              <div className="booking-info-item">
                <span className="booking-info-icon">✦</span>
                <div>
                  <strong>Warm Hospitality</strong>
                  <p>Friendly service for a memorable experience.</p>
                </div>
              </div>

              <div className="booking-info-item">
                <span className="booking-info-icon">✦</span>
                <div>
                  <strong>Easy Booking</strong>
                  <p>
                    Send your booking request directly through WhatsApp.
                  </p>
                </div>
              </div>

              {/* CONTACT NUMBER */}
              <div className="booking-contact">
                <span>Need help with your booking?</span>
                <a href="tel:+918320280558">
                  +91 83202 80558
                </a>
              </div>
            </div>

            {/* RIGHT BOOKING FORM */}
            <div className="booking-form-card">

              <div className="booking-form-title">
                <span className="eyebrow">Booking Form</span>
                <h2>Guest Information</h2>
                <p>Please fill in all required details.</p>
              </div>

              <form onSubmit={handleSubmit}>

                <div className="booking-form-grid">

                  {/* FULL NAME */}
                  <div className="booking-field">
                    <label htmlFor="booking-name">
                      Full Name *
                    </label>

                    <input
                      id="booking-name"
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* MOBILE NUMBER */}
                  <div className="booking-field">
                    <label htmlFor="booking-phone">
                      Mobile Number *
                    </label>

                    <input
                      id="booking-phone"
                      type="tel"
                      name="phone"
                      placeholder="10-digit mobile number"
                      value={form.phone}
                      onChange={handleChange}
                      pattern="[0-9]{10}"
                      maxLength={10}
                      inputMode="numeric"
                      required
                    />
                  </div>

                  {/* EMAIL */}
                  <div className="booking-field booking-full">
                    <label htmlFor="booking-email">
                      Email Address
                    </label>

                    <input
                      id="booking-email"
                      type="email"
                      name="email"
                      placeholder="Enter your email address"
                      value={form.email}
                      onChange={handleChange}
                    />
                  </div>

                  {/* CHECK-IN DATE */}
                  <div className="booking-field">
                    <label htmlFor="booking-checkin">
                      Check-in Date *
                    </label>

                    <input
                      id="booking-checkin"
                      type="date"
                      name="checkIn"
                      min={today}
                      value={form.checkIn}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* CHECK-OUT DATE */}
                  <div className="booking-field">
                    <label htmlFor="booking-checkout">
                      Check-out Date *
                    </label>

                    <input
                      id="booking-checkout"
                      type="date"
                      name="checkOut"
                      min={form.checkIn || today}
                      value={form.checkOut}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* ROOM TYPE */}
                  <div className="booking-field">
                    <label htmlFor="booking-room">
                      Room Type *
                    </label>

                    <select
                      id="booking-room"
                      name="roomType"
                      value={form.roomType}
                      onChange={handleChange}
                    >
                      <option value="Deluxe Room">Deluxe Room</option>
                      <option value="Premium Room">Premium Room</option>
                      <option value="Family Room">Family Room</option>
                      <option value="Suite Room">Suite Room</option>
                    </select>
                  </div>

                  {/* GUESTS */}
                  <div className="booking-field">
                    <label htmlFor="booking-guests">
                      Guests *
                    </label>

                    <select
                      id="booking-guests"
                      name="guests"
                      value={form.guests}
                      onChange={handleChange}
                    >
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="3">3 Guests</option>
                      <option value="4">4 Guests</option>
                      <option value="5">5 Guests</option>
                      <option value="6">6 Guests</option>
                    </select>
                  </div>

                  {/* NUMBER OF ROOMS */}
                  <div className="booking-field">
                    <label htmlFor="booking-rooms">
                      Number of Rooms
                    </label>

                    <select
                      id="booking-rooms"
                      name="rooms"
                      value={form.rooms}
                      onChange={handleChange}
                    >
                      <option value="1">1 Room</option>
                      <option value="2">2 Rooms</option>
                      <option value="3">3 Rooms</option>
                      <option value="4">4 Rooms</option>
                    </select>
                  </div>

                  {/* SPECIAL REQUEST */}
                  <div className="booking-field booking-full">
                    <label htmlFor="booking-message">
                      Special Request
                    </label>

                    <textarea
                      id="booking-message"
                      name="message"
                      rows={4}
                      placeholder="Any special requirements?"
                      value={form.message}
                      onChange={handleChange}
                    />
                  </div>

                </div>

                {/* ERROR MESSAGE */}
                {error && (
                  <p className="booking-error" role="alert">
                    {error}
                  </p>
                )}

                {/* WHATSAPP BUTTON */}
                <button
                  type="submit"
                  className="booking-submit"
                >
                  Send Booking Request on WhatsApp
                  <span>→</span>
                </button>

                <p className="booking-disclaimer">
                  Your booking is a request, not a confirmed reservation.
                  Our team will contact you to confirm availability.
                </p>

              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
