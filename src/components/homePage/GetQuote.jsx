
import "./GetQuote.css";

function GetQuote() {
  return (
    <section className="get-quote">
      <div className="get-quote-content">
        <span className="get-quote-label">LET'S BUILD TOGETHER</span>

        <h2>Ready to bring your next engineering project to life?</h2>

        <p>
          Speak with our team about your engineering, water treatment,
          installation or technical requirements.
        </p>

        <div className="get-quote-buttons">
          <a href="/contact" className="get-quote-primary">
            Request a Quote <span>→</span>
          </a>

          <a href="/contact" className="get-quote-secondary">
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}

export default GetQuote;
