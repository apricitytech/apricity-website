import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Mail,
  Menu,
  X,
  Github,
  Facebook,
  MessageCircle,
  Phone,
} from "lucide-react";
import logo from "./assets/apricity-logo.png";
import heroImage from "./assets/transparent logo.png";
import laundryImage from "./assets/laundry-erp.jpg";
// import salonImage from "./assets/salon.jpg";

import "./styles.css";
import "./projects.css";

const CATEGORIES = [
  "All",
  "Live Client Project",
  "Web Design",
  "Ongoing Projects",
];

const PROJECTS = [
  {
    id: 1,
    category: "Live Client Project",
    title: "Laundry ERP System",
    summary:
      "End-to-end management system built for Clips Laundry, Boralesgamuwa.",
    image: laundryImage,
    gradient: "linear-gradient(135deg, #f20b70 0%, #8e089c 52%, #2416b8 100%)",
    tags: ["Live in Production", "React", "Node.js"],
  },
  {
    id: 2,
    category: "Web Design",
    title: "Salon Portfolio Template",
    summary:
      "A custom-designed portfolio and booking template for the beauty industry.",
    // image: salonImage,
    gradient: "linear-gradient(135deg, #2416b8 0%, #6500a8 55%, #f20b70 100%)",
    tags: ["Template", "React", "UI/UX"],
  },
  {
    id: 3,
    category: "Ongoing Projects",
    title: "Ongoing E-Commerce Website",
    summary:
      "A modern online store with product filtering and secure checkout.",
    gradient: "linear-gradient(135deg, #6500a8 0%, #c0008b 50%, #f20b70 100%)",
    tags: ["Ongoing", "React", "E-Commerce"],
  },
  {
    id: 4,
    category: "Ongoing Projects",
    title: "Ongoing Book Store Mobile App",
    summary:
      "A mobile application for browsing and purchasing books on the go.",
    gradient: "linear-gradient(135deg, #171947 0%, #4b159c 52%, #f20b70 100%)",
    tags: ["Ongoing", "React Native", "Mobile"],
  },
  {
    id: 5,
    category: "Ongoing Projects",
    title: "Ongoing Business Portfolio Website",
    summary: "A clean, high-performance website to showcase business services.",
    gradient: "linear-gradient(135deg, #2416b8 0%, #5213a3 55%, #8910a8 100%)",
    tags: ["Ongoing", "React", "Web Design"],
  },
];

function Logo({ footer = false }) {
  return (
    <Link
      to="/"
      className={`brand ${footer ? "brand-footer" : ""}`}
      aria-label="Apricity home"
    >
      <img src={logo} alt="Apricity — Light in the Cold of Complexity" />
    </Link>
  );
}

