
import {
    FaTools,
    FaIndustry,
    FaHammer,
    FaTint,
    FaBuilding,
    FaClipboardCheck,
    FaArrowRight,
} from 'react-icons/fa';

import './ServicesDropdown.css';

const services = [
    {
        icon: <FaTools />,
        title: 'Utility Mechanical Engineering',
        description:
            'Mechanical utility installation, system design, plant commissioning and equipment maintenance.',
        link: '/services#utility-mechanical',
    },
    {
        icon: <FaIndustry />,
        title: 'Mechanical Engineering Works',
        description:
            'Mechanical construction, equipment installation, machinery repairs and industrial piping.',
        link: '/services#mechanical-works',
    },
    {
        icon: <FaHammer />,
        title: 'Metal Fabrication Works',
        description:
            'Structural steel, welding, pipe fabrication, platforms and custom metal fabrication.',
        link: '/services#metal-fabrication',
    },
    {
        icon: <FaTint />,
        title: 'Plumbing Services',
        description:
            'Water supply, drainage, industrial plumbing, pipe fitting and water treatment systems.',
        link: '/services#plumbing',
    },
    {
        icon: <FaBuilding />,
        title: 'Construction Services',
        description:
            'General construction, structural erection, site supervision, renovation and building maintenance.',
        link: '/services#construction',
    },
    {
        icon: <FaClipboardCheck />,
        title: 'Industrial Services',
        description:
            'Plant maintenance, shutdown maintenance, equipment overhaul, pipeline installation and consultancy.',
        link: '/services#industrial-services',
    },
];

function ServicesDropdown() {
    return (
        <div className="services-dropdown">
            <div className="services-dropdown-container">

                {/* SERVICES LIST */}
                <div className="services-dropdown-list">
                    {services.map((service) => (
                        <a
                            href={service.link}
                            className="services-dropdown-item"
                            key={service.title}
                        >
                            <div className="services-dropdown-icon">
                                {service.icon}
                            </div>

                            <div className="services-dropdown-info">
                                <h4>{service.title}</h4>
                                <p>{service.description}</p>
                            </div>
                        </a>
                    ))}
                </div>

                {/* RIGHT PANEL */}
                <div className="services-dropdown-cta">
                    <span className="services-cta-label">
                        ENGINEERING SOLUTIONS
                    </span>

                    <h3>
                        Engineering excellence. Reliable execution.
                    </h3>

                    <p>
                        Delivering dependable mechanical, fabrication,
                        plumbing, industrial and construction solutions
                        with quality, integrity and professionalism.
                    </p>

                    <a href="/services" className="services-cta-link">
                        View all services
                        <FaArrowRight />
                    </a>
                </div>

            </div>
        </div>
    );
}

export default ServicesDropdown;
