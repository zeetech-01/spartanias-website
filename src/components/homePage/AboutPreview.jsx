
import { useState } from "react";
import "./AboutPreview.css";

function AboutPreview() {
  const [activeTab, setActiveTab] = useState("mission");

  const content = {
    mission: {
      heading: "Built on Quality. Driven by Excellence.",
      description: [
        "To provide professional, quality and dependable engineering and construction solutions that meet the technical requirements of our clients and projects.",
        "We are committed to maintaining high standards of workmanship, delivering services with professionalism and continuously improving the quality of our work."
      ],
    },

    vision: {
      heading: "Creating Value Through Engineering.",
      description: [
        "To become a trusted engineering company recognised for delivering reliable technical solutions and quality construction services.",
        "We aspire to build lasting relationships with our clients through innovation, professionalism, safety and a consistent commitment to excellence."
      ],
    },
  };

  const handleKnowMore = () => {
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  };

  return (
    <section className="about-preview">

      <div className="about-watermark">ABOUT</div>

      <div className="about-layout">

        {/* LEFT COLUMN */}
        <div className="about-left">

          {/* INTRODUCTION */}
          <div className="about-intro">

            <div className="about-intro-heading">
              <span className="about-label">
                INTRODUCTION
              </span>

              <h2>
                About <span>Spartanias</span>
              </h2>
            </div>

            <div className="about-text">

              <h3>
                Engineering Solutions Built on Quality
              </h3>

              <p>
                Spartanias Technical Engineering Company Limited is an
                engineering and construction company providing a range
                of technical services and solutions across various areas
                of engineering. The company’s areas of operation include
                mechanical engineering, construction, welding and
                fabrication, plumbing and drainage, water treatment,
                and industrial engineering works. With a focus on
                delivering practical and dependable solutions, Spartanias
                undertakes engineering services that address the technical
                requirements of different projects, from the installation
                of mechanical systems to the development and maintenance
                of essential engineering infrastructure.
              </p>

              <p>
                Our service capabilities also cover air handling units,
                chilled water systems, heating and ventilation systems,
                refrigeration, ductwork, terminal units and cooling tower
                installations. We approach our work with a commitment to
                quality workmanship, professional service, safety and
                attention to detail. By bringing together different areas
                of technical engineering, construction and fabrication,
                Spartanias aims to provide coordinated solutions that
                meet project requirements, support efficient operations
                and deliver lasting value to our clients.
              </p>

            </div>
          </div>

          {/* MISSION AND VISION */}
          <div className="mission-vision">

            <div className="mission-tabs">

              <button
                className={activeTab === "mission" ? "active" : ""}
                onClick={() => setActiveTab("mission")}
              >
                Our Mission
              </button>

              <button
                className={activeTab === "vision" ? "active" : ""}
                onClick={() => setActiveTab("vision")}
              >
                Our Vision
              </button>

            </div>

            <div className="mission-content" key={activeTab}>

              <h3>
                {content[activeTab].heading}
              </h3>

              {content[activeTab].description.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}

              <a
                href="/about"
                className="know-more"
                onClick={handleKnowMore}
              >
                Know About Us <span>→</span>
              </a>

            </div>

          </div>

        </div>

        {/* RIGHT COLUMN - ONE TALL IMAGE */}
        <div className="about-image">

          <img
            src="/images/hero1.jpg"
            alt="Spartanias engineering and construction project"
          />

        </div>

      </div>

    </section>
  );
}

export default AboutPreview;
