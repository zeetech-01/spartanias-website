
import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";

import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaCheck,
} from "react-icons/fa";

import "./ContactInfo.css";

const availableServices = [
  "Wastewater Treatment Plant (E.T.P.)",
  "Industrial Water Treatment Plant",
  "Domestic Water Treatment Plant",
  "Cooling Tower Installation",
  "Building Plumbing Pipes Laying Work",
  "Ammonia Compressor Overhauling Work",
  "Argon Welding Construction Work",
  "Borehole Drilling Construction Work",
  "Reverse Osmosis (RO) Water Treatment Plant",
  "Industrial Pipework and Plumbing",
  "Other",
];

function ContactInfo() {
  const [searchParams] = useSearchParams();

  const requestedService = searchParams.get("service") || "";

  const [selectedService, setSelectedService] = useState(
    requestedService
  );

  const isRequestedService =
    requestedService.trim().length > 0;

  // SCROLL TO GET IN TOUCH WHEN A SERVICE IS REQUESTED
  useEffect(() => {
    if (isRequestedService) {
      const timer = setTimeout(() => {
        document.getElementById("contact-info")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);

      return () => clearTimeout(timer);
    }
  }, [isRequestedService]);

  return (
    <section id="contact-info" className="contact-info-section">
      <div className="contact-info-container">

        {/* LEFT: CONTACT DETAILS */}
        <div className="contact-info-left">

          <div className="contact-section-heading">

            <span className="contact-section-label">
              GET IN TOUCH
            </span>

            {/* SELECTED SERVICE */}
            {isRequestedService && (
              <div className="requested-service-display">
                <span>YOUR SELECTED SERVICE</span>
                <h3>{requestedService}</h3>
              </div>
            )}

            <h2>How can we help?</h2>

          </div>

          <div className="contact-info-items">

            {/* PHONE */}
            <div className="contact-info-item">
              <div className="contact-info-icon">
                <FaPhone />
              </div>

              <div className="contact-info-text">
                <span className="contact-info-category">CALL</span>
                <a href="tel:+234XXXXXXXXXX">
                  +234 XXX XXX XXXX
                </a>
              </div>
            </div>

            {/* EMAIL */}
            <div className="contact-info-item">
              <div className="contact-info-icon">
                <FaEnvelope />
              </div>

              <div className="contact-info-text">
                <span className="contact-info-category">EMAIL</span>
                <a href="mailto:info@spartanias.com">
                  info@spartanias.com
                </a>
              </div>
            </div>

            {/* ADDRESS */}
            <div className="contact-info-item">
              <div className="contact-info-icon">
                <FaMapMarkerAlt />
              </div>

              <div className="contact-info-text">
                <span className="contact-info-category">ADDRESS</span>
                <p>
                  Company address will be updated soon.
                </p>
              </div>
            </div>

          </div>

          {/* HELPFUL TO INCLUDE */}
          <div className="contact-help-box">
            <h3>Helpful to include</h3>

            <ul>
              <li>
                <FaCheck />
                <span>Your location and the type of site</span>
              </li>

              <li>
                <FaCheck />
                <span>
                  The water or effluent involved and approximate volumes
                </span>
              </li>

              <li>
                <FaCheck />
                <span>
                  Existing equipment, timeline and any quality or regulatory targets
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* RIGHT: ENQUIRY FORM */}
        <div className="contact-form-card">

          <h2>Send an enquiry</h2>

          <form className="contact-form">

            <div className="contact-form-row">

              <div className="contact-form-group">
                <label htmlFor="fullName">
                  Full name <span>*</span>
                </label>

                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  required
                />
              </div>

              <div className="contact-form-group">
                <label htmlFor="organisation">
                  Organisation
                </label>

                <input
                  type="text"
                  id="organisation"
                  name="organisation"
                />
              </div>

            </div>

            <div className="contact-form-row">

              <div className="contact-form-group">
                <label htmlFor="email">
                  Email <span>*</span>
                </label>

                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                />
              </div>

              <div className="contact-form-group">
                <label htmlFor="phone">
                  Phone
                </label>

                <input
                  type="tel"
                  id="phone"
                  name="phone"
                />
              </div>

            </div>

            {/* SERVICE SELECTION */}
            <div className="contact-form-group">

              <label htmlFor="service">
                Service <span>*</span>
              </label>

              <select
                id="service"
                name="service"
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                required
              >
                <option value="" disabled>
                  Select a service
                </option>

                {isRequestedService &&
                  !availableServices.includes(requestedService) && (
                    <option value={requestedService}>
                      {requestedService}
                    </option>
                  )}

                {availableServices.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}

              </select>

            </div>

            {/* MESSAGE */}
            <div className="contact-form-group">

              <label htmlFor="message">
                Message <span>*</span>
              </label>

              <textarea
                id="message"
                name="message"
                rows="7"
                required
              ></textarea>

            </div>

            <p className="contact-privacy-text">
              We use your details only to respond to your enquiry.
            </p>

            <button type="submit" className="contact-submit-btn">
              Send enquiry <span>→</span>
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}

export default ContactInfo;
