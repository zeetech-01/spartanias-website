import "./MissionVision.css";

function MissionVision() {
  return (
    <section className="mission-vision-section">
      <div className="mission-vision-container">

        {/* VISION */}
        <div className="vision-card">
          <span className="mission-vision-label">
            OUR VISION
          </span>

          <p>
            To be a trusted engineering company recognised for delivering innovative, reliable and high-quality engineering solutions that contribute to industrial growth and 
             sustainable development across Nigeria and West Africa.
          </p>
        </div>

        {/* MISSION */}
        <div className="mission-card">
          <span className="mission-vision-label">
            OUR MISSION
          </span>

          <p>
            To deliver high-quality mechanical engineering services
            and industrial products through skilled expertise,
            strict safety standards, and a commitment to timely,
            cost-effective project execution.
          </p>
        </div>

      </div>
    </section>
  );
}

export default MissionVision;