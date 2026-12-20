
import { FaHouse, FaChevronRight } from "react-icons/fa6";
import "./AboutHero.css";

function AboutHero() {
  return (
    <section className="about-hero-wrapper">
      <div className="about-hero-sticky">
        <div className="about-hero-background"></div>
        <div className="about-hero-overlay"></div>

        <div className="about-hero-content">
          {/* BREADCRUMB */}
          <div className="about-breadcrumb">
            <a href="/" className="breadcrumb-home">
              <FaHouse className="breadcrumb-home-icon" />
              <span>Home</span>
            </a>

            <FaChevronRight className="breadcrumb-separator" />

            <span className="breadcrumb-current">
              About Us
            </span>
          </div>

          {/* HERO TEXT */}
          <h1>
            About <span className="spart_color">Spartanias</span>
          </h1>

          <p>
  Delivering dependable engineering solutions through expertise,
  quality and accountability.
</p>
        </div>
      </div>
    </section>
  );
}

export default AboutHero;
