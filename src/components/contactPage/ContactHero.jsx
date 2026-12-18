import { FaHome } from "react-icons/fa";
import "./ContactHero.css";

function ContactHero() {
  return (
    <section className="contact-hero">
      <div className="contact-hero-container">
        <div className="contact-breadcrumb">
          <a href="/" className="breadcrumb-home">
            <FaHome />
            <span>Home</span>
          </a>

          <span>/</span>
          <span>Contact</span>
        </div>

        

        <h1>
          Let's talk about your
          <br />
          <span>project.</span>
        </h1>

        <p>
          Have a project in mind or need expert engineering support?
          We'd be happy to hear from you. Get in touch with our team
          and let's discuss how we can help.
        </p>
      </div>
    </section>
  );
}

export default ContactHero;