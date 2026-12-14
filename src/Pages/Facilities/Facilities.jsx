import React from 'react';
import PageHero from '../../Components/PageHero/PageHero';
import { images } from '../Data/siteData';
import './Facilities.css';

const defaultFacilities = [
  {
    num: '01',
    hours: '7:00 AM – 11:00 PM',
    title: 'Fine Dining Restaurant',
    desc: 'Enjoy freshly prepared regional specialties, multi-cuisine dishes, and signature beverages in an elegant dining ambiance.'
  },
  {
    num: '02',
    hours: '6:30 AM – 9:00 PM',
    title: 'Swimming Pool & Lounge',
    desc: 'Relax by our serene outdoor pool with comfortable sun loungers, fresh towels, and refreshing poolside service.'
  },
  {
    num: '03',
    hours: '24 Hours',
    title: '24/7 Room Service',
    desc: 'Order delicious meals, snacks, and beverages straight to your room at any hour of the day or night.'
  },
  {
    num: '04',
    hours: '24 Hours',
    title: 'High-Speed Wi-Fi',
    desc: 'Stay seamlessly connected across all rooms, dining areas, and lounges with complimentary high-speed internet.'
  },
  {
    num: '05',
    hours: '24 Hours',
    title: 'Valet & Secure Parking',
    desc: 'Hassle-free arrival with complimentary valet assistance and spacious, 24/7 monitored on-site parking.'
  },
  {
    num: '06',
    hours: '8:00 AM – 10:00 PM',
    title: 'Banquet & Event Hall',
    desc: 'Host memorable celebrations, family gatherings, and corporate meetings with customized catering and decor support.'
  },
  {
    num: '07',
    hours: '6:00 AM – 10:00 PM',
    title: 'Fitness & Wellness Center',
    desc: 'Keep up with your wellness routine using modern cardio and strength equipment in a calm, air-conditioned space.'
  },
  {
    num: '08',
    hours: '24 Hours',
    title: 'Front Desk & Concierge',
    desc: 'Round-the-clock assistance for smooth check-in, travel arrangements, local sightseeing, and luggage care.'
  },
  {
    num: '09',
    hours: '7:00 AM – 9:00 PM',
    title: 'Laundry & Housekeeping',
    desc: 'Daily meticulous housekeeping along with same-day laundry and pressing services for a worry-free stay.'
  }
];

export default function Facilities({ t, standalone = true }) {
  const f = t?.facility || {};
  const items = f.items?.length > 0 ? f.items : defaultFacilities;

  return (
    <>
      {standalone && (
        <PageHero
          tag={f.tag || 'Our Facilities'}
          title={f.title || 'Facilities & Services'}
          subtitle={
            f.subtitle ||
            'Everything you need for a comfortable and memorable stay.'
          }
          image={images.pool}
        />
      )}

      <section id="facilities" className="section bg-heritage-pattern facilities-section">
        <div className="wrap">

          <div className="section-header-center facilities-heading">
            <span className="eyebrow">
              {f.tag || 'Our Facilities'}
            </span>

            <h2>
              {f.title || 'Facilities & Services'}
            </h2>

            <div className="title-bar" />

            <p>
              {f.subtitle ||
                'Enjoy thoughtful amenities and warm hospitality throughout your stay.'}
            </p>
          </div>

          <div className="facility-grid">
            {items.map((item, index) => (
              <article className="facility-card" key={item.num || index}>

                <div className="facility-top">
                  <span className="facility-num">
                    {item.num || String(index + 1).padStart(2, '0')}
                  </span>

                  {item.hours && (
                    <span className="facility-hours">
                      {item.hours}
                    </span>
                  )}
                </div>

                <div className="facility-icon" aria-hidden="true">
                  {[
                    '✦',
                    '♨',
                    '✧',
                    '◆',
                    '◇',
                    '★',
                    '✺',
                    '❖',
                    '✥'
                  ][index % 9]}
                </div>

                <h3>{item.title}</h3>

                <p>{item.desc}</p>

                <span className="facility-bottom-line" />
              </article>
            ))}
          </div>

          {items.length === 0 && (
            <p className="facility-empty">
              Facility information will be available soon.
            </p>
          )}

        </div>
      </section>
    </>
  );
}