"use client";

import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { API_BASE_URL } from "@/utils/api";
import "./Works.css";

const defaultProjects = [

   {
    id: "p11",
    title: "Hospital POS",
    category: "E-Commerce",
    year: "2026",
    tags: ["Html", "Css", "Javascript"],
    description:
      "UCare is a hospital management application designed to streamline healthcare operations, manage hospital workflows, and support administrators, doctors, and receptionists through secure authentication and role-based access control.",
      image: "./images/TRAVELyn(5).png",
    link: "https://ucare-hospital-yvph.vercel.app/",
  },

    {
    id: "p3",
    title: "Travelyn",
    category: " Package Booking Platform",
    year: "2026",
    tags: ["React", "Next.js", "Express", "TailwindCSS"],
    description:
      "Travelyn is a modern travel package booking platform designed to help users explore destinations and discover exciting holiday packages. The website showcases a variety of travel experiences, including vacation packages, destination highlights, and trip options to suit different travel preferences. With an intuitive interface, engaging visuals, and organized package listings, Travelyn makes it easier for users to explore travel opportunities and plan their next adventure. The platform combines responsive design with a user-friendly browsing experience, delivering a smooth and convenient journey across desktop, tablet, and mobile devices.",
      image: "./images/TRAVELyn(10).png",
    link: "https://travelyn-nu.vercel.app/",
  },


  {
    id: "p2",
    title: "Buytora",
    category: "Rental Website",
    year: "2026",
    tags: ["React", "UI/UX Design", "Framer Motion", "Design System"],
    description:
      "A premium rental property platform designed to help users discover homes, apartments, and commercial properties through an intuitive search experience. Baytora brings together property listings, location-based discovery, detailed property information, and flexible filtering options to simplify the rental search process. Inspired by modern real estate platforms, the website focuses on elegant visuals, structured property cards, and responsive layouts to deliver a seamless experience for users exploring properties across different locations.",
      image: "./images/TRAVELyn(6).png",
    link: "https://baytora.vercel.app/",
  },

    {
    id: "p1",
    title: "Flintsector",
    category: "E-Commerce",
    year: "2026",
    tags: ["Next.js", "Express.js", "PostgraSQL", "TailwindCSS"],
    description:
      "FlintSector is a modern streetwear e-commerce store specializing in oversized T-shirts and jersey bottom pants. Designed for streetwear enthusiasts, it combines bold styles, premium aesthetics, and a smooth shopping experience. The website features stylish product collections, detailed product pages, and WhatsApp-based ordering for a convenient and seamless shopping journey.",
    image: "./images/TRAVELyn(4).png",
    link: "https://flintsector-1eqj.vercel.app/",
  },










 {
    id: "p10",
    title: "ERP Software",
    category: "Saas Application",
    year: "2025",
    tags: ["Next.js", "Express", "PostgrSQL", "Charts"],
    description:
      "A comprehensive Enterprise Resource Planning (ERP) system developed as part of a collaborative internship project. The platform is designed to simplify business operations by organizing inventory management, product tracking, and essential administrative workflows in one centralized system. My primary contribution focused on frontend development, creating responsive user interfaces, reusable components, and intuitive layouts to ensure a smooth and efficient user experience.",
      image: "./images/Project10.png",
    link: "https://github.com/afsallll005-cloud/erp-intern.git",
  },

  {
    id: "p5",
    title: "Digicam",
    category: "E-Commerce",
    year: "2026",
    tags: ["Figma", "Design Tokens", "React", "Radix UI"],
    description:
      "A modern e-commerce platform dedicated to cameras, photography equipment, and essential accessories. Camora is designed to help photography enthusiasts discover products through a clean interface, visually appealing product displays, and organized shopping categories. The website combines responsive design with a user-friendly browsing experience, creating a professional digital storefront that highlights photography products while making product exploration simple and convenient.",
      image: "./images/TRAVELyn(12).png",
    link: "https://digicam-sooty.vercel.app/",
  },
 

   {
    id: "p12",
    title: "Ezuka Learning",
    category: " Learning Platform",
    year: "2026",
    tags: ["React", "Express", "Node.js", "MongoDB"],
    description:
      "Ezuca is an online education platform designed to make learning accessible and engaging. It provides an intuitive interface for exploring courses, accessing educational resources, and enhancing learning experiences through a modern, user-friendly design.",
      image: "./images/Project11.png",
    link: "https://ezuca.vercel.app/",
  },

  {
    id: "p7",
    title: "Ziora",
    category: "E-Commerce",
    year: "2026",
    tags: ["Html", "Css", "Javascript"],
    description:
      "A modern fashion e-commerce website developed to showcase contemporary clothing through an elegant and visually engaging digital storefront. Ziora focuses on presenting collections with clean product layouts, stylish imagery, and intuitive navigation. The platform combines responsive design, modern UI components, and a streamlined shopping experience to create a fashion-focused website that reflects the brand's identity while making it easy for customers to explore different styles and collections.",
      image: "./images/TRAVELyn(14).png",
    link: "https://afsallll005-cloud.github.io/zioraFashion/",
  },
 












  
 

 
];

