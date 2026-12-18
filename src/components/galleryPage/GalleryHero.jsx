import "./GalleryHero.css";

function GalleryHero() {
  return (
    <section className="gallery-hero">
      <div className="gallery-hero-overlay">
        <div className="gallery-hero-content">

          {/* Breadcrumb at the top */}
          <div className="gallery-breadcrumb">
            <a href="/">Home</a>
            <span>/</span>
            <span>Projects</span>
          </div>


          <h1>
            Our<span> Project</span>
          </h1>

          <p>
            A showcase of our engineering projects and quality workmanship.
          </p>

        </div>
      </div>
    </section>
  );
}

export default GalleryHero;