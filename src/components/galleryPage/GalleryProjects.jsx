
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import "./GalleryProjects.css";

const projects = [
  // =========================
  // WASTEWATER TREATMENT
  // =========================
  {
    image: "/images/Gallery_img/Wastewater Treatment (1).jpg",
    title: "Wastewater Treatment Plant",
    category: "Wastewater Treatment",
  },
  {
    image: "/images/Gallery_img/Wastewater Treatment (2).jpg",
    title: "Wastewater Treatment Plant",
    category: "Wastewater Treatment",
  },
  {
    image: "/images/Gallery_img/Wastewater Treatment (3).jpg",
    title: "Wastewater Treatment Plant",
    category: "Wastewater Treatment",
  },
  {
    image: "/images/Gallery_img/Wastewater Treatment (4).jpg",
    title: "Wastewater Treatment Plant",
    category: "Wastewater Treatment",
  },

  // =========================
  // WATER TREATMENT
  // =========================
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
    image: "/images/Gallery_img/domestic2.jpg",
    title: "Domestic Water Treatment Plant",
    category: "Water Treatment",
  },
  {
    image: "/images/Gallery_img/domestic7.jpg",
    title: "Domestic Water Treatment Plant",
    category: "Water Treatment",
  },
  {
    image: "/images/Gallery_img/domestic4.jpg",
    title: "Domestic Water Treatment Plant",
    category: "Water Treatment",
  },
  {
    image: "/images/Gallery_img/domestic5.jpg",
    title: "Domestic Water Treatment Plant",
    category: "Water Treatment",
  },
  {
    image: "/images/Gallery_img/domestic6.jpg",
    title: "Domestic Water Treatment Plant",
    category: "Water Treatment",
  },
  {
    image: "/images/Gallery_img/carbon and sand water lift pumps.jpg",
    title: "Carbon and Sand Water Lift Pumps",
    category: "Water Treatment",
  },
  {
    image: "/images/Gallery_img/carbon and sand water lift pumps (2).jpg",
    title: "Carbon and Sand Water Lift Pumps",
    category: "Water Treatment",
  },
  {
    image: "/images/Gallery_img/carbon and sand water lift pumps (3).jpg",
    title: "Carbon and Sand Water Lift Pumps",
    category: "Water Treatment",
  },

  // =========================
  // MECHANICAL WORKS
  // =========================
  {
    image: "/images/Gallery_img/compressor2.jpg",
    title: "Compressor Overhauling Work",
    category: "Mechanical Works",
  },
  {
    image: "/images/Gallery_img/compressor3.jpg",
    title: "Compressor Overhauling Work",
    category: "Mechanical Works",
  },
  {
    image: "/images/Gallery_img/compressor4.jpg",
    title: "Compressor Overhauling Work",
    category: "Mechanical Works",
  },
  {
    image: "/images/Gallery_img/compressor7.jpg",
    title: "Cooling Tower Installation",
    category: "Mechanical Works",
  },
  {
    image: "/images/Gallery_img/Cooling1.jpg",
    title: "Cooling Tower Installation",
    category: "Mechanical Works",
  },
  {
    image: "/images/Gallery_img/Cooling2.jpg",
    title: "Cooling Tower Installation",
    category: "Mechanical Works",
  },
  {
    image: "/images/Gallery_img/Cooling3.jpg",
    title: "Cooling Tower Installation",
    category: "Mechanical Works",
  },
  {
    image: "/images/Gallery_img/Cooling4.jpg",
    title: "Cooling Tower Installation",
    category: "Mechanical Works",
  },

  // =========================
  // PLUMBING & PIPEWORK
  // =========================
  {
    image: "/images/Gallery_img/houseB1.jpg",
    title: "House Building Plumbing Pipe Laying",
    category: "Plumbing & Pipework",
  },

  // =========================
  // WELDING & FABRICATION
  // =========================
  {
    image: "/images/Gallery_img/construction welding and fabrication work (2).jpg",
    title: "Construction Welding and Fabrication",
    category: "Welding & Fabrication",
  },
  {
    image: "/images/Gallery_img/construction welding and fabrication work (3).jpg",
    title: "Construction Welding and Fabrication",
    category: "Welding & Fabrication",
  },
  {
    image: "/images/Gallery_img/construction welding and fabrication work (4).jpg",
    title: "Construction Welding and Fabrication",
    category: "Welding & Fabrication",
  },
  {
    image: "/images/Gallery_img/construction welding and fabrication work (5).jpg",
    title: "Construction Welding and Fabrication",
    category: "Welding & Fabrication",
  },
  {
    image: "/images/Gallery_img/construction welding and fabrication work (6).jpg",
    title: "Construction Welding and Fabrication",
    category: "Welding & Fabrication",
  },
  {
    image: "/images/Gallery_img/construction welding and fabrication work (7).jpg",
    title: "Construction Welding and Fabrication",
    category: "Welding & Fabrication",
  },

  // =========================
  // BUILDING & CONSTRUCTION
  // =========================
  {
    image: "/images/Gallery_img/Bathroom General Construction.jpg",
    title: "Bathroom General Construction",
    category: "Building & Construction",
  },
  {
    image: "/images/Gallery_img/Bathroom General Construction (2).jpg",
    title: "Bathroom General Construction",
    category: "Building & Construction",
  },
  {
    image: "/images/Gallery_img/Bathroom General Construction (3).jpg",
    title: "Bathroom General Construction",
    category: "Building & Construction",
  },
  {
    image: "/images/Gallery_img/Bathroom General Construction (4).jpg",
    title: "Bathroom General Construction",
    category: "Building & Construction",
  },
  {
    image: "/images/Gallery_img/Bathroom General Construction (5).jpg",
    title: "Bathroom General Construction",
    category: "Building & Construction",
  },
  {
    image: "/images/Gallery_img/Bathroom General Construction (7).jpg",
    title: "Bathroom General Construction",
    category: "Building & Construction",
  },
  {
    image: "/images/Gallery_img/Bathroom General Construction (8).jpg",
    title: "Bathroom General Construction",
    category: "Building & Construction",
  },
  {
    image: "/images/Gallery_img/Bathroom General Construction (9).jpg",
    title: "Bathroom General Construction",
    category: "Building & Construction",
  },
];

