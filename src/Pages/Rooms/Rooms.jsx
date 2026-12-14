import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import PageHero from "../../Components/PageHero/PageHero";
import "./Rooms.css";

const WEBSITE_DATA_API_URL =
  "http://localhost/elite_escape/api/get_website_data.php";
const BOOKING_API_URL =
  "http://localhost/elite_escape/api/website_submit.php";
const BOOKING_STORAGE_KEY = "elite_escape_room_bookings";
const WHATSAPP_NUMBER = "8320280558";

const PHONE_REGEX = /^[6-9]\d{9}$/;

const normalizePhone = (rawPhone) => {
  const digits = String(rawPhone || "").replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
  return digits;
};

const ROOM_IMAGES = [
  "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1702255489644-392758161f1f",
  "https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80",
];

const DEFAULT_ROOMS = [
  {
    id: 1,
    room_no: "101",
    room_type: "Heritage Royal Suite",
    price_per_night: 6500,
    max_guests: 3,
    size: "480 sq.ft",
    view: "Garden View",
    status: "Available",
    description:
      "Spacious suite featuring warm cream & gold interiors, king bed, private lounge, and garden view.",
    amenities: "King Bed, Free Wi-Fi, Balcony, Air Conditioning, Room Service",
    image: ROOM_IMAGES[0],
  },
  {
    id: 2,
    room_no: "102",
    room_type: "Champagne Deluxe Room",
    price_per_night: 4200,
    max_guests: 2,
    size: "340 sq.ft",
    view: "Courtyard View",
    status: "Available",
    description:
      "Elegant deluxe room designed with refined accents, plush bedding, and modern comforts.",
    amenities: "Queen Bed, Free Wi-Fi, Smart TV, Coffee Maker, Work Desk",
    image: ROOM_IMAGES[1],
  },
  {
    id: 3,
    room_no: "201",
    room_type: "Gold Premier Room",
    price_per_night: 5200,
    max_guests: 2,
    size: "390 sq.ft",
    view: "Pool & Lounge View",
    status: "Available",
    description:
      "Warm, inviting premier room with curated gold highlights, seating corner, and peaceful ambiance.",
    amenities: "King Bed, Free Wi-Fi, Mini Fridge, AC, Complimentary Breakfast",
    image: ROOM_IMAGES[2],
  },
  {
    id: 4,
    room_no: "202",
    room_type: "Espresso Family Villa",
    price_per_night: 8800,
    max_guests: 5,
    size: "720 sq.ft",
    view: "Private Patio View",
    status: "Available",
    description:
      "Ideal for families and group stays with extra living space, dining nook, and private patio.",
    amenities: "2 Bedrooms, Free Wi-Fi, Private Patio, Dining Area, 24/7 Concierge",
    image: ROOM_IMAGES[3],
  },
  {
    id: 5,
    room_no: "301",
    room_type: "Executive Garden Room",
    price_per_night: 4800,
    max_guests: 2,
    size: "360 sq.ft",
    view: "Garden View",
    status: "Available",
    description:
      "Calm garden-facing room crafted for business travelers and couples seeking quiet comfort.",
    amenities: "Queen Bed, Free Wi-Fi, Garden View, Work Desk, Tea/Coffee Setup",
    image: ROOM_IMAGES[4],
  },
  {
    id: 6,
    room_no: "401",
    room_type: "Presidential Penthouse Suite",
    price_per_night: 12500,
    max_guests: 4,
    size: "950 sq.ft",
    view: "Panoramic Terrace View",
    status: "Available",
    description:
      "Our signature top-floor suite offering panoramic views, expansive living room, and luxury bath.",
    amenities: "King Bed, Lounge & Dining, Jacuzzi, Private Terrace, Butler Service",
    image: ROOM_IMAGES[5],
  },
];

const getRoomTitle = (room, idx = 0) =>
  room?.room_type || room?.room_name || room?.name || `Room ${idx + 1}`;

const getRoomPrice = (room) =>
  Number(room?.price_per_night ?? room?.price ?? 4500);

