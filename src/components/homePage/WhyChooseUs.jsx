
import "./WhyChooseUs.css";

const approachSteps = [
  {
    number: "01",
    title: "Understand",
    description: "Your site, constraints and goals.",
  },
  {
    number: "02",
    title: "Define",
    description: "A fit-for-purpose approach.",
  },
  {
    number: "03",
    title: "Deliver",
    description: "Equipment, installation and support.",
  },
  {
    number: "04",
    title: "Support",
    description: "Clear communication throughout.",
  },
];

function WhyChooseUs() {
  return (
    <section className="our-approach">
      <div className="approach-container">

        {/* LEFT CONTENT */}
        <div className="approach-left">
          <div className="approach-label">
            <span className="approach-label-line"></span>
            <span>OUR APPROACH</span>
          </div>

          <h2>
            Dependable solutions start with understanding the problem.
          </h2>

          <p className="approach-description">
            Every site has its own constraints. We focus on understanding
            the need, working with technical partners where appropriate,
            and helping clients find a fit-for-purpose way forward.
          </p>

          <a href="/contact" className="approach-cta">
            Start a conversation
            <span className="approach-arrow">→</span>
          </a>
        </div>

        {/* RIGHT CONTENT */}
        <div className="approach-grid">
          {approachSteps.map((step) => (
            <div className="approach-card" key={step.number}>
              <span className="approach-card-number">
                {step.number}
              </span>

              <h3>{step.title}</h3>

              <p>{step.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;
