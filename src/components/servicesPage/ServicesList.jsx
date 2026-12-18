
import {
  FaWater,
  FaTools,
  FaWrench,
  FaCog,
  FaIndustry,
  FaTint,
  FaHardHat,
} from "react-icons/fa";

import { Link } from "react-router-dom";
import "./ServicesList.css";

const services = [
  {
    id: "wastewater-treatment",
    title: "Wastewater Treatment Plant (E.T.P.)",
    description:
      "Engineering and installation of wastewater treatment systems designed to support efficient treatment and responsible water management.",
    image: "/images/spartanias_wastewater-treatment-plant.jpg",
    icon: FaWater,
    features: [
      "Wastewater Treatment Systems",
      "Plant Design & Installation",
      "Water Treatment Processes",
      "System Maintenance",
    ],
  },
  {
    id: "industrial-water-treatment",
    title: "Industrial Water Treatment Plant",
    description:
      "Industrial water treatment solutions designed to meet operational requirements and improve water quality for industrial applications.",
    image: "/images/spartanias_industrial-water-treatment-plant.jpg",
    icon: FaIndustry,
    features: [
      "Industrial Water Treatment",
      "Water Filtration Systems",
      "Treatment Plant Installation",
      "Industrial Water Solutions",
    ],
  },
  {
    id: "domestic-water-treatment",
    title: "Domestic Water Treatment Plant",
    description:
      "Water treatment systems designed to improve water quality for residential and domestic applications.",
    image: "/images/spartanias_domestic-water-treatment-plant.jpg",
    icon: FaTint,
    features: [
      "Domestic Water Filtration",
      "Water Treatment Installation",
      "Water Quality Improvement",
      "Residential Water Systems",
    ],
  },
  {
    id: "cooling-tower",
    title: "Cooling Tower Installation",
    description:
      "Cooling tower installation, fabrication and engineering support for industrial and commercial cooling systems.",
    image: "/images/spartanias_cooling-tower-installation-welding-fabrication.jpg",
    icon: FaTools,
    features: [
      "Cooling Tower Installation",
      "Welding & Fabrication",
      "Mechanical Assembly",
      "Cooling System Support",
    ],
  },
  {
    id: "building-plumbing",
    title: "Building Plumbing Pipes Laying Work",
    description:
      "Professional pipe laying and plumbing installations for buildings, facilities and construction projects.",
    image: "/images/spartanias_building-plumbing-pipe-lining-4.jpg",
    icon: FaWrench,
    features: [
      "Pipe Laying & Installation",
      "Building Plumbing",
      "Water Supply Systems",
      "Drainage Installation",
    ],
  },
  {
    id: "compressor-overhaul",
    title: "Ammonia Compressor Overhauling Work",
    description:
      "Mechanical servicing, inspection and overhaul support for ammonia compressor systems and equipment.",
    image: "/images/spartanias_ammonia-compressor-overhaul.jpg",
    icon: FaCog,
    features: [
      "Compressor Dismantling",
      "Mechanical Inspection",
      "Overhauling Services",
      "Equipment Reassembly",
    ],
  },
  {
    id: "argon-welding",
    title: "Argon Welding Construction Work",
    description:
      "Argon welding and metal fabrication services for engineering, construction and industrial project requirements.",
    image: "/images/spartanias_argon-welding-and-fabrication.jpg",
    icon: FaTools,
    features: [
      "Argon Welding",
      "Metal Fabrication",
      "Pipe Welding",
      "Construction Welding",
    ],
  },
  {
    id: "borehole",
    title: "Borehole Drilling Construction Work",
    description:
      "Borehole drilling, construction and pump installation for dependable water supply solutions.",
    image: "/images/spartanias_borehole-drilling-and-pump-installation.jpg",
    icon: FaWater,
    features: [
      "Borehole Drilling",
      "Pump Installation",
      "Water Supply Development",
      "Borehole Construction",
    ],
  },
  {
    id: "reverse-osmosis",
    title: "Reverse Osmosis (RO) Water Treatment Plant",
    description:
      "Reverse osmosis purification systems designed to remove unwanted impurities and support water quality requirements.",
    image: "/images/spartanias_reverse-osmosis-water-treatment.jpg",
    icon: FaTint,
    features: [
      "Reverse Osmosis Systems",
      "Water Purification",
      "Filtration Installation",
      "System Maintenance",
    ],
  },
  {
    id: "industrial-pipework",
    title: "Industrial Pipework and Plumbing",
    description:
      "Industrial pipework and plumbing installations for process systems, facilities and mechanical engineering projects.",
    image: "/images/spartanias_industrial-pipework-and-plumbing.jpg",
    icon: FaHardHat,
    features: [
      "Industrial Pipe Installation",
      "Pipework Fabrication",
      "Mechanical Plumbing",
      "Industrial Piping Systems",
    ],
  },
];

function ServicesList() {
  return (
    <section className="services-list-section">
      <div className="services-list-container">

        {/* SERVICES INTRO */}
        <div className="services-list-heading">
          <span className="services-list-eyebrow">
            WHAT WE OFFER
          </span>

          <h2>
            Engineering Services
            <span> That Deliver</span>
          </h2>

          <p>
            From water treatment and mechanical engineering to
            plumbing, welding and industrial installations,
            Spartanias delivers practical engineering solutions
            tailored to project requirements.
          </p>
        </div>

        {/* SERVICES GRID */}
        <div className="services-list-grid">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                className="services-list-card"
                id={service.id}
                key={service.id}
              >

                {/* IMAGE */}
                <div className="services-list-image">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                  />

                  <div className="services-list-image-overlay"></div>

                  <div className="services-list-icon">
                    <Icon />
                  </div>
                </div>

                {/* CARD CONTENT */}
                <div className="services-list-card-body">
                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  {/* SERVICE FEATURES */}
                  <ul className="services-list-features">
                    {service.features.map((feature) => (
                      <li key={feature}>
                        <span className="service-check">✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* REQUEST SERVICE */}
                  <Link
                    to={`/contact?service=${encodeURIComponent(
                      service.title
                    )}`}
                    className="services-request-link"
                  >
                    Request this service
                    <span>→</span>
                  </Link>

                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default ServicesList;
