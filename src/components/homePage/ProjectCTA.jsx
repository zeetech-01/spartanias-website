
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./ProjectCTA.css";

const projects = [
  {
    image: "/images/Gallery_img/Wastewater Treatment (1).jpg",
    title: "Wastewater Treatment Plant",
    category: "Wastewater Treatment",
  },
  {
    image: "/images/Gallery_img/Soft Water Treatment Plant.jpg",
    title: "Soft Water Treatment Plant",
    category: "Water Treatment",
  },
  {
    image: "/images/Gallery_img/domestic1.jpg",
    title: "Domestic Water Treatment Plant",
    category: "Water Treatment",
  },
  {
    image: "/images/Gallery_img/compressor2.jpg",
    title: "Compressor Overhauling Work",
    category: "Mechanical Works",
  },
  {
    image: "/images/Gallery_img/Cooling1.jpg",
    title: "Cooling Tower Installation",
    category: "Mechanical Works",
  },
  {
    image: "/images/Gallery_img/houseB1.jpg",
    title: "House Building Plumbing Pipe Laying",
    category: "Plumbing & Pipework",
  },
  {
    image:
      "/images/Gallery_img/construction welding and fabrication work (2).jpg",
    title: "Construction Welding and Fabrication",
    category: "Welding & Fabrication",
  },
  {
    image: "/images/Gallery_img/Bathroom General Construction.jpg",
    title: "Bathroom General Construction",
    category: "Building & Construction",
  },
];

function ProjectCTA() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);

  /* =========================
     RESPONSIVE SLIDES
  ========================= */

  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth <= 600) {
        setVisibleCount(1);
      } else if (window.innerWidth <= 1024) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }
    };

    updateVisibleCount();

    window.addEventListener("resize", updateVisibleCount);

    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  const maxIndex = Math.max(0, projects.length - visibleCount);

  /* =========================
     AUTOMATIC SLIDING
  ========================= */

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 5000);

    return () => clearInterval(timer);
  }, [maxIndex]);

  /* =========================
     NAVIGATION
  ========================= */

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const previousSlide = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  return (
    <section className="projects-preview-section" id="projects">
      <div className="projects-preview-container">

        {/* SECTION HEADER */}

        <div className="projects-preview-header">
          <div className="projects-heading-content">
            <span className="projects-preview-label">
              We Work With Global Industries!
            </span>

            <h2>Featured Projects</h2>

            <p className="projects-preview-description">
              A showcase of our engineering projects, installations
              and technical solutions delivered with precision,
              quality and expertise.
            </p>
          </div>
        </div>

        {/* PROJECT SLIDER */}

        <div className="projects-carousel">
          <div className="projects-carousel-window">
            <div
              className="projects-carousel-track"
              style={{
                transform: `translateX(-${
                  currentIndex * (100 / visibleCount)
                }%)`,
              }}
            >
              {projects.map((project, index) => (
                <div
                  className="projects-carousel-slide"
                  key={`${project.image}-${index}`}
                  style={{
                    flex: `0 0 ${100 / visibleCount}%`,
                  }}
                >
                  <Link
                    to="/gallery#project-gallery"
                    className="projects-preview-card"
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                    />

                    <div className="projects-preview-overlay">
                      <div className="projects-preview-card-content">
                        <span className="projects-card-category">
                          {project.category}
                        </span>

                        <h3>{project.title}</h3>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* SLIDER FOOTER */}

        <div className="projects-carousel-footer">

          {/* NAVIGATION */}

          <div className="projects-carousel-controls">
            <button
              className="projects-carousel-nav"
              onClick={previousSlide}
              aria-label="Previous projects"
            >
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M19 12H5M5 12L12 19M5 12L12 5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <button
              className="projects-carousel-nav"
              onClick={nextSlide}
              aria-label="Next projects"
            >
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 12H19M19 12L12 5M19 12L12 19"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          {/* EXPLORE ALL PROJECTS */}

          <Link
            to="/gallery#project-gallery"
            className="projects-explore-link"
          >
            <span>Explore All Projects</span>

            <span className="projects-explore-arrow">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5 12H19M19 12L12 5M19 12L12 19"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </Link>

        </div>

      </div>
    </section>
  );
}

export default ProjectCTA;
