import "./EngineeringCapabilities.css";

function EngineeringCapabilities() {
  const capabilities = [
    "Mechanical engineering and equipment installation",
    "Industrial pipework and plumbing systems",
    "Water and wastewater treatment solutions",
    "HVAC, cooling and refrigeration systems",
    "Fabrication, welding and structural works",
    "Industrial maintenance and equipment servicing",
  ];

  return (
    <section className="engineering-capabilities-section">
      <div className="engineering-capabilities-container">

        {/* LEFT CONTENT */}
        <div className="engineering-capabilities-content">

          <span className="engineering-capabilities-label">
            ENGINEERING CAPABILITIES
          </span>

          <h2>
            Engineering solutions for complex industrial needs
          </h2>

          <p className="engineering-capabilities-description">
            From engineering installations to industrial systems
            and infrastructure, we deliver practical solutions
            designed to meet operational demands, performance
            requirements and project specifications.
          </p>

          {/* CAPABILITIES LIST */}
          <ul className="engineering-capabilities-list">
            {capabilities.map((capability, index) => (
              <li key={index}>
                <span className="capability-bullet"></span>
                {capability}
              </li>
            ))}
          </ul>

          {/* CTA */}
          <a
            href="/contact"
            className="engineering-capabilities-button"
          >
            REQUEST A PROJECT CONSULTATION
          </a>

        </div>

        {/* RIGHT IMAGE GALLERY */}
        <div className="engineering-capabilities-gallery">

          {/* LARGE IMAGE */}
          <div className="capabilities-gallery-large">
            <img
              src="/images/spartanias_wastewater-treatment-plant.jpg"
              alt="Wastewater treatment engineering installation"
            />
          </div>

          {/* TWO SMALL IMAGES */}
          <div className="capabilities-gallery-small">

            <div className="capabilities-gallery-image">
              <img
                src="/images/spartanias_borehole-drilling-and-pump-installation.jpg"
                alt="Industrial water treatment facility"
              />
            </div>

            <div className="capabilities-gallery-image">
              <img
                src="/images/spartanias_reverse-osmosis-water-treatment.jpg"
                alt="Cooling tower and HVAC engineering installation"
              />
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default EngineeringCapabilities;