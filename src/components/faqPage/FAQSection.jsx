import React, { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import "./FAQSection.css";

const faqData = [
  {
    question: "What does Spartanias Technical Engineering do?",
    answer:
      "Spartanias Technical Engineering Company Limited provides technical engineering solutions and services designed to meet the needs of commercial, industrial and other projects. We focus on delivering reliable, efficient and quality engineering solutions.",
  },
  {
    question: "What engineering services do you offer?",
    answer:
      "We provide a range of engineering services including air handling units, chilled water systems, heating systems, ventilation and exhaust systems, refrigeration, ductwork, terminal units, plumbing and drainage, and other technical engineering solutions.",
  },
  {
    question: "How do I request a quote?",
    answer:
      "You can request a quotation by contacting our team through the Contact page. Share details about your project, the services you require and any relevant technical specifications so we can better understand your needs.",
  },
  {
    question: "What should I include in an enquiry?",
    answer:
      "To help us understand your project, include the project location, type of service required, project scope, estimated timeline and any available drawings, specifications or supporting documents.",
  },
  {
    question: "Do you supply equipment only, or also install and maintain it?",
    answer:
      "Our services can cover different stages of an engineering project, including equipment selection, supply, installation and related technical support, depending on the project scope and requirements.",
  },
  {
    question: "Can you advise before we commit to a solution?",
    answer:
      "Yes. We encourage clients to discuss their project requirements with our team before committing to a solution. This allows us to better understand the technical needs and explore suitable engineering approaches.",
  },
  {
    question: "Do you handle large-scale engineering projects?",
    answer:
      "We undertake engineering projects based on their scope, technical requirements, resources and execution needs. Contact us to discuss your project and its specific requirements.",
  },
  {
    question: "Which industries do you work with?",
    answer:
      "Our engineering solutions are applicable across different sectors, including commercial, industrial, residential and infrastructure-related projects, depending on the engineering requirements.",
  },
  {
    question: "How long does it take to receive a quotation?",
    answer:
      "The time required to prepare a quotation depends on the complexity of the project and the information provided. Once we have the necessary details, our team can assess the requirements and advise accordingly.",
  },
  {
    question: "How can I get in touch with Spartanias?",
    answer:
      "You can reach us through our Contact page, where you can submit your enquiry or request a quotation. Our team will be available to discuss your engineering needs.",
  },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex((previousIndex) =>
      previousIndex === index ? null : index
    );
  };

  return (
    <section className="faq-section">
      <div className="faq-section-container">

        {/* SECTION HEADER */}
        <div className="faq-section-header">
          <div className="faq-section-label">
            <span className="faq-section-label-line"></span>
            <span>FREQUENTLY ASKED QUESTIONS</span>
          </div>

          <h2>
            Answers to your <span>questions.</span>
          </h2>

          <p>
            Find answers to common questions about Spartanias, our
            engineering services, projects and how to work with us.
          </p>
        </div>

        {/* FAQ ACCORDION */}
        <div className="faq-list">
          {faqData.map((faq, index) => (
            <div
              className={`faq-item ${
                openIndex === index ? "faq-item-active" : ""
              }`}
              key={index}
            >
              <button
                className="faq-question"
                onClick={() => toggleFAQ(index)}
                aria-expanded={openIndex === index}
              >
                <span className="faq-question-text">
                  {faq.question}
                </span>

                <span
                  className={`faq-arrow ${
                    openIndex === index ? "faq-arrow-active" : ""
                  }`}
                >
                  <FaChevronDown />
                </span>
              </button>

              <div
                className={`faq-answer-container ${
                  openIndex === index ? "faq-answer-open" : ""
                }`}
              >
                <div className="faq-answer-content">
                  <p>{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FAQSection;