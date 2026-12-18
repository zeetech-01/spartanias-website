import React from "react";
import FAQHero from "./FAQHero";
import FAQSection from "./FAQSection";
import FAQCTA from "./FAQCTA";
import "./FAQ.css";

function FAQ() {
  return (
    <div className="faq-page">
      <FAQHero />
      <FAQSection />
      <FAQCTA />
    </div>
  );
}

export default FAQ;