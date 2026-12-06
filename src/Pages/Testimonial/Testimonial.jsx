import React from 'react';
import PageHero from '../../Components/PageHero/PageHero';
import { images } from '../Data/siteData';

export default function Terms() {
  return (
    <>
      <PageHero
        tag="Policies"
        title="Terms & Conditions"
        subtitle="Reservation guidelines, check-in policies, and guest provisions at Elite Escape Hotel & Restaurant."
        image={images.hotel}
      />

      <section className="section bg-heritage-pattern">
        <div className="wrap">
          <div
            style={{
              background: '#ffffff',
              borderRadius: '14px',
              padding: '36px',
              border: '1px solid var(--border)',
              boxShadow: 'var(--shadow-md)',
              maxWidth: '880px',
              margin: '0 auto',
            }}
          >
            <h2>Check-In &amp; Check-Out</h2>
            <p className="body-copy">
              Standard check-in time is 14:00 and check-out time is 11:00. Valid government-issued photo identification is required for all adult guests upon arrival.
            </p>

            <h2 style={{ marginTop: 28 }}>Reservations &amp; Cancellations</h2>
            <p className="body-copy">
              Direct room bookings may be modified or cancelled up to 48 hours prior to arrival without penalty, subject to seasonal peak dates.
            </p>

            <h2 style={{ marginTop: 28 }}>Restaurant &amp; Event Spaces</h2>
            <p className="body-copy">
              Our multi-cuisine restaurant welcomes both resident and non-resident guests daily from 07:30 to 23:00. Private event lawn and banquet hall bookings require advance confirmation.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
