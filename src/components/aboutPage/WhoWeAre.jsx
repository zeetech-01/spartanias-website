
import "./WhoWeAre.css";

function WhoWeAre() {
  return (
    <section className="who-we-are-section">
      <div className="who-we-are-container">
        <div className="who-we-are-heading">
          <span className="who-we-are-label">WHO WE ARE</span>

          <h2>
            Integrated engineering services for industrial clients
          </h2>
        </div>

        <div className="who-we-are-text">
          <p>
            Spartanias Technical Engineering Company Limited delivers
            engineering, fabrication, installation and maintenance
            solutions for industrial facilities and infrastructure.
          </p>

          <p>
            Our expertise spans mechanical systems, industrial
            pipework, plumbing, steel fabrication, HVAC systems,
            cooling towers, water treatment, refrigeration,
            insulation and specialised equipment installation.
          </p>

          <p>
            With a focus on technical precision, quality workmanship
            and dependable project execution, we work to provide
            practical engineering solutions that meet the demands
            of industrial operations.
          </p>
        </div>
      </div>

      <div className="who-we-are-image">
        <img
          src="/public/cooling tower.jpg"
          alt="Industrial fabrication and engineering work"
        />
      </div>
    </section>
  );
}

export default WhoWeAre;