const getRoomAmenities = (room) => {
  if (Array.isArray(room?.amenities)) return room.amenities;
  if (typeof room?.amenities === "string") {
    return room.amenities
      .split(",")
      .map((a) => a.trim())
      .filter(Boolean);
  }
  return [];
};

export default function Rooms({ t = {}, language = "en", standalone = true }) {
  const { roomId } = useParams();
  const navigate = useNavigate();

  const [rooms, setRooms] = useState([]);
  const [selectedType, setSelectedType] = useState("All");
  const [loadingRooms, setLoadingRooms] = useState(true);
  const [roomsNotice, setRoomsNotice] = useState("");

  // Room detail state
  const [selectedDetailRoomId, setSelectedDetailRoomId] = useState(null);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);

  // WhatsApp quick-booking bar state
  const [selectedSuiteId, setSelectedSuiteId] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const [bookingMessage, setBookingMessage] = useState("");

  const [bookings, setBookings] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(BOOKING_STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  });

  // Modal booking state (PHP/MySQL API)
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [bookingFeedback, setBookingFeedback] = useState(null);
  const [bookingForm, setBookingForm] = useState({
    guest_name: "",
    email: "",
    phone: "",
    check_in: "",
    check_out: "",
  });

  const now = new Date();
  const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");

  const fetchRooms = async () => {
    setLoadingRooms(true);
    setRoomsNotice("");

    try {
      const res = await fetch(WEBSITE_DATA_API_URL, {
        credentials: "include",
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const data = await res.json();
      const apiRooms = Array.isArray(data?.rooms) ? data.rooms : [];

      if (apiRooms.length > 0) {
        setRooms(apiRooms);
        setSelectedSuiteId((prev) => prev || String(apiRooms[0].id ?? 0));
      } else {
        setRooms(DEFAULT_ROOMS);
        setSelectedSuiteId((prev) => prev || String(DEFAULT_ROOMS[0].id));
        setRoomsNotice(
          "Database me abhi rooms empty hain — featured rooms display ho rahe hain."
        );
      }
    } catch (err) {
      console.error("Rooms fetch error:", err);
      setRooms(DEFAULT_ROOMS);
      setSelectedSuiteId((prev) => prev || String(DEFAULT_ROOMS[0].id));
      setRoomsNotice(
        "Live rooms API se connect nahi ho paya — featured rooms display ho rahe hain."
      );
    } finally {
      setLoadingRooms(false);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKING_STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookings]);

  const openBookingModal = (room) => {
    const defaultCheckIn = today;
    const defaultCheckOut = new Date(Date.now() + 86400000)
      .toISOString()
      .split("T")[0];

    setSelectedRoom(room);
    setBookingFeedback(null);
    setBookingForm({
      guest_name: "",
      email: "",
      phone: "",
      check_in: defaultCheckIn,
      check_out: defaultCheckOut,
    });
  };

  const closeBookingModal = () => {
    setSelectedRoom(null);
    setBookingFeedback(null);
  };

  useEffect(() => {
    if (!roomId || rooms.length === 0) return;
    const matched = rooms.find(
      (r) =>
        String(r.id) === String(roomId) ||
        String(r.room_no) === String(roomId)
    );
    if (matched) {
      setSelectedDetailRoomId(matched.id);
      setSelectedSuiteId(String(matched.id));
    }
  }, [roomId, rooms]);

  const detailRoomId = selectedDetailRoomId ?? roomId;
  const detailRoom = detailRoomId
    ? rooms.find(
        (room) =>
          String(room.id) === String(detailRoomId) ||
          String(room.room_no) === String(detailRoomId)
      )
    : null;

  useEffect(() => {
    setActiveGalleryIdx(0);
  }, [detailRoom?.id]);

  const openRoomDetails = (room) => {
    setSelectedDetailRoomId(room.id);
    setSelectedSuiteId(String(room.id));
    setActiveGalleryIdx(0);
    setBookingMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const backToRooms = () => {
    setSelectedDetailRoomId(null);
    setBookingMessage("");
    if (roomId) {
      navigate("/rooms");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const calculateNights = (start, end) => {
    if (!start || !end) return 0;
    const d1 = new Date(`${start}T00:00:00`);
    const d2 = new Date(`${end}T00:00:00`);
    const diff = Math.ceil((d2 - d1) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  };

  const handleWhatsAppBooking = (e) => {
    e.preventDefault();

    const room =
      rooms.find((item) => String(item.id) === String(selectedSuiteId)) ||
      detailRoom ||
      rooms[0];

    if (!room) {
      setBookingMessage("Please select a room.");
      return;
    }

    if (!checkIn || !checkOut) {
      setBookingMessage("Please select check-in and check-out dates.");
      return;
    }

    if (checkIn < today) {
      setBookingMessage("Please select a valid check-in date.");
      return;
    }

    const nights = calculateNights(checkIn, checkOut);
    if (nights <= 0) {
      setBookingMessage("Check-out date must be after check-in date.");
      return;
    }

    const localized = room[language] || room.en || {};
    const roomName = localized.name || getRoomTitle(room);
    const rate = getRoomPrice(room);
    const totalPrice = rate * nights;
    const bookingId = `EE-${Date.now()}`;

    const message = `
Hello Elite Escape!

I would like to book a room.

Booking ID: ${bookingId}

ROOM DETAILS
Room Name: ${roomName}
Room Size: ${room.size || "Standard"}
Price Per Night: ₹${rate.toLocaleString("en-IN")}

BOOKING DETAILS
Check-in: ${checkIn}
Check-out: ${checkOut}
Total Nights: ${nights}
Guests: ${guests}

Estimated Total: ₹${totalPrice.toLocaleString("en-IN")}

Please confirm room availability and my booking.

Thank you!
    `.trim();

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    setBookings((prev) => [
      ...prev,
      {
        id: bookingId,
        roomId: room.id,
        checkIn,
        checkOut,
        guests,
        status: "pending",
      },
    ]);

    setBookingMessage(
      "Booking request prepared! Complete your request on WhatsApp."
    );
    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  const handleConfirmBooking = async (e) => {
    e.preventDefault();
    if (!selectedRoom) return;

    const cleanName = bookingForm.guest_name.trim();
    const cleanEmail = bookingForm.email.trim();
    const cleanPhone = normalizePhone(bookingForm.phone);
    const nights = calculateNights(bookingForm.check_in, bookingForm.check_out);
    const roomTypeVal = getRoomTitle(selectedRoom);
    const rateVal = getRoomPrice(selectedRoom);

    if (!cleanName) {
      setBookingFeedback({
        type: "error",
        message: "Please enter your full name.",
      });
      return;
    }

    if (!PHONE_REGEX.test(cleanPhone)) {
      setBookingFeedback({
        type: "error",
        message: "Please enter a valid 10-digit mobile number.",
      });
      return;
    }

    if (!bookingForm.check_in || !bookingForm.check_out || nights <= 0) {
      setBookingFeedback({
        type: "error",
        message: "Check-Out Date must be after Check-In Date.",
      });
      return;
    }

    setSubmitting(true);
    setBookingFeedback(null);

    try {
      const response = await fetch(BOOKING_API_URL, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          form_type: "room_booking",
          room_name: roomTypeVal,
          guest_name: cleanName,
          email: cleanEmail,
          phone: cleanPhone,
          check_in: bookingForm.check_in,
          check_out: bookingForm.check_out,
          price_per_night: rateVal,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success === true) {
        setBookingFeedback({
          type: "success",
          message:
            data.message ||
            `Booking confirmed for ${roomTypeVal} (${nights} night(s))!`,
        });
        setBookingForm((prev) => ({
          ...prev,
          guest_name: "",
          email: "",
          phone: "",
        }));
        fetchRooms();
      } else {
        setBookingFeedback({
          type: "error",
          message: data.message || "Room booking complete nahi ho saki.",
        });
      }
    } catch (err) {
      console.error("Booking submit error:", err);
      setBookingFeedback({
        type: "error",
        message:
          "Server se connect nahi ho pa raha. XAMPP me Apache aur MySQL check karein.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const roomTypes = [
    "All",
    ...Array.from(
      new Set(rooms.map((r, idx) => getRoomTitle(r, idx)).filter(Boolean))
    ),
  ];

  const filteredRooms =
    selectedType === "All"
      ? rooms
      : rooms.filter((r, idx) => getRoomTitle(r, idx) === selectedType);

  const activeRate = selectedRoom ? getRoomPrice(selectedRoom) : 0;
  const activeNights = calculateNights(
    bookingForm.check_in,
    bookingForm.check_out
  );
  const estimatedTotal = activeNights > 0 ? activeNights * activeRate : 0;

  const renderWhatsAppBookingBand = (lockedRoom = false) => (
    <section id="rooms-booking" className="rooms-booking-band">
      <div className="wrap">
        <div className="section-header-center">
          <span className="eyebrow">RESERVATION</span>
          <h2>Book Your Stay</h2>
          <div className="title-bar" />
          <p>
            Choose your dates and send your booking request directly to Elite
            Escape on WhatsApp.
          </p>
        </div>

        <form className="room-booking-form" onSubmit={handleWhatsAppBooking}>
          {!lockedRoom && (
            <div className="booking-field">
              <label>Select Your Room</label>
              <select
                value={selectedSuiteId}
                onChange={(e) => {
                  setSelectedSuiteId(e.target.value);
                  setBookingMessage("");
                }}
                required
              >
                {rooms.map((room, idx) => {
                  const localized = room[language] || room.en || {};
                  const roomLabel = localized.name || getRoomTitle(room, idx);
                  return (
                    <option key={room.id ?? idx} value={String(room.id ?? idx)}>
                      {roomLabel} - ₹{getRoomPrice(room)}
                    </option>
                  );
                })}
              </select>
            </div>
          )}

          <div className="booking-field">
            <label>Check-in Date</label>
            <input
              type="date"
              min={today}
              value={checkIn}
              onChange={(e) => {
                setCheckIn(e.target.value);
                setBookingMessage("");
              }}
              required
            />
          </div>

          <div className="booking-field">
            <label>Check-out Date</label>
            <input
              type="date"
              min={checkIn || today}
              value={checkOut}
              onChange={(e) => {
                setCheckOut(e.target.value);
                setBookingMessage("");
              }}
              required
            />
          </div>

          <div className="booking-field">
            <label>Number of Guests</label>
            <select
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              required
            >
              {[1, 2, 3, 4, 5, 6].map((num) => (
                <option key={num} value={String(num)}>
                  {num} Guest{num > 1 ? "s" : ""}
                </option>
              ))}
            </select>
          </div>

          {bookingMessage && (
            <p
              className="room-booking-message"
              role="status"
              aria-live="polite"
            >
              {bookingMessage}
            </p>
          )}

          <button type="submit" className="btn btn-amber booking-submit-btn">
            Book Now via WhatsApp →
          </button>

          <p className="booking-note">
            Your WhatsApp message will include all your booking details. Final
            confirmation is subject to hotel approval.
          </p>
        </form>
      </div>
    </section>
  );

  const renderBookingModal = () =>
    selectedRoom && (
      <div className="room-modal-backdrop" onClick={closeBookingModal}>
        <div className="room-modal-card" onClick={(e) => e.stopPropagation()}>
          <div className="room-modal-header">
            <div>
              <span className="eyebrow">
                RESERVE YOUR STAY{" "}
                {selectedRoom.room_no ? `• ROOM #${selectedRoom.room_no}` : ""}
              </span>
              <h3>{getRoomTitle(selectedRoom)}</h3>
            </div>
            <button
              type="button"
              className="room-modal-close"
              onClick={closeBookingModal}
            >
              &times;
            </button>
          </div>

          {bookingFeedback && (
            <div className={`room-booking-alert ${bookingFeedback.type}`}>
              {bookingFeedback.message}
            </div>
          )}

          <form className="room-booking-form" onSubmit={handleConfirmBooking}>
            <label>
              Your Full Name
              <input
                type="text"
                placeholder="Enter your name"
                value={bookingForm.guest_name}
                onChange={(e) =>
                  setBookingForm({ ...bookingForm, guest_name: e.target.value })
                }
                required
              />
            </label>

            <label>
              Email (Optional)
              <input
                type="email"
                placeholder="guest@example.com"
                value={bookingForm.email}
                onChange={(e) =>
                  setBookingForm({ ...bookingForm, email: e.target.value })
                }
              />
            </label>

            <label>
              Phone Number
              <input
                type="tel"
                maxLength={15}
                placeholder="9876543210"
                value={bookingForm.phone}
                onChange={(e) =>
                  setBookingForm({
                    ...bookingForm,
                    phone: e.target.value.replace(/[^\d+\s-]/g, ""),
                  })
                }
                required
              />
            </label>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "12px",
              }}
            >
              <label>
                Check-In Date
                <input
                  type="date"
                  value={bookingForm.check_in}
                  onChange={(e) =>
                    setBookingForm({ ...bookingForm, check_in: e.target.value })
                  }
                  required
                />
              </label>

              <label>
                Check-Out Date
                <input
                  type="date"
                  value={bookingForm.check_out}
                  onChange={(e) =>
                    setBookingForm({
                      ...bookingForm,
                      check_out: e.target.value,
                    })
                  }
                  required
                />
              </label>
            </div>

            {activeNights > 0 && (
              <div
                style={{
                  background: "#fcf9f2",
                  border: "1px solid #e5dccb",
                  padding: "10px 12px",
                  borderRadius: "8px",
                  fontSize: "14px",
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                <span>
                  {activeNights} Night(s) &times; ₹{activeRate.toFixed(0)}
                </span>
                <strong>₹{estimatedTotal.toFixed(2)}</strong>
              </div>
            )}

            <button
              type="submit"
              className="btn btn-amber"
              disabled={submitting}
            >
              {submitting ? "Confirming Booking..." : "Confirm Room Booking"}
            </button>
          </form>
        </div>
      </div>
    );

  // Room Detail View
  if (detailRoom) {
    const localized = detailRoom[language] || detailRoom.en || {};
    const title = localized.name || getRoomTitle(detailRoom);
    const viewLabel = localized.view || detailRoom.view || "Luxury Suite";
    const description =
      localized.desc ||
      detailRoom.description ||
      "Thoughtfully appointed room at Elite Escape.";
    const amenities = Array.isArray(localized.amenities)
      ? localized.amenities
      : getRoomAmenities(detailRoom);
    const mainImage =
      detailRoom.image || detailRoom.image_url || ROOM_IMAGES[0];
    const gallery =
      Array.isArray(detailRoom.gallery) && detailRoom.gallery.length > 0
        ? detailRoom.gallery
        : [mainImage];
    const rate = getRoomPrice(detailRoom);

    return (
      <>
        <PageHero
          tag={viewLabel}
          title={title}
          subtitle={localized.shortDesc || description}
          image={mainImage}
        />

        <section className="section bg-heritage-pattern room-detail-section">
          <div className="wrap">
            <div className="room-detail-back">
              <button
                type="button"
                className="premium-back-btn"
                onClick={backToRooms}
              >
                <span className="back-arrow">←</span>
                <span>Back to All Rooms</span>
              </button>
            </div>

            <div className="room-detail-grid">
              <div className="room-gallery-col">
                <div className="room-main-photo">
                  <img
                    src={gallery[activeGalleryIdx] || mainImage}
                    alt={title}
                  />
                </div>

                {gallery.length > 1 && (
                  <div className="room-thumbs">
                    {gallery.map((src, idx) => (
                      <button
                        key={src + idx}
                        type="button"
                        className={`room-thumb-btn ${
                          idx === activeGalleryIdx ? "active" : ""
                        }`}
                        onClick={() => setActiveGalleryIdx(idx)}
                        aria-label={`View photo ${idx + 1}`}
                      >
                        <img src={src} alt={`${title} ${idx + 1}`} />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="room-info-card">
                <span className="eyebrow">{viewLabel}</span>
                <h2>{title}</h2>
                <div className="title-bar left" />

                <div className="room-detail-price">
                  From ₹{rate.toLocaleString("en-IN")}
                  <span>{t?.rooms?.perNight || "/ night"}</span>
                </div>

                <p className="body-copy">{description}</p>

                <div className="room-specs">
                  <span>
                    <strong>Room Size:</strong> {detailRoom.size || "Spacious"}
                  </span>
                  <span>
                    <strong>Max Guests:</strong>{" "}
                    {detailRoom.max_guests || detailRoom.maxGuests || 2}
                  </span>
                </div>

                <h3>Room Amenities</h3>
                <div className="amenity-pills">
                  {amenities.map((amenity) => (
                    <span key={amenity}>{amenity}</span>
                  ))}
                </div>

                <div
                  className="room-detail-actions"
                  style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}
                >
                  <button
                    type="button"
                    className="btn btn-amber"
                    onClick={() => openBookingModal(detailRoom)}
                  >
                    Book Directly
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-red"
                    onClick={() => {
                      document
                        .getElementById("rooms-booking")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    Book via WhatsApp →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {renderWhatsAppBookingBand(true)}
        {renderBookingModal()}
      </>
    );
  }

  // All Rooms View
  return (
    <>
      {standalone && (
        <PageHero
          tag={t?.rooms?.tag || "Stay & Comfort"}
          title={t?.rooms?.title || "Our Rooms & Suites"}
          subtitle={
            t?.rooms?.subtitle ||
            "Thoughtfully crafted rooms and suites designed for a serene stay."
          }
          image={ROOM_IMAGES[0]}
        />
      )}

      <section
        id="rooms"
        className="section bg-heritage-pattern"
        style={{ backgroundColor: "#fcf9f2", color: "#2c1e16" }}
      >
        <div className="wrap">
          <div className="section-header-center">
            <span className="eyebrow">
              {t?.rooms?.tag || "ACCOMMODATIONS"}
            </span>
            <h2>{t?.rooms?.title || "Luxury Rooms & Suites"}</h2>
            <div className="title-bar" />
            <p>
              {t?.rooms?.subtitle ||
                "Choose from our comfortable rooms and suites for a restful stay at Elite Escape."}
            </p>
          </div>

          {roomsNotice && (
            <div
              style={{
                background: "#f5ebd9",
                border: "1px solid #d6c3a5",
                color: "#2c1e16",
                padding: "10px 16px",
                borderRadius: "8px",
                marginBottom: "20px",
                textAlign: "center",
                fontSize: "14px",
              }}
            >
              {roomsNotice}
            </div>
          )}

          {/* Room Type Filter */}
          <div
            style={{
              display: "flex",
              gap: "10px",
              flexWrap: "wrap",
              justifyContent: "center",
              marginBottom: "28px",
            }}
          >
            {roomTypes.map((type) => (
              <button
                key={type}
                type="button"
                className={
                  selectedType === type
                    ? "btn btn-amber btn-sm"
                    : "btn btn-outline-red btn-sm"
                }
                onClick={() => setSelectedType(type)}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Rooms Grid */}
          {loadingRooms ? (
            <p style={{ textAlign: "center" }}>Loading rooms...</p>
          ) : filteredRooms.length === 0 ? (
            <p style={{ textAlign: "center" }}>
              Is category me abhi koi room available nahi hai.
            </p>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
                gap: "24px",
              }}
            >
              {filteredRooms.map((room, idx) => {
                const id = room.id ?? idx;
                const localized = room[language] || room.en || {};
                const roomNo = room.room_no ? `Room #${room.room_no}` : "";
                const title = localized.name || getRoomTitle(room, idx);
                const price = getRoomPrice(room);
                const statusLabel = room.status || "Available";
                const isOccupied =
                  String(statusLabel).toLowerCase() === "occupied" ||
                  String(statusLabel).toLowerCase() === "booked";
                const imgSrc =
                  room.image ||
                  room.image_url ||
                  ROOM_IMAGES[idx % ROOM_IMAGES.length];
                const roomDesc = localized.desc || room.description || "";
                const amenityList = Array.isArray(localized.amenities)
                  ? localized.amenities
                  : getRoomAmenities(room);

                return (
                  <div
                    key={id}
                    style={{
                      background: "#ffffff",
                      border: "1px solid #e5dccb",
                      borderRadius: "14px",
                      overflow: "hidden",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      boxShadow: "0 6px 20px rgba(44, 30, 22, 0.06)",
                    }}
                  >
                    <div>
                      <div
                        style={{
                          height: "200px",
                          overflow: "hidden",
                          background: "#2c1e16",
                        }}
                      >
                        <img
                          src={imgSrc}
                          alt={title}
                          onError={(e) => {
                            if (e.currentTarget.dataset.fallbackApplied) return;
                            e.currentTarget.dataset.fallbackApplied = "true";
                            e.currentTarget.src = ROOM_IMAGES[0];
                          }}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            display: "block",
                          }}
                        />
                      </div>

                      <div style={{ padding: "18px" }}>
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            marginBottom: "8px",
                          }}
                        >
                          <span
                            style={{
                              fontSize: "12px",
                              fontWeight: "600",
                              color: "#8c6239",
                              textTransform: "uppercase",
                            }}
                          >
                            {roomNo ||
                              `Up to ${
                                room.max_guests || room.maxGuests || 2
                              } Guests`}
                          </span>
                          <span
                            style={{
                              fontSize: "12px",
                              padding: "3px 10px",
                              borderRadius: "12px",
                              background: isOccupied ? "#fff3e0" : "#e8f5e9",
                              color: isOccupied ? "#e65100" : "#2e7d32",
                              fontWeight: "600",
                            }}
                          >
                            {statusLabel}
                          </span>
                        </div>

                        <h3 style={{ margin: "4px 0 8px", color: "#2c1e16" }}>
                          {title}
                        </h3>

                        {roomDesc && (
                          <p
                            style={{
                              fontSize: "14px",
                              color: "#5a4636",
                              margin: "0 0 12px",
                              lineHeight: 1.5,
                            }}
                          >
                            {roomDesc}
                          </p>
                        )}

                        {amenityList.length > 0 && (
                          <div
                            style={{
                              display: "flex",
                              flexWrap: "wrap",
                              gap: "6px",
                              marginTop: "10px",
                            }}
                          >
                            {amenityList.slice(0, 4).map((am, i) => (
                              <span
                                key={am + i}
                                style={{
                                  fontSize: "11px",
                                  background: "#f5ebd9",
                                  color: "#2c1e16",
                                  padding: "4px 8px",
                                  borderRadius: "6px",
                                }}
                              >
                                {am}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "14px 18px",
                        background: "#fcf9f2",
                        borderTop: "1px solid #f2eadc",
                        gap: "8px",
                      }}
                    >
                      <div>
                        <strong style={{ fontSize: "18px", color: "#2c1e16" }}>
                          ₹{price.toLocaleString("en-IN")}
                        </strong>
                        <span style={{ fontSize: "12px", color: "#6e5846" }}>
                          {" "}
                          {t?.rooms?.perNight || "/ night"}
                        </span>
                      </div>

                      <div style={{ display: "flex", gap: "8px" }}>
                        <button
                          type="button"
                          className="btn btn-outline-red btn-sm"
                          onClick={() => openRoomDetails(room)}
                        >
                          {t?.rooms?.detailsBtn || "Details"}
                        </button>
                        <button
                          type="button"
                          className="btn btn-amber btn-sm"
                          onClick={() => openBookingModal(room)}
                        >
                          Book Now
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {standalone && renderWhatsAppBookingBand(false)}
      {renderBookingModal()}
    </>
  );
}