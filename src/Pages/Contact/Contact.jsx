import React, { useState } from 'react';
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

  const handleSubmit = (e) => {
    e.preventDefault();
    setEnquiryRef(`EE-MSG-${Math.floor(1000 + Math.random() * 9000)}`);
  };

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

      <section id="contact" className="page-content bg-heritage-pattern contact-section-wrap">
        <div className="wrap contact-grid">
          <div className="section-heading-left">
            <span className="eyebrow">{c.tag}</span>
            <h2>{c.heading}</h2>
            <div className="title-bar left" />
            <p className="body-copy">{c.text}</p>
            <div className="contact-details">
              <p>
                <b>{c.address}</b>
                <br />
                {c.addressText}
              </p>
              <p>
                <b>{c.phoneLabel}</b>
                <br />
                {c.phoneText}
              </p>
              <p>
                <b>{c.email}</b>
                <br />
                {c.emailText}
              </p>
              <p>
                <b>{c.hours}</b>
                <br />
                {c.hoursText}
              </p>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="contact-name">{c.name}</label>
              <input
                id="contact-name"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setEnquiryRef('');
                }}
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-email">{c.emailLabel}</label>
              <input
                id="contact-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setEnquiryRef('');
                }}
              />
            </div>

            <div className="form-field full">
              <label htmlFor="contact-phone">{c.phoneInput}</label>
              <input
                id="contact-phone"
                type="tel"
                required
                autoComplete="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setEnquiryRef('');
                }}
              />
            </div>

            <div className="form-field full">
              <label htmlFor="contact-message">{c.message}</label>
              <textarea
                id="contact-message"
                required
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  setEnquiryRef('');
                }}
              />
            </div>

            <div className="form-field full">
              <p className="demo">{c.formDemo}</p>
              <button className="btn btn-amber" type="submit">
                {c.send} →
              </button>
              {enquiryRef && (
                <p className="notice" role="status">
                  {c.formNotice} {enquiryRef}
                </p>
              )}
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
