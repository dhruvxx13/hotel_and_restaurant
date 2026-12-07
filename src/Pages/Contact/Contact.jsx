
import React, { useState } from 'react';
import { motion } from 'framer-motion';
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
  const c = t.contact;

  const [enquiryRef, setEnquiryRef] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  // WHATSAPP BOOKING REQUEST
  const handleSubmit = (e) => {
    e.preventDefault();

    // Your WhatsApp number with India country code
    const whatsappNumber = '918320280558';

    const reference = `EE-MSG-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    const whatsappMessage = `
Hello Elite Escape!

I would like to make a booking enquiry.

Booking Reference: ${reference}

Customer Details:

Name: ${name}
Email: ${email}
Phone: ${phone}

Message:
${message}

Thank you!
Elite Escape
    `;

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    setEnquiryRef(reference);

    window.open(whatsappURL, '_blank');
  };

  const details = [
    {
      icon: MapPin,
      title: c.address,
      value: c.addressText,
    },
    {
      icon: Phone,
      title: c.phoneLabel,
      value: c.phoneText,
    },
    {
      icon: Mail,
      title: c.email,
      value: c.emailText,
    },
    {
      icon: Clock,
      title: c.hours,
      value: c.hoursText,
    },
  ];

  return (
    <>
      {standalone && (
        <PageHero
          tag={c.tag}
          title={c.title}
          subtitle={c.subtitle}
          image={images.hotel}
        />
      )}

      <section id="contact" className="contact-luxury">

        {/* CONTACT INTRO */}

        <div className="contact-top">

          <motion.div
            className="contact-intro"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="contact-eyebrow">
              <span /> {c.tag}
            </span>

            <h2>
              Let's Start a
              <br />
              <em>Conversation.</em>
            </h2>

            <div className="contact-line" />

            <p>{c.text}</p>
          </motion.div>

          <motion.div
            className="contact-side-note"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <span>01 — GET IN TOUCH</span>

            <p>
              Exceptional hospitality begins with
              a simple conversation.
            </p>
          </motion.div>

        </div>

        {/* CONTACT LAYOUT */}

        <div className="contact-layout">

          {/* LEFT INFORMATION PANEL */}

          <motion.div
            className="contact-info-panel"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >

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
                  <motion.div
                    className="contact-info-item"
                    key={item.title}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.12 }}
                  >

                    <div className="contact-icon">
                      <Icon size={20} strokeWidth={1.5} />
                    </div>

                    <div>
                      <span>{item.title}</span>
                      <p>{item.value}</p>
                    </div>

                    <ArrowUpRight size={17} />

                  </motion.div>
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

          </motion.div>

          {/* RIGHT CONTACT FORM */}

          <motion.div
            className="contact-form-panel"
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >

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
                  <span>Send Booking Request</span>
                  <Send size={17} />
                </button>

                <span className="form-privacy">
                  We appreciate your interest.
                </span>

              </div>

              {/* SUCCESS MESSAGE */}

              {enquiryRef && (
                <motion.div
                  className="luxury-success"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="status"
                >
                  <CheckCircle2 size={21} />

                  <div>
                    <strong>WhatsApp enquiry prepared!</strong>

                    <p>
                      Reference: {enquiryRef}
                    </p>
                  </div>
                </motion.div>
              )}

            </form>

          </motion.div>

        </div>

      </section>
    </>
  );
}
