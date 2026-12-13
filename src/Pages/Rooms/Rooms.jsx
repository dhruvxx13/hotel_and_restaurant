
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import PageHero from '../../Components/PageHero/PageHero';
import { images, rooms } from '../Data/siteData';
import './Rooms.css';

const BOOKING_STORAGE_KEY = 'elite_escape_room_bookings';
const WHATSAPP_NUMBER = '8320280558';

export default function Rooms({ t, language, standalone = true }) {
  const { roomId } = useParams();
  const navigate = useNavigate();

  // SHOW ROOM DETAILS
  const [selectedDetailRoomId, setSelectedDetailRoomId] = useState(null);

  const detailRoomId = selectedDetailRoomId ?? roomId;

  const detailRoom = detailRoomId
    ? rooms.find((room) => room.id === detailRoomId)
    : null;

  const [selectedSuiteId, setSelectedSuiteId] = useState(
    detailRoom ? detailRoom.id : rooms[0]?.id
  );

  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2');
  const [bookingMessage, setBookingMessage] = useState('');

  const [bookings, setBookings] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem(BOOKING_STORAGE_KEY) || '[]'
      );
    } catch {
      return [];
    }
  });

  // LOCAL DATE
  const date = new Date();
  const today = [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0')
  ].join('-');

  useEffect(() => {
    if (detailRoom) {
      setSelectedSuiteId(detailRoom.id);
      setActiveGalleryIdx(0);
    }
  }, [detailRoom]);

  useEffect(() => {
    localStorage.setItem(
      BOOKING_STORAGE_KEY,
      JSON.stringify(bookings)
    );
  }, [bookings]);

  const r = t.rooms;

  // CHECK ROOM AVAILABILITY
  const isRoomAvailable = (id, start, end) => {
    return !bookings.some((booking) =>
      booking.roomId === id &&
      start < booking.checkOut &&
      end > booking.checkIn
    );
  };

  // OPEN ROOM DETAILS
  const openRoomDetails = (room) => {
    setSelectedDetailRoomId(room.id);
    setSelectedSuiteId(room.id);
    setActiveGalleryIdx(0);
    setBookingMessage('');

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // BACK TO ALL ROOMS
  const backToRooms = () => {
    setSelectedDetailRoomId(null);
    setBookingMessage('');

    if (roomId) {
      navigate('/rooms');
    }

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // BOOK ROOM AND OPEN WHATSAPP
  const handleBooking = (e) => {
    e.preventDefault();

    const room = rooms.find(
      (item) => item.id === selectedSuiteId
    );

    if (!room) {
      setBookingMessage('Please select a room.');
      return;
    }

    if (!checkIn || !checkOut) {
      setBookingMessage(
        'Please select check-in and check-out dates.'
      );
      return;
    }

    if (checkIn < today) {
      setBookingMessage(
        'Please select a valid check-in date.'
      );
      return;
    }

    if (checkIn >= checkOut) {
      setBookingMessage(
        'Check-out date must be after check-in date.'
      );
      return;
    }

    // CHECK LATEST LOCAL BOOKINGS
    let latestBookings = [];

    try {
      latestBookings = JSON.parse(
        localStorage.getItem(BOOKING_STORAGE_KEY) || '[]'
      );
    } catch {
      latestBookings = [];
    }

    const alreadyBooked = latestBookings.some((booking) =>
      booking.roomId === room.id &&
      checkIn < booking.checkOut &&
      checkOut > booking.checkIn
    );

    if (alreadyBooked) {
      setBookingMessage(
        'Sorry! This room is already booked for these dates. Please select other dates.'
      );
      return;
    }

    const info = room[language] || room.en;

    const nights = Math.ceil(
      (
        new Date(checkOut + 'T00:00:00') -
        new Date(checkIn + 'T00:00:00')
      ) / (1000 * 60 * 60 * 24)
    );

    const totalPrice = room.price * nights;
    const bookingId = 'EE-' + Date.now();

    const message = `
Hello Elite Escape!

I would like to book a room.

Booking ID: ${bookingId}

ROOM DETAILS
Room Name: ${info.name}
Room Size: ${room.size}
Price Per Night: ₹${room.price.toLocaleString('en-IN')}

BOOKING DETAILS
Check-in: ${checkIn}
Check-out: ${checkOut}
Total Nights: ${nights}
Guests: ${guests}

Estimated Total: ₹${totalPrice.toLocaleString('en-IN')}

Please confirm room availability and my booking.

Thank you!
    `.trim();

    const whatsappURL =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    const newBooking = {
      id: bookingId,
      roomId: room.id,
      checkIn,
      checkOut,
      guests,
      status: 'pending'
    };

    // SAVE LOCALLY
    const updatedBookings = [
      ...latestBookings,
      newBooking
    ];

    localStorage.setItem(
      BOOKING_STORAGE_KEY,
      JSON.stringify(updatedBookings)
    );

    setBookings(updatedBookings);

    setBookingMessage(
      'Booking request prepared! Complete your request on WhatsApp.'
    );

    // OPEN WHATSAPP
    window.open(
      whatsappURL,
      '_blank',
      'noopener,noreferrer'
    );
  };

  // BOOKING FORM
  const renderBookingForm = (lockedRoom = false) => (
    <section id="rooms-booking" className="rooms-booking-band">
      <div className="wrap">

        <div className="section-header-center">
          <span className="eyebrow">RESERVATION</span>
          <h2>Book Your Stay</h2>
          <div className="title-bar" />
          <p>
            Choose your dates and send your booking request directly
            to Elite Escape on WhatsApp.
          </p>
        </div>

        <form
          className="room-booking-form"
          onSubmit={handleBooking}
        >

          {!lockedRoom && (
            <div className="booking-field">
              <label>Select Your Room</label>

              <select
                value={selectedSuiteId}
                onChange={(e) => {
                  setSelectedSuiteId(e.target.value);
                  setBookingMessage('');
                }}
                required
              >
                {rooms.map((room) => {
                  const info = room[language] || room.en;

                  return (
                    <option key={room.id} value={room.id}>
                      {info.name} - ₹{room.price}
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
                setBookingMessage('');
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
                setBookingMessage('');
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
                <option key={num} value={num}>
                  {num} Guest{num > 1 ? 's' : ''}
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

          <button
            type="submit"
            className="btn btn-amber booking-submit-btn"
          >
            Book Now via WhatsApp →
          </button>

          <p className="booking-note">
            Your WhatsApp message will include all your booking details.
            Final confirmation is subject to hotel approval.
          </p>

        </form>
      </div>
    </section>
  );

  // ROOM DETAIL VIEW
  if (detailRoom) {
    const info = detailRoom[language] || detailRoom.en;
    const gallery = detailRoom.gallery || [detailRoom.image];

    return (
      <>
        <PageHero
          tag={info.view}
          title={info.name}
          subtitle={info.shortDesc}
          image={detailRoom.image}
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

              {/* ROOM GALLERY */}
              <div className="room-gallery-col">

                <div className="room-main-photo">
                  <img
                    src={
                      gallery[activeGalleryIdx] ||
                      detailRoom.image
                    }
                    alt={info.name}
                  />
                </div>

                {gallery.length > 1 && (
                  <div className="room-thumbs">
                    {gallery.map((src, idx) => (
                      <button
                        key={src + idx}
                        type="button"
                        className={`room-thumb-btn ${
                          idx === activeGalleryIdx ? 'active' : ''
                        }`}
                        onClick={() => setActiveGalleryIdx(idx)}
                        aria-label={`View photo ${idx + 1}`}
                      >
                        <img
                          src={src}
                          alt={`${info.name} ${idx + 1}`}
                        />
                      </button>
                    ))}
                  </div>
                )}

              </div>

              {/* ROOM INFORMATION */}
              <div className="room-info-card">

                <span className="eyebrow">
                  {info.view}
                </span>

                <h2>{info.name}</h2>

                <div className="title-bar left" />

                <div className="room-detail-price">
                  From ₹{detailRoom.price.toLocaleString('en-IN')}
                  <span>{r.perNight}</span>
                </div>

                <p className="body-copy">
                  {info.desc}
                </p>

                <div className="room-specs">
                  <span>
                    <strong>Room Size:</strong> {detailRoom.size}
                  </span>

                  <span>
                    <strong>Max Guests:</strong> {detailRoom.maxGuests}
                  </span>
                </div>

                <h3>Room Amenities</h3>

                <div className="amenity-pills">
                  {info.amenities.map((amenity) => (
                    <span key={amenity}>
                      {amenity}
                    </span>
                  ))}
                </div>

                <div className="room-detail-actions">
                  <button
                    type="button"
                    className="btn btn-amber"
                    onClick={() => {
                      document
                        .getElementById('rooms-booking')
                        ?.scrollIntoView({
                          behavior: 'smooth'
                        });
                    }}
                  >
                    Book This Room →
                  </button>
                </div>

              </div>
            </div>
          </div>
        </section>

        {renderBookingForm(true)}
      </>
    );
  }

  // ALL ROOMS VIEW
  return (
    <>
      {standalone && (
        <PageHero
          tag={r.tag}
          title={r.title}
          subtitle={r.subtitle}
          image={images.heroSlides[0]}
        />
      )}

      <section
        id="rooms"
        className="section bg-heritage-pattern"
      >
        <div className="wrap">

          <div className="section-header-center">
            <span className="eyebrow">{r.tag}</span>
            <h2>{r.title}</h2>
            <div className="title-bar" />
            <p>{r.subtitle}</p>
          </div>

          <div className="cards rooms-cards">

            {rooms.map((room) => {
              const info = room[language] || room.en;

              return (
                <article
                  className="suite-card"
                  key={room.id}
                >

                  <div className="suite-thumb">
                    <img
                      src={room.image}
                      alt={info.name}
                      loading="lazy"
                    />

                    <span className="room-image-label">
                      {info.view}
                    </span>
                  </div>

                  <div className="suite-body">

                    <div className="suite-meta">
                      <span>{info.view}</span>
                      <span>{room.size}</span>
                    </div>

                    <h3>{info.name}</h3>

                    <p>{info.desc}</p>

                    <div className="amenity-pills">
                      {info.amenities.slice(0, 3).map((amenity) => (
                        <span key={amenity}>
                          {amenity}
                        </span>
                      ))}
                    </div>

                    <div className="suite-footer">

                      <div className="suite-price">
                        <strong>
                          From ₹{room.price.toLocaleString('en-IN')}
                        </strong>

                        <small>{r.perNight}</small>
                      </div>

                      <div className="suite-actions">

                        {/* DETAILS BUTTON */}
                        <button
                          type="button"
                          className="btn btn-outline-red btn-sm"
                          onClick={() => openRoomDetails(room)}
                        >
                          {r.detailsBtn || 'View Details'}
                        </button>

                        {standalone && (
                          <button
                            type="button"
                            className="btn btn-amber btn-sm"
                            onClick={() => {
                              setSelectedSuiteId(room.id);
                              setBookingMessage('');

                              document
                                .getElementById('rooms-booking')
                                ?.scrollIntoView({
                                  behavior: 'smooth'
                                });
                            }}
                          >
                            Book →
                          </button>
                        )}

                      </div>
                    </div>
                  </div>
                </article>
              );
            })}

          </div>
        </div>
      </section>

      {standalone && renderBookingForm(false)}
    </>
  );
}
