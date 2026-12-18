import React from "react";
import { FaHome } from "react-icons/fa";
import "./FAQHero.css";

const FAQHero = () => {
  return (
    <section className="faq-hero">
      {/* Dark overlay */}
      <div className="faq-hero-overlay"></div>

      <div className="faq-hero-container">
        {/* Breadcrumb */}
        <div className="faq-breadcrumb">
          <a href="/" className="faq-home-link">
            <FaHome className="faq-home-icon" />
            <span>Home</span>
          </a>

          <span className="faq-breadcrumb-separator">/</span>
          <span className="faq-breadcrumb-current">FAQ</span>
        </div>

        {/* Hero Content */}
        <div className="faq-hero-content">
          <div className="faq-hero-label">
            <span className="faq-hero-line"></span>
            <span>FAQ</span>
          </div>

          <h1>Common questions.</h1>

          <p>
            Quick answers about Spartanias and how to work with us.
            Can't find what you need? Send us an enquiry.
          </p>

          <a href="/contact" className="faq-hero-btn">
            Ask a question
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQHero;