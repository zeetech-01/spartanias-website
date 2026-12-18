import React from "react";
import { FaArrowRight, FaPhoneAlt } from "react-icons/fa";
import "./FAQCTA.css";

const FAQCTA = () => {
  return (
    <section className="faq-cta-section">
      <div className="faq-cta-pattern"></div>

      <div className="faq-cta-container">
        {/* LEFT: CONTENT */}
        <div className="faq-cta-content">
          <div className="faq-cta-label">
            <span className="faq-cta-label-line"></span>
            <span>HAVE A QUESTION?</span>
          </div>

          <h2>Let's help you find the right solution.</h2>

          <p>
            Still have questions about our engineering services?
            Get in touch with our team and we'll be happy to assist.
          </p>
        </div>

        {/* RIGHT: BUTTONS */}
        <div className="faq-cta-actions">
          <a
            href="/contact#contact-info"
            className="faq-cta-quote-btn"
          >
            Request a quote
            <FaArrowRight />
          </a>

          <a
            href="tel:+2348029189814"
            className="faq-cta-call-btn"
          >
            Call us
            <FaPhoneAlt />
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQCTA;