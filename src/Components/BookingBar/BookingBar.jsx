import React, { useMemo, useState } from 'react';
import { rooms } from '../../Pages/Data/siteData';
import './BookingBar.css';

function getTodayISO(offsetDays = 0) {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  return date.toISOString().split('T')[0];
}

export default function BookingBar({ t, language, selectedSuiteId, onSelectSuite }) {
  const [checkIn, setCheckIn] = useState(getTodayISO(3));
  const [checkOut, setCheckOut] = useState(getTodayISO(5));
  const [guests, setGuests] = useState('2');
  const [suiteId, setSuiteId] = useState(selectedSuiteId || rooms[0].id);
  const [checked, setChecked] = useState(false);
  const [held, setHeld] = useState(false);

  const activeSuiteId = selectedSuiteId || suiteId;
  const activeSuite = useMemo(
    () => rooms.find((room) => room.id === activeSuiteId) || rooms[0],
    [activeSuiteId]
  );

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 1;
    const diff = (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24);
    return diff > 0 ? Math.round(diff) : 1;
  }, [checkIn, checkOut]);

  const totalAmount = nights * activeSuite.price;
  const refCode = useMemo(() => {
    const seed = `${checkIn}-${checkOut}-${activeSuite.id}`;
    let hash = 0;
    for (let i = 0; i < seed.length; i += 1) {
      hash = (hash * 31 + seed.charCodeAt(i)) % 9000;
    }
    return `EE-${1000 + Math.abs(hash)}`;
  }, [checkIn, checkOut, activeSuite.id]);

  const handleSuiteChange = (value) => {
    setSuiteId(value);
    if (onSelectSuite) onSelectSuite(value);
    setChecked(false);
    setHeld(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setChecked(true);
    setHeld(false);
  };

  return (
    <div className="booking-shell wrap">
      <form className="booking" onSubmit={handleSubmit}>
        <div className="booking-intro">
          <small>{t.availability}</small>
          {t.plan}
        </div>

        <div className="field">
          <label htmlFor="checkin">{t.checkin}</label>
          <input
            id="checkin"
            type="date"
            min={getTodayISO(0)}
            required
            value={checkIn}
            onChange={(e) => {
              const nextIn = e.target.value;
              setCheckIn(nextIn);
              if (checkOut <= nextIn) {
                const d = new Date(nextIn);
                d.setDate(d.getDate() + 1);
                setCheckOut(d.toISOString().split('T')[0]);
              }
              setChecked(false);
              setHeld(false);
            }}
          />
        </div>

        <div className="field">
          <label htmlFor="checkout">{t.checkout}</label>
          <input
            id="checkout"
            type="date"
            min={checkIn || getTodayISO(1)}
            required
            value={checkOut}
            onChange={(e) => {
              setCheckOut(e.target.value);
              setChecked(false);
              setHeld(false);
            }}
          />
        </div>

        <div className="field">
          <label htmlFor="guests">{t.guests}</label>
          <select
            id="guests"
            value={guests}
            onChange={(e) => {
              setGuests(e.target.value);
              setChecked(false);
              setHeld(false);
            }}
          >
            {[1, 2, 3, 4].map((n) => (
              <option key={n} value={n}>
                {n} {t.guest}
                {n > 1 && t.guest === 'Guest' ? 's' : ''}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="suite">{t.suiteLabel}</label>
          <select
            id="suite"
            value={activeSuiteId}
            onChange={(e) => handleSuiteChange(e.target.value)}
          >
            {rooms.map((room) => (
              <option key={room.id} value={room.id}>
                {room[language].name}
              </option>
            ))}
          </select>
        </div>

        <button className="btn btn-amber" type="submit">
          {t.check} <span>→</span>
        </button>

        <p className="booking-hint">{t.bookingHint}</p>
      </form>

      {checked && (
        <div className="booking-result" role="status">
          <div>
            <strong>
              {t.bookingConfirmedTitle} · {activeSuite[language].name}
            </strong>
            <p>
              {held
                ? `${t.holdConfirmed} (${refCode})`
                : `${t.bookingConfirmedMsg} ${refCode} · ${nights} ${
                    nights > 1 ? t.nightsLabel : t.nightLabel
                  }`}
            </p>
          </div>
          <div className="booking-price">
            <div>
              <span>{t.estimatedTotal}</span>
              <b>₹{totalAmount.toLocaleString('en-IN')}</b>
            </div>
            {!held && (
              <button
                type="button"
                className="btn btn-amber btn-sm"
                onClick={() => setHeld(true)}
              >
                {t.reserveNow} →
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
