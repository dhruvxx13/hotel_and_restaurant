
import React, { useState } from 'react';

import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUpRight,
  Send,
  CheckCircle2
} from 'lucide-react';

import PageHero from '../../Components/PageHero/PageHero';
import { images } from '../Data/siteData';
import './Contact.css';

export default function Contact({ t, standalone = true }) {

  const c = t?.contact || {};

  const [enquiryRef, setEnquiryRef] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  // CONTACT FORM SUBMIT
  const handleSubmit = (e) => {
    e.preventDefault();

    const reference = `EE-MSG-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    setEnquiryRef(reference);
  };

  // CONTACT DETAILS
  const details = [
    {
      icon: MapPin,
      title: c.address || 'Our Address',
      value: c.addressText || 'Visit Elite Escape Hotel & Restaurant'
    },
    {
      icon: Phone,
      title: c.phoneLabel || 'Phone Number',
      value: c.phoneText || 'Contact Us'
    },
    {
      icon: Mail,
      title: c.email || 'Email Address',
      value: c.emailText || 'info@eliteescape.com'
    },
    {
      icon: Clock,
      title: c.hours || 'Working Hours',
      value: c.hoursText || 'Open 24 Hours'
    }
  ];

  return (
    <>
      {standalone && (
        <PageHero
          tag={c.tag || 'Contact Us'}
          title={c.title || 'Get In Touch'}
          subtitle={c.subtitle || 'We would love to hear from you.'}
          image={images.hotel}
        />
      )}

      <section id="contact" className="contact-luxury">

        {/* CONTACT INTRO */}

        <div className="contact-top">

          <div className="contact-intro">

            <span className="contact-eyebrow">
              <span></span>
              {c.tag || 'Contact Us'}
            </span>

            <h2>
              Let's Start a
              <br />
              <em>Conversation.</em>
            </h2>

            <div className="contact-line"></div>

            <p>
              {c.text ||
                'We are always happy to assist you. Contact Elite Escape Hotel & Restaurant for any enquiries.'}
            </p>

          </div>

          <div className="contact-side-note">

            <span>01 — GET IN TOUCH</span>

            <p>
              Exceptional hospitality begins with
              a simple conversation.
            </p>

          </div>

        </div>

        {/* CONTACT LAYOUT */}

        <div className="contact-layout">

          {/* LEFT INFORMATION PANEL */}

          <div className="contact-info-panel">

            <div className="info-heading">

              <span>WE WOULD LOVE TO HEAR FROM YOU</span>

              <h3>Connect With Us</h3>

              <p>
                Have a question or planning your next visit?
                Our team is here to help.
              </p>

            </div>

            <div className="contact-info-list">

              {details.map((item, index) => {

                const Icon = item.icon;

                return (
                  <div
                    className="contact-info-item"
                    key={index}
                  >

                    <div className="contact-icon">
                      <Icon size={20} strokeWidth={1.5} />
                    </div>

                    <div>
                      <span>{item.title}</span>
                      <p>{item.value}</p>
                    </div>

                    <ArrowUpRight size={17} />

                  </div>
                );

              })}

            </div>

            <div className="contact-decoration">

              <span>HOSPITALITY</span>
              <span>·</span>
              <span>COMFORT</span>
              <span>·</span>
              <span>EXCELLENCE</span>

            </div>

          </div>

          {/* RIGHT CONTACT FORM */}

          <div className="contact-form-panel">

            <div className="form-heading">

              <span>02 — SEND AN ENQUIRY</span>

              <h3>How Can We Help?</h3>

              <p>
                Fill out the form and let us know
                how we can assist you.
              </p>

            </div>

            <form onSubmit={handleSubmit}>

              {/* NAME AND EMAIL */}

              <div className="contact-input-row">

                <div className="luxury-field">

                  <label htmlFor="contact-name">
                    Your Name *
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Enter your name"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setEnquiryRef('');
                    }}
                  />

                </div>

                <div className="luxury-field">

                  <label htmlFor="contact-email">
                    Email Address *
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    placeholder="Enter your email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setEnquiryRef('');
                    }}
                  />

                </div>

              </div>

              {/* PHONE */}

              <div className="luxury-field">

                <label htmlFor="contact-phone">
                  Phone Number *
                </label>

                <input
                  id="contact-phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  autoComplete="tel"
                  required
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    setEnquiryRef('');
                  }}
                />

              </div>

              {/* MESSAGE */}

              <div className="luxury-field">

                <label htmlFor="contact-message">
                  Your Message *
                </label>

                <textarea
                  id="contact-message"
                  placeholder="Tell us how we can help..."
                  rows="5"
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setEnquiryRef('');
                  }}
                />

              </div>

              {/* SUBMIT BUTTON */}

              <div className="contact-submit-area">

                <button
                  type="submit"
                  className="luxury-submit"
                >

                  <span>
                    {c.send || 'Send Enquiry'}
                  </span>

                  <Send size={17} />

                </button>

                <span className="form-privacy">
                  We appreciate your interest.
                </span>

              </div>

              {/* SUCCESS MESSAGE */}

              {enquiryRef && (

                <div className="luxury-success" role="status">

                  <CheckCircle2 size={21} />

                  <div>

                    <strong>Enquiry received!</strong>

                    <p>
                      Reference: {enquiryRef}
                    </p>

                  </div>

                </div>

              )}

            </form>

          </div>

        </div>

      </section>
    </>
  );
}
