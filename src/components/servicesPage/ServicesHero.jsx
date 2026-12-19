
import { FaHome } from "react-icons/fa";
import "./ServicesHero.css";

function ServicesHero() {
  return (
    <section className="services-hero">
      <div className="services-hero-overlay"></div>

      <div className="services-hero-container">
        <div className="services-breadcrumb">
          <a href="/">
            <FaHome className="breadcrumb-home-icon" />
            Home
          </a>

          <span>›</span>

          <span className="breadcrumb-current">Services</span>
        </div>

        <h1>Our Services</h1>

        <p>
          Comprehensive engineering, construction, and infrastructure
          solutions delivered with quality, precision and reliability.
        </p>
      </div>
    </section>
  );
}

export default ServicesHero;
