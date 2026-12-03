import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import {
  ArrowRight,
  Code2,
  Cpu,
  CloudUpload,
  Smartphone,
  Lightbulb,
  Settings,
  Rocket,
  Users,
  Handshake,
  Star,
  Mail,
  Menu,
  X,
  ChevronDown,
  Github,
  Facebook,
  MessageCircle,
  ShieldCheck,
  TrendingUp,
  Globe,
  Phone, // Added Phone Icon
} from "lucide-react";
import logo from "./assets/apricity-logo.png";
import heroImage from "./assets/transparent logo.png";
import laptop from "./assets/laptop.jpg";
import Projects from "./projects.jsx";
import "./styles.css";

const services = [
  {
    icon: Globe,
    title: "Web Development",
    copy: "High-performance websites and web apps built for scale.",
  },
  {
    icon: Smartphone,
    title: "Mobile Applications",
    copy: "Native and cross-platform apps for iOS and Android.",
  },
  {
    icon: Cpu,
    title: "AI & Data Solutions",
    copy: "Smart, automated insights to drive business improvement.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Infrastructure",
    copy: "Enterprise-grade security and cloud architecture.",
  },
  {
    icon: TrendingUp,
    title: "Business Scaling",
    copy: "Tech strategies designed for long-term growth.",
  },
  {
    icon: Lightbulb,
    title: "Product Innovation",
    copy: "From initial concept to market-ready creation.",
  },
];

const values = [
  {
    icon: Rocket,
    title: (
      <>
        Innovative
        <br />
        Solutions
      </>
    ),
  },
  {
    icon: Users,
    title: (
      <>
        A Growing
        <br />
        Team
      </>
    ),
  },
  {
    icon: Handshake,
    title: (
      <>
        Trusted by
        <br />
        Clients
      </>
    ),
  },
  {
    icon: Star,
    title: (
      <>
        Driven by
        <br />
        Passion
      </>
    ),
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

function Home() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header" id="home">
        <div className="nav-wrap">
          <Logo />
          <button
            className="menu-toggle"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
          <nav className={menuOpen ? "nav-links open" : "nav-links"}>
            <a className="active" href="#home" onClick={closeMenu}>
              Home
            </a>
            <a href="#about" onClick={closeMenu}>
              About
            </a>
            <a href="#services" onClick={closeMenu}>
              Services
            </a>
            <Link to="/projects" onClick={closeMenu}>
              Projects
            </Link>
            <a href="#contact" onClick={closeMenu}>
              Contact
            </a>
          </nav>
          <a
            className="nav-cta"
            href="https://wa.me/94771234567"
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={15} /> Get in Touch <ArrowRight size={15} />
          </a>
        </div>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-glow glow-one" />
          <div className="hero-glow glow-two" />
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow">INNOVATION STARTS HERE</p>
              <h1 id="hero-title">Apricity</h1>
              <h2>
                Light in the Cold of{" "}
                <span className="gradient-text">Complexity.</span>
              </h2>
              <p className="hero-description">
                We build secure, scalable digital solutions — from smart
                AI-driven web and mobile apps to enterprise systems designed for
                long-term business growth.
              </p>
              <Link className="button button-gradient" to="/projects">
                Explore Our Work <ArrowRight size={17} />
              </Link>
            </div>
            <div className="hero-art-wrap">
              <img
                src={heroImage}
                alt="Hero illustration"
                className="hero-art"
              />
              <div className="orbit orbit-a" />
              <div className="orbit orbit-b" />
              <div className="orbit orbit-c" />
            </div>
          </div>
          <a
            href="#services"
            className="scroll-cue"
            aria-label="Scroll to services"
          >
            <ChevronDown size={20} />
          </a>
          <div className="wave wave-back" />
          <div className="wave wave-front" />
        </section>

        <section className="services-section section-shell" id="services">
          <div className="services-intro">
            <p className="section-kicker">
              <span /> What We Do
            </p>
            <h2>
              Turning Ideas
              <br />
              Into <span className="gradient-text">Impact</span>
            </h2>
            <p>
              From high-performance websites and mobile apps to AI-powered
              automation and secure infrastructure, we craft technology that
              drives measurable growth.
            </p>
            <a className="button button-outline" href="#services">
              Our Services <ArrowRight size={16} />
            </a>
          </div>
          <div className="service-grid">
            {services.map(({ icon: Icon, title, copy }) => (
              <article className="service-card" key={title}>
                <div className="service-icon">
                  <Icon size={29} strokeWidth={2.1} />
                </div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about-panel" id="about">
          <div className="about-image">
            <img src={laptop} alt="Apricity Workspace" className="laptop-img" />
          </div>
          <div className="about-copy">
            <p className="section-kicker light">
              <span /> About Apricity
            </p>
            <h2>
              More Than a <span className="pink-text">Tech</span> Company
            </h2>
            <p>
              At Apricity, we partner with businesses to build smart, secure,
              and scalable digital products. We don't just write code — we
              create long-term technology strategies that streamline operations,
              improve customer experiences, and position your business for the
              future.
            </p>
            <a className="button button-light-outline" href="#contact">
              Learn More <ArrowRight size={16} />
            </a>
          </div>
        </section>

        <section className="values-row" id="projects">
          {values.map(({ icon: Icon, title }, index) => (
            <div className="value-item" key={index}>
              <Icon size={43} strokeWidth={1.8} />
              <h3>{title}</h3>
            </div>
          ))}
        </section>

        <section className="contact-banner" id="contact">
          <div className="cta-art-slot">
            <img
              src={heroImage}
              alt="Brand illustration"
              className="cta-art-img"
            />
          </div>
          <div className="cta-copy">
            <h2>
              Let’s Build Something Great <span>Together</span>
            </h2>
            <p>Have a project in mind? We’d love to hear from you.</p>
          </div>
          <div className="cta-actions">
            <a className="button button-white" href="mailto:hello@apricity.lk">
              Contact Us <ArrowRight size={16} />
            </a>
          </div>
        </section>
      </main>

      {/* UPDATED FOOTER WITH CONTACT DETAILS */}
      <footer className="site-footer">
        <div className="footer-main">
          <Logo footer />
          <nav className="footer-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <Link to="/projects">Projects</Link>
            <a href="#contact">Contact</a>
          </nav>

          {/* Contact Details Block */}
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
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
