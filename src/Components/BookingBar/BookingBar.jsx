
import React, { useMemo, useState } from "react";
import { rooms as roomData } from "../../Pages/Data/siteData";
import "./BookingBar.css";

function getTodayISO(offsetDays = 0) {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

const defaultTranslations = {
  availability: "ROOM AVAILABILITY",
  plan: "Plan Your Stay",
  checkin: "Check In",
  checkout: "Check Out",
  guests: "Guests",
  guest: "Guest",
  suiteLabel: "Select Room",
  check: "CHECK AVAILABILITY",
  bookingHint: "Choose your dates and room to check your estimated stay.",
  bookingConfirmedTitle: "Booking Summary",
  bookingConfirmedMsg: "Your booking reference is",
  holdConfirmed: "Your reservation request is ready",
  nightsLabel: "Nights",
  nightLabel: "Night",
  estimatedTotal: "Estimated Total",
  reserveNow: "RESERVE NOW",
};

const safeRooms =
  Array.isArray(roomData) && roomData.length > 0
    ? roomData
    : [
        {
          id: 1,
          price: 2500,
          en: {
            name: "Deluxe Room",
            shortDesc: "Comfortable room for your stay.",
          },
        },
      ];

function getRoomName(room, language = "en") {
  if (!room) return "Room";

  const translatedRoom = room?.[language];

  if (typeof translatedRoom === "string") {
    return translatedRoom;
  }

  return (
    translatedRoom?.name ||
    room?.en?.name ||
    room?.name ||
    room?.title ||
    "Comfort Room"
  );
}

export default function BookingBar({
  t = {},
  language = "en",
  selectedSuiteId,
  onSelectSuite,
}) {
  const translations = {
    ...defaultTranslations,
    ...(t || {}),
  };

  const [checkIn, setCheckIn] = useState(getTodayISO(3));
  const [checkOut, setCheckOut] = useState(getTodayISO(5));
  const [guests, setGuests] = useState("2");
  const [suiteId, setSuiteId] = useState(
    selectedSuiteId ?? safeRooms[0]?.id
  );
  const [checked, setChecked] = useState(false);
  const [held, setHeld] = useState(false);

  const activeSuiteId = selectedSuiteId ?? suiteId;

  const activeSuite = useMemo(() => {
    return (
      safeRooms.find(
        (room) => String(room.id) === String(activeSuiteId)
      ) || safeRooms[0]
    );
  }, [activeSuiteId]);

  const roomName = getRoomName(activeSuite, language);

  const roomPrice = Number(activeSuite?.price) || 2500;

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 1;

    const start = new Date(`${checkIn}T00:00:00`);
    const end = new Date(`${checkOut}T00:00:00`);

    const difference =
      (end.getTime() - start.getTime()) /
      (1000 * 60 * 60 * 24);

    return difference > 0 ? Math.round(difference) : 1;
  }, [checkIn, checkOut]);

  const totalAmount = nights * roomPrice;

  const refCode = useMemo(() => {
    const seed = `${checkIn}-${checkOut}-${activeSuite?.id || 1}`;

    let hash = 0;

    for (let i = 0; i < seed.length; i += 1) {
      hash = (hash * 31 + seed.charCodeAt(i)) % 9000;
    }

    return `EE-${1000 + Math.abs(hash)}`;
  }, [checkIn, checkOut, activeSuite]);

  const handleSuiteChange = (value) => {
    setSuiteId(value);

    if (onSelectSuite) {
      onSelectSuite(value);
    }

    setChecked(false);
    setHeld(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!checkIn || !checkOut || checkOut <= checkIn) {
      return;
    }

    setChecked(true);
    setHeld(false);
  };

  return (
    <div className="booking-shell wrap">
      <form className="booking" onSubmit={handleSubmit}>
        <div className="booking-intro">
          <small>{translations.availability}</small>
          {translations.plan}
        </div>

        <div className="field">
          <label htmlFor="booking-checkin">
            {translations.checkin}
          </label>

          <input
            id="booking-checkin"
            type="date"
            min={getTodayISO(0)}
            required
            value={checkIn}
            onChange={(event) => {
              const nextIn = event.target.value;

              setCheckIn(nextIn);

              if (checkOut <= nextIn) {
                const nextDate = new Date(
                  `${nextIn}T00:00:00`
                );

                nextDate.setDate(nextDate.getDate() + 1);

                const year = nextDate.getFullYear();
                const month = String(
                  nextDate.getMonth() + 1
                ).padStart(2, "0");
                const day = String(
                  nextDate.getDate()
                ).padStart(2, "0");

                setCheckOut(`${year}-${month}-${day}`);
              }

              setChecked(false);
              setHeld(false);
            }}
          />
        </div>

        <div className="field">
          <label htmlFor="booking-checkout">
            {translations.checkout}
          </label>

          <input
            id="booking-checkout"
            type="date"
            min={checkIn || getTodayISO(1)}
            required
            value={checkOut}
            onChange={(event) => {
              setCheckOut(event.target.value);
              setChecked(false);
              setHeld(false);
            }}
          />
        </div>

        <div className="field">
          <label htmlFor="booking-guests">
            {translations.guests}
          </label>

          <select
            id="booking-guests"
            value={guests}
            onChange={(event) => {
              setGuests(event.target.value);
              setChecked(false);
              setHeld(false);
            }}
          >
            {[1, 2, 3, 4].map((number) => (
              <option key={number} value={number}>
                {number} {translations.guest}
                {number > 1 &&
                translations.guest === "Guest"
                  ? "s"
                  : ""}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="booking-suite">
            {translations.suiteLabel}
          </label>

          <select
            id="booking-suite"
            value={activeSuiteId}
            onChange={(event) =>
              handleSuiteChange(event.target.value)
            }
          >
            {safeRooms.map((room) => (
              <option key={room.id} value={room.id}>
                {getRoomName(room, language)}
              </option>
            ))}
          </select>
        </div>

        <button className="btn btn-amber" type="submit">
          {translations.check} <span>→</span>
        </button>

        <p className="booking-hint">
          {translations.bookingHint}
        </p>
      </form>

      {checked && (
        <div className="booking-result" role="status">
          <div>
            <strong>
              {translations.bookingConfirmedTitle} · {roomName}
            </strong>

            <p>
              {held
                ? `${translations.holdConfirmed} (${refCode})`
                : `${translations.bookingConfirmedMsg} ${refCode} · ${nights} ${
                    nights > 1
                      ? translations.nightsLabel
                      : translations.nightLabel
                  }`}
            </p>
          </div>

          <div className="booking-price">
            <div>
              <span>{translations.estimatedTotal}</span>

              <b>
                ₹{totalAmount.toLocaleString("en-IN")}
              </b>
            </div>

            {!held && (
              <button
                type="button"
                className="btn btn-amber btn-sm"
                onClick={() => setHeld(true)}
              >
                {translations.reserveNow} →
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