const INITIAL_PROJECT_COUNT = 8;

function PillArrowIcon() {
  return (
    <span className="forma-pill-icon" aria-hidden="true">
      <svg
        className="forma-pill-arrow forma-pill-arrow-primary"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="5" y1="12" x2="19" y2="12" />
        <polyline points="12 5 19 12 12 19" />
      </svg>
      <svg
        className="forma-pill-arrow forma-pill-arrow-secondary"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="5" y1="12" x2="19" y2="12" />
        <polyline points="12 5 19 12 12 19" />
      </svg>
    </span>
  );
}

export default function Works({ onOpenContact }) {
  const [showMore, setShowMore] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [projects, setProjects] = useState(defaultProjects);
  const [loading, setLoading] = useState(false);

  const shouldReduceMotion = useReducedMotion();

  /* =========================================================
     FETCH PROJECTS FROM BACKEND
  ========================================================= */
  useEffect(() => {
    const fetchProjects = async () => {
      setLoading(true);

      try {
        const res = await fetch(`${API_BASE_URL}/projects`);

        if (res.ok) {
          const data = await res.json();

          if (Array.isArray(data) && data.length > 0) {
            const formatProject = (p, idx) => ({
              id: p._id || p.numberId || `proj-${idx}`,
              title: p.title || "Untitled Project",
              category: p.type || "Design & Development",
              image: p.image || defaultProjects[idx % defaultProjects.length].image,
              tags: Array.isArray(p.tags)
                ? p.tags
                : p.tags
                ? p.tags.split(",").map((t) => t.trim()).filter(Boolean)
                : ["Design", "Development"],
              year: p.year || "2025",
              description:
                p.description ||
                p.type ||
                "A bespoke digital experience crafted with precision and modern design standards.",
              link: p.link || "#",
            });

            setProjects(data.map(formatProject));
          }
        }
      } catch (err) {
        console.warn("Could not fetch projects from backend, using defaults:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  /* =========================================================
     DISPLAYED PROJECTS & LOAD MORE TOGGLE
  ========================================================= */
  const displayedProjects = showMore
    ? projects
    : projects.slice(0, INITIAL_PROJECT_COUNT);

  const hasMoreProjects = projects.length > INITIAL_PROJECT_COUNT;

  const handleToggleShowMore = () => {
    if (showMore) {
      setShowMore(false);
      const section = document.getElementById("projects");
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      setShowMore(true);
    }
  };

  /* =========================================================
     CLOSE MODAL & ESCAPE LISTENER
  ========================================================= */
  const closeModal = () => {
    setSelectedProject(null);
  };

  useEffect(() => {
    if (!selectedProject) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        closeModal();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <>
      {/* =====================================================
          WORKS / PROJECTS SECTION (FORMA EDITORIAL STYLE)
      ====================================================== */}
      <section className="forma-portfolio-section" id="projects" aria-label="Featured Projects">
        <div className="forma-portfolio-container">

          {/* SECTION HEADER */}
          <div className="forma-portfolio-header">
            <div className="forma-portfolio-heading-group">
              <span className="forma-portfolio-eyebrow">(Portfolio)</span>
              <h2 className="forma-portfolio-title">
                Projects Built with{" "}
                <em className="forma-portfolio-title-italic">Obsession.</em>
              </h2>
            </div>

            {hasMoreProjects ? (
              <button
                type="button"
                className="forma-pill-btn forma-header-btn"
                onClick={handleToggleShowMore}
                aria-label={showMore ? "Show fewer projects" : "View all work"}
              >
                <PillArrowIcon />
                <span className="forma-pill-label">
                  {showMore ? "Show Less" : "View All Work"}
                </span>
              </button>
            ) : (
              <button
                type="button"
                className="forma-pill-btn forma-header-btn"
                onClick={() => {
                  if (onOpenContact) onOpenContact();
                }}
                aria-label="Start a project - Open contact form"
              >
                <PillArrowIcon />
                <span className="forma-pill-label">Start a Project</span>
              </button>
            )}
          </div>

          {/* STAGGERED 2-COLUMN EDITORIAL GRID */}
          {displayedProjects.length > 0 ? (
            <div className="forma-projects-grid">
              {displayedProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  className="forma-grid-item"
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 40 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12, margin: "0px 0px -40px 0px" }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.7,
                    ease: [0.16, 1, 0.3, 1],
                    delay: shouldReduceMotion ? 0 : (index % 2) * 0.1,
                  }}
                >
                  <article
                    className="forma-project-card"
                    onClick={() => setSelectedProject(project)}
                    tabIndex={0}
                    role="button"
                    aria-label={`View details for ${project.title}`}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedProject(project);
                      }
                    }}
                  >
                    {/* IMAGE WRAP */}
                    <div className="forma-card-media">
                      <img
                        src={project.image}
                        alt={`${project.title} — ${project.category} Web Application by Mohammed Afsal`}
                        className="forma-card-img"
                        loading="lazy"
                        decoding="async"
                        onError={(e) => {
                          e.currentTarget.src = "/images/Project10.png";
                        }}
                      />
                    </div>

                    {/* CONTENT */}
                    <div className="forma-card-content">
                      <div className="forma-card-meta">
                        <span className="forma-card-category">
                          {project.category.trim()}
                        </span>
                        <span className="forma-card-year">@{project.year}</span>
                      </div>

                      <div className="forma-card-text">
                        <h3 className="forma-card-title">{project.title}</h3>
                        <p className="forma-card-desc">{project.description}</p>
                      </div>

                      <span className="forma-pill-btn forma-card-btn">
                        <PillArrowIcon />
                        <span className="forma-pill-label">View Project</span>
                      </span>
                    </div>
                  </article>
                </motion.div>
              ))}
            </div>
          ) : (
            /* EMPTY / LOADING STATE */
            <div className="works-empty-state">
              {loading ? (
                <div className="works-loading-wrap">
                  <div className="works-spinner" aria-hidden="true" />
                  <p>Loading projects...</p>
                </div>
              ) : (
                <div className="works-empty-wrap">
                  <p className="works-empty-title">No projects published yet.</p>
                  <p className="works-empty-desc">Add your projects via the Admin Panel.</p>
                </div>
              )}
            </div>
          )}

          {/* BOTTOM TOGGLE WHEN MORE PROJECTS EXIST */}
          {hasMoreProjects && (
            <div className="forma-bottom-cta">
              <button
                type="button"
                className="forma-pill-btn"
                onClick={handleToggleShowMore}
                aria-label={showMore ? "Show fewer projects" : "View all work"}
              >
                <PillArrowIcon />
                <span className="forma-pill-label">
                  {showMore ? "Show Less" : "View All Work"}
                </span>
              </button>
            </div>
          )}

        </div>
      </section>

      {/* =====================================================
          CINEMATIC PROJECT DETAILS MODAL
      ====================================================== */}
      {selectedProject && (
        <div
          className="project-modal-backdrop"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedProject.title} project details`}
        >
          <div
            className="project-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            {/* CLOSE BUTTON */}
            <button
              type="button"
              className="modal-close-btn"
              onClick={closeModal}
              aria-label="Close project details"
            >
              <svg width="18" height="18" viewBox="0 0 256 256" fill="currentColor">
                <path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" />
              </svg>
            </button>

            {/* MODAL IMAGE */}
            <div className="modal-img-wrapper">
              <img
                src={selectedProject.image}
                alt={`${selectedProject.title} — ${selectedProject.category} Project Showcase by Mohammed Afsal`}
                decoding="async"
                onError={(e) => {
                  e.currentTarget.src = "/images/Project10.png";
                }}
              />
            </div>

            {/* MODAL DETAILS */}
            <div className="modal-details">
              {/* TAGS + YEAR */}
              <div className="modal-tags">
                {selectedProject.tags &&
                  selectedProject.tags.map((tag, index) => (
                    <span key={`${tag}-${index}`} className="modal-tag">
                      {tag}
                    </span>
                  ))}

                {selectedProject.year && (
                  <span className="modal-year">{selectedProject.year}</span>
                )}
              </div>

              {/* TITLE */}
              <h2 className="modal-title">{selectedProject.title}</h2>

              {/* CATEGORY */}
              <p className="modal-category">{selectedProject.category}</p>

              {/* DESCRIPTION */}
              <p className="modal-desc">{selectedProject.description}</p>

              {/* ACTION BUTTONS */}
              <div className="modal-actions">
                <button
                  type="button"
                  className="modal-btn-primary"
                  onClick={() => {
                    closeModal();
                    if (onOpenContact) onOpenContact();
                  }}
                >
                  <span>Discuss Project</span>
                  <span className="modal-btn-arrow" aria-hidden="true">→</span>
                </button>

                {selectedProject.link && selectedProject.link !== "#" && (
                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="modal-btn-secondary"
                  >
                    <span>Visit Live Site</span>
                    <span className="modal-btn-arrow" aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
