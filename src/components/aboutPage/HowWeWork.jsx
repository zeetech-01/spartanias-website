import "./HowWeWork.css";

const workPrinciples = [
  {
    number: "01",
    title: "Quality Workmanship",
    description:
      "We maintain high workmanship standards across our engineering, fabrication and installation projects, ensuring every detail meets the required specifications.",
  },
  {
    number: "02",
    title: "Safety First",
    description:
      "Safety guides our operations. We follow responsible work practices and safety procedures to protect our people, clients and project environments.",
  },
  {
    number: "03",
    title: "Technical Expertise",
    description:
      "Our engineering capabilities and practical experience enable us to handle complex industrial systems, equipment installation and technical challenges.",
  },
  {
    number: "04",
    title: "Reliable Delivery",
    description:
      "We focus on effective planning, teamwork and efficient execution to deliver projects within agreed timelines and client requirements.",
  },
];

function HowWeWork() {
  return (
    <section className="how-we-work-section">
      <div className="how-we-work-container">

        {/* SECTION HEADER */}
        <div className="how-we-work-header">

          <div className="how-we-work-heading">
            <span className="how-we-work-label">
              HOW WE WORK
            </span>

            <h2>
              Quality, safety and reliable partners
            </h2>
          </div>

          <p className="how-we-work-intro">
            Quality and safety are the foundation of every project
            we deliver, from the first drawing to handover.
          </p>

        </div>

        {/* WORK PRINCIPLES */}
        <div className="how-we-work-grid">

          {workPrinciples.map((principle) => (
            <article
              className="how-we-work-card"
              key={principle.number}
            >
              <span className="how-we-work-number">
                {principle.number}
              </span>

              <div className="how-we-work-card-content">
                <h3>{principle.title}</h3>

                <p>{principle.description}</p>
              </div>
            </article>
          ))}

        </div>

      </div>
    </section>
  );
}

export default HowWeWork;