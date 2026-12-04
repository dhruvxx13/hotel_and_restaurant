import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PageHero from '../../Components/PageHero/PageHero';
import BookingBar from '../../Components/BookingBar/BookingBar';
import { images, rooms } from '../Data/siteData';
import './Rooms.css';

export default function Rooms({ t, language, standalone = true }) {
  const { roomId } = useParams();
  const detailRoom = roomId ? rooms.find((room) => room.id === roomId) : null;

  const [selectedSuiteId, setSelectedSuiteId] = useState(
    detailRoom ? detailRoom.id : rooms[0].id
  );
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);

  useEffect(() => {
    if (detailRoom) {
      setSelectedSuiteId(detailRoom.id);
      setActiveGalleryIdx(0);
    }
  }, [detailRoom]);

  const r = t.rooms;

  const handleSelectSuite = (id) => {
    setSelectedSuiteId(id);
    document
      .getElementById('rooms-booking')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  if (detailRoom) {
    const info = detailRoom[language];
    const gallery = detailRoom.gallery || [detailRoom.image];
    const whatsappHref = `https://wa.me/919829055192?text=${encodeURIComponent(
      `Hello Elite Escape, I would like to book the ${info.name} (From ₹${detailRoom.price.toLocaleString(
        'en-IN'
      )}/night).`
    )}`;

    return (
      <>
        <PageHero
          tag={info.view}
          title={info.name}
          subtitle={info.shortDesc}
          image={detailRoom.image}
        />

        <section className="section bg-heritage-pattern">
          <div className="wrap">
            <div className="room-detail-back">
              <Link className="back-link" to="/rooms">
                ← Back to All Rooms
              </Link>
            </div>

            <div className="room-detail-grid">
              <div className="room-gallery-col">
                <div className="room-main-photo">
                  <img
                    src={gallery[activeGalleryIdx] || detailRoom.image}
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
                        aria-label={`View photo ${idx + 1} of ${info.name}`}
                      >
                        <img src={src} alt="" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="room-info-card">
                <span className="eyebrow">{info.view}</span>
                <h2>{info.name}</h2>
                <div className="title-bar left" />
                <div className="room-detail-price">
                  From ₹{detailRoom.price.toLocaleString('en-IN')}
                  <span>{r.perNight}</span>
                </div>
                <p className="body-copy">{info.desc}</p>

                <div className="room-specs">
                  <span>Suite Size: {detailRoom.size}</span>
                  <span>Max Guests: {detailRoom.maxGuests}</span>
                </div>

                <h3>Room Amenities</h3>
                <div className="amenity-pills">
                  {info.amenities.map((amenity) => (
                    <span key={amenity}>{amenity}</span>
                  ))}
                </div>

                <div className="room-detail-actions">
                  <a
                    className="btn btn-amber"
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Book Now via WhatsApp →
                  </a>
                  <button
                    type="button"
                    className="btn btn-outline-red"
                    onClick={() => handleSelectSuite(detailRoom.id)}
                  >
                    Check Dates Below
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div id="rooms-booking" className="rooms-booking-band">
          <BookingBar
            t={t}
            language={language}
            selectedSuiteId={selectedSuiteId}
            onSelectSuite={setSelectedSuiteId}
          />
        </div>
      </>
    );
  }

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

      <section id="rooms" className="section bg-heritage-pattern">
        <div className="wrap">
          <div className="section-header-center">
            <span className="eyebrow">{r.tag}</span>
            <h2>{r.title}</h2>
            <div className="title-bar" />
            <p>{r.subtitle}</p>
          </div>

          <div className="cards">
            {rooms.map((room) => {
              const info = room[language];
              return (
                <article className="suite-card" key={room.id}>
                  <div className="suite-thumb">
                    <img src={room.image} alt={info.name} loading="lazy" />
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
                        <span key={amenity}>{amenity}</span>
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
                        <Link
                          className="btn btn-outline-red btn-sm"
                          to={`/rooms/${room.id}`}
                        >
                          {r.detailsBtn}
                        </Link>
                        {standalone && (
                          <button
                            type="button"
                            className="btn btn-amber btn-sm"
                            onClick={() => handleSelectSuite(room.id)}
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

      {standalone && (
        <div id="rooms-booking" className="rooms-booking-band">
          <BookingBar
            t={t}
            language={language}
            selectedSuiteId={selectedSuiteId}
            onSelectSuite={setSelectedSuiteId}
          />
        </div>
      )}
    </>
  );
}
