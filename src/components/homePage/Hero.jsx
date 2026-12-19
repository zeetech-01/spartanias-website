
import { useEffect, useState } from "react";
import "./Hero.css";

const slides = [
  {
    subtitle: "SPARTANIAS TECHNICAL ENGINEERING",
    title: "Engineering Excellence Through Precision",
    description:
      "Delivering dependable construction, welding and fabrication solutions for industrial projects.",
    image: "/images/hero1.jpg",
  },
  {
    subtitle: "MECHANICAL ENGINEERING SOLUTIONS",
    title: "Building Systems That Keep Industry Moving",
    description:
      "Specialised cooling tower installation, mechanical works and industrial engineering services.",
    image: "/images/hero2.jpg",
  },
  {
    subtitle: "WATER TREATMENT & PLUMBING",
    title: "Reliable Solutions for Every Project",
    description:
      "Providing water treatment, plumbing and industrial piping solutions you can depend on.",
    image: "/images/hero3.jpg",
  },
];

function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero">

      {slides.map((slide, index) => (
        <div
          key={index}
          className={`hero-slide ${
            currentSlide === index ? "active" : ""
          }`}
          style={{
            backgroundImage: `url(${slide.image})`,
          }}
        />
      ))}

      <div className="hero-overlay"></div>

      <div className="hero-content" key={currentSlide}>
        <p className="hero-subtitle">
          {slides[currentSlide].subtitle}
        </p>

        <h1>{slides[currentSlide].title}</h1>

        <p className="hero-description">
          {slides[currentSlide].description}
        </p>

        <div className="hero-buttons">
          <a href="/services" className="hero-btn">
            Explore Our Services
          </a>

          <a href="/contact" className="hero-btn hero-btn-outline">
            Get a Quote
          </a>
        </div>
      </div>

      <div className="hero-indicators">
        {slides.map((slide, index) => (
          <button
            key={index}
            className={currentSlide === index ? "active" : ""}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

    </section>
  );
}

export default Hero;
