
import { useEffect, useRef } from "react";
import "./ServicesPreview.css";

const services = [
  {
    number: "01",
    category: "WATER TREATMENT",
    title: "Wastewater Treatment Plant",
    description:
      "Engineering and treatment solutions designed to manage wastewater and support efficient industrial operations.",
    image: "/images/spartanias_wastewater-treatment-plant.jpg",
  },
  {
    number: "02",
    category: "INDUSTRIAL ENGINEERING",
    title: "Industrial Water Treatment Plant",
    description:
      "Industrial water treatment systems designed to meet operational requirements and deliver dependable water quality.",
    image: "/images/spartanias_industrial-water-treatment-plant.jpg",
  },
  {
    number: "03",
    category: "MECHANICAL ENGINEERING",
    title: "Cooling Tower Installation",
    description:
      "Installation and technical support for cooling tower systems and related mechanical infrastructure.",
    image: "/images/spartanias_cooling-tower-installation-welding-fabrication.jpg",
  },
  {
    number: "04",
    category: "WATER TREATMENT SYSTEMS",
    title: "Reverse Osmosis (RO) Water Treatment Plant",
    description:
      "Advanced reverse osmosis water treatment systems designed to remove dissolved salts, impurities and contaminants, delivering clean, purified water for industrial and commercial applications.",
    image: "/images/spartanias_reverse-osmosis-water-treatment.jpg",
  },
];

function ServicesPreview() {
  const cardsRef = useRef([]);

  useEffect(() => {
    const cards = cardsRef.current.filter(Boolean);

    if (!cards.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("service-revealed");
          } else {
            entry.target.classList.remove("service-revealed");
          }
        });
      },
      {
        root: null,
        rootMargin: "-35% 0px -35% 0px",
        threshold: 0,
      }
    );

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="services-preview">
      <div className="services-container">

        <div className="services-heading">
          <span className="services-label">
            WHAT WE DO
          </span>

          <h2>
            Engineering, fabrication and installation
          </h2>

          <p>
            With a team focused on delivering dependable technical
            solutions, we provide services across water treatment,
            mechanical engineering, plumbing, pipework and related
            engineering works.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <article
              className="service-card"
              key={service.number}
              ref={(element) => {
                cardsRef.current[index] = element;
              }}
            >
              <img
                src={service.image}
                alt={service.title}
                loading="lazy"
              />

              <div className="service-card-overlay"></div>

              <div className="service-card-inner">
                <div className="service-card-content">

                  <span className="service-card-category">
                    {service.number} / {service.category}
                  </span>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <a
                    href="/services"
                    className="service-view-link"
                  >
                    VIEW SERVICE <span>→</span>
                  </a>

                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="services-bottom-link">
          <a href="/services">
            VIEW ALL SERVICES
            <span>↗</span>
          </a>
        </div>

      </div>
    </section>
  );
}

export default ServicesPreview;
