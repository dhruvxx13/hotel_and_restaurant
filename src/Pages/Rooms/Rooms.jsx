import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../../Components/PageHero/PageHero';
import BookingBar from '../../Components/BookingBar/BookingBar';
import { images, rooms } from '../Data/siteData';
import './Rooms.css';

export default function Rooms({ t, language, standalone = true }) {
  const [selectedSuiteId, setSelectedSuiteId] = useState(rooms[0].id);
  const r = t.rooms;

  const handleSelectSuite = (id) => {
    setSelectedSuiteId(id);
    document
      .getElementById('rooms-booking')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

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

      <section id="rooms" className="section">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <div className="eyebrow">{r.tag}</div>
              <h2>{r.title}</h2>
            </div>
            <p className="body-copy">{r.subtitle}</p>
          </div>

          <div className="cards">
            {rooms.map((room) => {
              const info = room[language];
              return (
                <article className="suite-card" key={room.id}>
                  <img src={room.image} alt={info.name} loading="lazy" />
                  <div className="suite-body">
                    <div className="suite-meta">
                      <span>{info.view}</span>
                      <span>{room.size}</span>
                    </div>
                    <h3>{info.name}</h3>
                    <p>{info.desc}</p>
                    <div className="amenity-pills">
                      {info.amenities.map((amenity) => (
                        <span key={amenity}>{amenity}</span>
                      ))}
                    </div>
                    <div className="suite-footer">
                      <div className="suite-price">
                        <strong>₹{room.price.toLocaleString('en-IN')}</strong>
                        <small>{r.perNight}</small>
                      </div>
                      {standalone ? (
                        <button
                          type="button"
                          className="btn sm"
                          onClick={() => handleSelectSuite(room.id)}
                        >
                          {r.selectSuite} ↗
                        </button>
                      ) : (
                        <Link className="btn sm" to="/rooms">
                          {r.selectSuite} ↗
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {!standalone && (
            <div style={{ marginTop: 28 }}>
              <Link className="text-link" to="/rooms">
                {r.viewAll} <span>↗</span>
              </Link>
            </div>
          )}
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