const categories = [
  "All Projects",
  "Wastewater Treatment",
  "Water Treatment",
  "Mechanical Works",
  "Plumbing & Pipework",
  "Welding & Fabrication",
  "Building & Construction",
];

function GalleryProjects() {
  const [activeCategory, setActiveCategory] = useState("All Projects");
  const [showAll, setShowAll] = useState(false);

  const location = useLocation();

  // Scroll to the project gallery when arriving through a project link
  useEffect(() => {
    if (location.hash === "#project-gallery") {
      const timer = setTimeout(() => {
        document.getElementById("project-gallery")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 150);

      return () => clearTimeout(timer);
    }
  }, [location]);

  const filteredProjects =
    activeCategory === "All Projects"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  // Show only six projects initially
  const visibleProjects =
    activeCategory === "All Projects" && !showAll
      ? filteredProjects.slice(0, 6)
      : filteredProjects;

  // Handle View All and Show Less
  const handleViewToggle = () => {
    if (showAll) {
      setShowAll(false);

      setTimeout(() => {
        document.getElementById("project-gallery")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
    } else {
      setShowAll(true);
    }
  };

  return (
    <section className="gallery-projects" id="project-gallery">
      <div className="gallery-projects-container">

        {/* Gallery Introduction */}
        <div className="gallery-intro">
          <h2>
            Explore Our <span>Projects</span>
          </h2>

          <p>
            Explore a collection of our engineering projects,
            installations, fabrication works and construction
            activities. Each project reflects our commitment
            to quality, technical expertise and dependable
            engineering solutions.
          </p>
        </div>

        {/* Category Filters */}
        <div className="gallery-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={`gallery-filter ${
                activeCategory === category ? "active" : ""
              }`}
              onClick={() => {
                setActiveCategory(category);
                setShowAll(false);
              }}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <div className="gallery-grid">
          {visibleProjects.map((project, index) => (
            <div
              className="gallery-card"
              key={`${project.image}-${index}`}
            >
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
              />

              <div className="gallery-card-overlay">
                <div>
                  <span>{project.category}</span>
                  <h3>{project.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All / Show Less Button */}
        {activeCategory === "All Projects" &&
          filteredProjects.length > 6 && (
            <div className="gallery-view-all">
              <button
                className="gallery-view-btn"
                onClick={handleViewToggle}
              >
                {showAll ? "Show Less" : "View All Projects"}
              </button>
            </div>
          )}

      </div>
    </section>
  );
}

export default GalleryProjects;