export default function ProjectsPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");

  const closeMenu = () => setMenuOpen(false);

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  // Split them exactly as before for the desktop layout
  const leftColumnProjects = filteredProjects.filter((_, idx) => idx % 2 === 0);
  const rightColumnProjects = filteredProjects.filter(
    (_, idx) => idx % 2 === 1,
  );

  return (
    <div className="projects-page">
      {/* HEADER */}
      <header className="site-header projects-header" id="home">
        <div className="nav-wrap">
          <Logo />
          <button
            className="menu-toggle light-toggle"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
          <nav
            className={
              menuOpen
                ? "nav-links nav-links-dark open"
                : "nav-links nav-links-dark"
            }
          >
            <Link to="/" onClick={closeMenu}>
              Home
            </Link>
            <Link to="/#about" onClick={closeMenu}>
              About
            </Link>
            <Link to="/#services" onClick={closeMenu}>
              Services
            </Link>
            <Link to="/projects" className="active" onClick={closeMenu}>
              Projects
            </Link>
            <Link to="/#contact" onClick={closeMenu}>
              Contact
            </Link>
          </nav>
          <a
            className="nav-cta nav-cta-light"
            href="https://wa.me/94774365939"
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={15} /> Get in Touch <ArrowRight size={15} />
          </a>
        </div>
      </header>

      <main>
        {/* GRADIENT HERO */}
        <section
          className="projects-hero"
          aria-labelledby="projects-hero-title"
        >
          <div className="projects-hero-glow glow-left" />
          <div className="projects-hero-glow glow-right" />

          <div className="projects-hero-inner">
            <div className="projects-hero-copy">
              <p className="section-kicker light">
                <span /> Our Work
              </p>
              <h1 id="projects-hero-title">
                Light in the Cold of <br />
                <span className="gradient-text">Complexity</span>
              </h1>
              <p className="projects-hero-sub">
                Explore the products we have built, one story at a time.
              </p>
            </div>

            {/* CRYSTAL CORE ANIMATION */}
            <div className="projects-hero-art" aria-hidden="true">
              <img src={heroImage} alt="" className="projects-spark-img" />
              <div className="crystal-ring ring-1" />
              <div className="crystal-ring ring-2" />
              <div className="crystal-ring ring-3" />
            </div>
          </div>

          {/* FLOATING FILTER PILL BAR */}
          <div className="filter-bar-wrap">
            <div
              className="filter-pill-bar"
              role="tablist"
              aria-label="Filter projects by category"
            >
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  role="tab"
                  aria-selected={activeCategory === category}
                  className={`filter-pill ${activeCategory === category ? "active" : ""}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECT SHOWCASE */}
        <section className="projects-showcase section-shell" id="projects">
          {/* 1. DESKTOP LAYOUT (2 Columns) */}
          <div className="desktop-grid staggered-grid">
            {/* LEFT COLUMN */}
            <div className="staggered-col staggered-col-left">
              {leftColumnProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>

            {/* RIGHT COLUMN */}
            <div className="staggered-col staggered-col-right">
              <div className="right-col-intro">
                <span className="right-col-eyebrow">CRAFTED FOR IMPACT</span>
                <h3>
                  Engineered for scale, designed around{" "}
                  <span className="gradient-text">real people.</span>
                </h3>
                <p>
                  From fast, budget-friendly apps to test a new idea, to massive
                  secure platforms that run your entire business—we build
                  technology that delivers real, measurable results.
                </p>
              </div>

              {rightColumnProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>

          {/* 2. MOBILE LAYOUT (Stacked in exact order) */}
          <div className="mobile-grid">
            {/* Intro first on mobile */}
            <div className="right-col-intro">
              <span className="right-col-eyebrow">CRAFTED FOR IMPACT</span>
              <h3>
                Engineered for scale, designed around{" "}
                <span className="gradient-text">real people.</span>
              </h3>
              <p>
                From fast, budget-friendly apps to test a new idea, to massive
                secure platforms that run your entire business—we build
                technology that delivers real, measurable results.
              </p>
            </div>

            {/* Then all projects vertically */}
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        {/* GRADIENT CTA BANNER */}
        <section className="projects-cta-wrap" id="contact">
          <div className="projects-cta-banner">
            <div className="projects-cta-orbit" aria-hidden="true" />
            <h2>Let’s Build Something Great Together</h2>
            <a
              className="button button-white"
              href="mailto:apricity.developers@gmail.com"
            >
              Contact Us <ArrowRight size={16} />
            </a>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="footer-main">
          <Logo footer />
          <nav className="footer-links">
            <Link to="/">Home</Link>
            <Link to="/#about">About</Link>
            <Link to="/#services">Services</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/#contact">Contact</Link>
          </nav>

          <div className="footer-contact-details">
            <a
              href="mailto:apricity.developers@gmail.com"
              className="footer-contact-item"
            >
              <Mail size={16} /> apricity.developers@gmail.com
            </a>
            <a
              href="https://wa.me/94774365939"
              target="_blank"
              rel="noreferrer"
              className="footer-contact-item"
            >
              <Phone size={16} /> +94 77 436 5939
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/apricitytech"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              data-tooltip="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href="https://www.facebook.com/share/1A7TMXYbRi/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              data-tooltip="Facebook"
            >
              <Facebook size={18} />
            </a>
            <a
              href="https://wa.me/94774365939"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              data-tooltip="WhatsApp"
            >
              <MessageCircle size={18} />
            </a>
            <a
              href="mailto:apricity.developers@gmail.com"
              aria-label="Email"
              data-tooltip="Email Us"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Apricity. All rights reserved.
          </span>
          <span>Innovate · Create · Inspire</span>
        </div>
      </footer>
    </div>
  );
}

// Simplified Card
function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div
        className="project-preview"
        style={project.image ? {} : { background: project.gradient }}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="project-real-img"
          />
        ) : (
          <div className="preview-wireframe">
            <span className="wire-line wire-lg" />
            <span className="wire-line wire-md" />
            <span className="wire-line wire-sm" />
          </div>
        )}
      </div>

      <div className="project-card-body">
        <span className="project-badge">{project.category}</span>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>

        <div className="project-tags-mini">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
    </article>
  );
}
