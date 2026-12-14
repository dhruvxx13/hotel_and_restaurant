import React, { useEffect, useState } from 'react';
import { rooms } from '../../Pages/Data/siteData';
import './Booking.css';

const BOOK_ROOM_API = 'http://localhost/hotel-api/book_room.php';

export default function BookingBar({
  t,
  language = 'en',
  selectedSuiteId,
  onSelectSuite,
}) {
  const defaultRoom =
    rooms.find((rm) => rm.id === selectedSuiteId) || rooms[0];

  const getRoomName = (rm) =>
    rm?.[language]?.name || rm?.en?.name || 'Deluxe Room';

  const [formData, setFormData] = useState({
    guest_name: '',
    guest_email: '',
    guest_phone: '',
    check_in: '',
    check_out: '',
    guests: '2 Guests',
    room_type: getRoomName(defaultRoom),
  });

  const [completedBooking, setCompletedBooking] = useState(null);
  const [savingToDb, setSavingToDb] = useState(false);
  const [statusBanner, setStatusBanner] = useState(null);

  useEffect(() => {
    if (!selectedSuiteId) return;
    const matched = rooms.find((rm) => rm.id === selectedSuiteId);
    if (matched) {
      setFormData((prev) => ({
        ...prev,
        room_type: getRoomName(matched),
      }));
    }
  }, [selectedSuiteId, language]);

  const activeRoomObj =
    rooms.find((rm) => getRoomName(rm) === formData.room_type) || defaultRoom;

  const calculateNights = () => {
    if (!formData.check_in || !formData.check_out) return 1;
    const start = new Date(formData.check_in);
    const end = new Date(formData.check_out);
    const nights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    return nights > 0 ? nights : 1;
  };

  const calculateTotal = () => {
    const rate = Number(activeRoomObj?.price || 3500);
    return calculateNights() * rate;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setCompletedBooking(null);
    setStatusBanner(null);

    if (name === 'room_type' && onSelectSuite) {
      const found = rooms.find((rm) => getRoomName(rm) === value);
      if (found) onSelectSuite(found.id);
    }
  };

  // Step 2: Website par booking complete hone ke baad database me add karna
  const saveBookingToDatabase = async (finalBooking) => {
    setSavingToDb(true);

    try {
      const res = await fetch(BOOK_ROOM_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          guest_name: finalBooking.guest_name,
          guest_email: finalBooking.guest_email,
          guest_phone: finalBooking.guest_phone,
          room_type: finalBooking.room_type,
          check_in: finalBooking.check_in,
          check_out: finalBooking.check_out,
          guests: finalBooking.guests,
          total_amount: finalBooking.total_amount,
        }),
      });

      const data = await res.json();

      if (res.ok && data.status === 'success') {
        setStatusBanner({
          type: 'success',
          text: `Booking complete aur database me add ho gayi! Room #${data.assigned_room} • Booking ID: ${data.booking_code} • Total: ₹${Number(finalBooking.total_amount).toLocaleString('en-IN')}`,
        });
        setFormData((prev) => ({
          ...prev,
          guest_name: '',
          guest_email: '',
          guest_phone: '',
        }));
      } else {
        setStatusBanner({
          type: 'error',
          text:
            data.message ||
            'Booking database me add nahi ho saki (duplicate user ya room unavailable).',
        });
      }
    } catch (err) {
      setStatusBanner({
        type: 'error',
        text: 'Website par booking complete hui, lekin XAMPP database se connect nahi ho pa raha. Localhost aur XAMPP check karein.',
      });
    } finally {
      setSavingToDb(false);
    }
  };

  // Step 1: Pehle website par booking complete karna
  const handleCompleteThenAddToDb = async (e) => {
    e.preventDefault();
    setStatusBanner(null);

    if (formData.check_out <= formData.check_in) {
      setStatusBanner({
        type: 'error',
        text: 'Check-out date check-in date ke baad ki honi chahiye.',
      });
      return;
    }

    const finalBooking = {
      guest_name: formData.guest_name.trim(),
      guest_email: formData.guest_email.trim(),
      guest_phone: formData.guest_phone.trim(),
      room_type: formData.room_type,
      check_in: formData.check_in,
      check_out: formData.check_out,
      guests: formData.guests,
      nights: calculateNights(),
      total_amount: calculateTotal(),
      completedAt: new Date().toLocaleTimeString(),
    };

    // 1. Website par booking complete mark karein
    setCompletedBooking(finalBooking);

    // 2. Uske baad database me add karein
    await saveBookingToDatabase(finalBooking);
  };

  return (
    <div className="wrap">
      <div className="direct-booking-box">
        <div className="direct-booking-top">
          <div>
            <span className="eyebrow">
              {t?.booking?.tag || 'DIRECT ROOM BOOKING'}
            </span>
            <h3>{t?.booking?.title || 'Book Your Room'}</h3>
          </div>
          <div className="direct-booking-total">
            <small>ESTIMATED TOTAL ({calculateNights()} NIGHTS)</small>
            <strong>₹{calculateTotal().toLocaleString('en-IN')}</strong>
          </div>
        </div>

        <form className="direct-booking-form" onSubmit={handleCompleteThenAddToDb}>
          <div className="direct-booking-grid">
            <label>
              GUEST NAME
              <input
                type="text"
                name="guest_name"
                placeholder="Full Name"
                value={formData.guest_name}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              EMAIL
              <input
                type="email"
                name="guest_email"
                placeholder="guest@example.com"
                value={formData.guest_email}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              PHONE
              <input
                type="tel"
                name="guest_phone"
                placeholder="9876543210"
                value={formData.guest_phone}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              CHECK IN
              <input
                type="date"
                name="check_in"
                value={formData.check_in}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              CHECK OUT
              <input
                type="date"
                name="check_out"
                value={formData.check_out}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              GUESTS
              <select
                name="guests"
                value={formData.guests}
                onChange={handleChange}
              >
                <option value="1 Guest">1 Guest</option>
                <option value="2 Guests">2 Guests</option>
                <option value="3 Guests">3 Guests</option>
                <option value="4 Guests">4 Guests</option>
              </select>
            </label>

            <label>
              ROOM PREFERENCE
              <select
                name="room_type"
                value={formData.room_type}
                onChange={handleChange}
              >
                {rooms.map((rm) => {
                  const label = getRoomName(rm);
                  return (
                    <option key={rm.id} value={label}>
                      {label} (₹{Number(rm.price).toLocaleString('en-IN')}/night)
                    </option>
                  );
                })}
              </select>
            </label>
          </div>

          <div className="direct-booking-actions">
            <button
              type="submit"
              className="btn btn-amber"
              disabled={savingToDb}
            >
              {savingToDb
                ? 'COMPLETING & ADDING TO DB...'
                : 'COMPLETE BOOKING →'}
            </button>
          </div>
        </form>

        {completedBooking && (
          <div className="direct-booking-summary">
            <strong>Booking Completed on Website</strong> ({completedBooking.completedAt}) —{' '}
            {completedBooking.guest_name} • {completedBooking.room_type} •{' '}
            {completedBooking.check_in} to {completedBooking.check_out} • ₹
            {Number(completedBooking.total_amount).toLocaleString('en-IN')}
          </div>
        )}

        {statusBanner && (
          <div className={`direct-booking-status ${statusBanner.type}`}>
            {statusBanner.text}
          </div>
        )}
      </div>
    </div>
  );
}