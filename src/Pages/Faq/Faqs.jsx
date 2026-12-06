
import React, { useState } from "react";
import "./Faqs.css";

const faqData = [
  {
    category: "General",
    question: "Where is Elite Escape Hotel & Restaurant located?",
    answer:
      "Elite Escape Hotel & Restaurant is located in the beautiful Aravalli Foothills, Udaipur, Rajasthan. Our property offers a peaceful and luxurious atmosphere."
  },
  {
    category: "General",
    question: "What makes Elite Escape special?",
    answer:
      "Elite Escape offers luxury accommodation, fine dining, beautiful surroundings, personalized hospitality and premium facilities for a memorable stay."
  },
  {
    category: "Booking",
    question: "How can I book a room?",
    answer:
      "You can book your stay by contacting our reservation team through phone, email or by using the Book Now option on our website."
  },
  {
    category: "Booking",
    question: "What is the check-in and check-out time?",
    answer:
      "Our standard check-in time is 2:00 PM. Please contact our team for check-out timings and special arrangements."
  },
  {
    category: "Rooms",
    question: "What types of rooms are available?",
    answer:
      "We offer beautifully designed luxury rooms and heritage-inspired suites with comfortable interiors and modern amenities."
  },
  {
    category: "Rooms",
    question: "Are the rooms suitable for families?",
    answer:
      "Yes, our rooms are designed to provide a comfortable experience for couples, families and individual travellers."
  },
  {
    category: "Restaurant",
    question: "Does the hotel have an in-house restaurant?",
    answer:
      "Yes, Elite Escape features an in-house restaurant offering a delightful dining experience with carefully prepared dishes."
  },
  {
    category: "Restaurant",
    question: "What are the restaurant opening hours?",
    answer:
      "Our dining service is available from 7:30 AM to 11:00 PM."
  },
  {
    category: "Facilities",
    question: "Does the hotel provide Wi-Fi?",
    answer:
      "Yes, Wi-Fi facilities are available for guests. Please contact reception if you need assistance connecting."
  },
  {
    category: "Facilities",
    question: "Is parking available at the property?",
    answer:
      "Please contact our hotel team to confirm parking availability and arrangements before your arrival."
  },
  {
    category: "Payment",
    question: "What payment methods are accepted?",
    answer:
      "Please contact our reservation team for information about accepted payment methods and booking policies."
  },
  {
    category: "Booking",
    question: "Can I cancel or modify my reservation?",
    answer:
      "Cancellation and modification policies may vary depending on your booking. Please contact our reservation team for assistance."
  }
];

const categories = [
  "All",
  "General",
  "Booking",
  "Rooms",
  "Restaurant",
  "Facilities",
  "Payment"
];

function FAQs() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredFAQs = faqData.filter((faq) => {
    const matchesCategory =
      activeCategory === "All" || faq.category === activeCategory;

    const matchesSearch =
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="faqs-page">

      {/* FAQ HERO */}
      <section className="faq-hero">
        <div className="faq-hero-overlay"></div>

        <div className="faq-hero-content">
          <span className="faq-tag">
            ELITE ESCAPE · GUEST SUPPORT
          </span>

          <h1>
            Frequently Asked <br />
            <span>Questions</span>
          </h1>

          <p>
            Everything you need to know about your stay,
            dining experience and luxury hospitality at Elite Escape.
          </p>

          <a href="#faq-section" className="faq-hero-btn">
            EXPLORE FAQs <span>→</span>
          </a>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="faq-section" id="faq-section">

        <div className="faq-heading">
          <span className="faq-small-title">WE ARE HERE TO HELP</span>

          <h2>
            How Can We <span>Help You?</span>
          </h2>

          <p>
            Find answers to common questions about Elite Escape Hotel
            & Restaurant.
          </p>
        </div>

        {/* SEARCH */}
        <div className="faq-search">
          <span>⌕</span>
          <input
            type="text"
            placeholder="Search your questions here..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setActiveIndex(null);
            }}
          />
        </div>

        {/* CATEGORY FILTER */}
        <div className="faq-categories">
          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category ? "active" : ""
              }
              onClick={() => {
                setActiveCategory(category);
                setActiveIndex(null);
              }}
            >
              {category}
            </button>
          ))}
        </div>

        {/* FAQ ACCORDION */}
        <div className="faq-container">

          {filteredFAQs.length > 0 ? (
            filteredFAQs.map((faq, index) => (
              <div
                className={`faq-item ${
                  activeIndex === index ? "faq-active" : ""
                }`}
                key={index}
              >
                <button
                  className="faq-question"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={activeIndex === index}
                >
                  <span className="faq-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="faq-question-text">
                    {faq.question}
                  </span>

                  <span className="faq-icon">
                    {activeIndex === index ? "−" : "+"}
                  </span>
                </button>

                <div
                  className={`faq-answer ${
                    activeIndex === index ? "show" : ""
                  }`}
                >
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))
          ) : (
            <div className="faq-no-result">
              <h3>No Questions Found</h3>
              <p>Try searching with another keyword.</p>
            </div>
          )}

        </div>
      </section>

      {/* CONTACT SUPPORT */}
      <section className="faq-contact">
        <div className="faq-contact-content">
          <span>STILL HAVE QUESTIONS?</span>

          <h2>
            We're Always Happy <br />
            <em>To Help You.</em>
          </h2>

          <p>
            Can't find the answer you're looking for?
            Our hospitality team is ready to assist you.
          </p>

          <a href="/#/contact" className="faq-contact-btn">
            CONTACT US <span>→</span>
          </a>
        </div>

        <div className="faq-contact-card">
          <div className="faq-contact-icon">✦</div>
          <h3>Elite Escape</h3>
          <p>Hotel & Restaurant</p>

          <div className="faq-contact-line"></div>

          <p className="faq-contact-message">
            Your comfort, our priority.
            Experience luxury hospitality with us.
          </p>
        </div>
      </section>

    </div>
  );
}

export default FAQs;
