import { FaWhatsapp } from "react-icons/fa";
import "./FloatingWhatsApp.css";

function FloatingWhatsApp() {
  const phoneNumber = "2348029189814";

  const message = encodeURIComponent(
    "Hello, I would like to enquire about your engineering services."
  );

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      className="floating-whatsapp"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Spartanias on WhatsApp"
    >
      <FaWhatsapp />

      <span className="whatsapp-tooltip">
        Chat with us
      </span>
      <span className="whatsapp-badge">1</span>
    </a>
  );
}

export default FloatingWhatsApp;