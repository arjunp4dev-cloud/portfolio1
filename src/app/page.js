"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';

export default function Home() {
  // --- Mobile Navbar Hamburger ---
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // --- Scroll Progress Bar & Scrolled Navbar ---
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolledPct = height > 0 ? (winScroll / height) * 100 : 0;
      setScrollProgress(scrolledPct);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // --- Typewriter Effect for Hero ---
  const textArray = ["Full Stack Developer", "MCA Graduate", "UI/UX Enthusiast", "Problem Solver"];
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    let timer;
    if (isTyping) {
      if (charIndex < textArray[textIndex].length) {
        timer = setTimeout(() => {
          setTypedText(prev => prev + textArray[textIndex].charAt(charIndex));
          setCharIndex(prev => prev + 1);
        }, 100);
      } else {
        timer = setTimeout(() => {
          setIsTyping(false);
        }, 2000);
      }
    } else {
      if (charIndex > 0) {
        timer = setTimeout(() => {
          setTypedText(prev => prev.substring(0, charIndex - 1));
          setCharIndex(prev => prev - 1);
        }, 60);
      } else {
        setIsTyping(true);
        setTextIndex(prev => (prev + 1) % textArray.length);
      }
    }
    return () => clearTimeout(timer);
  }, [charIndex, isTyping, textIndex]);

  // --- Intersection Observer for Scroll Reveals ---
  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // --- Statistics Count-Up Animation ---
  const statsRef = useRef(null);
  const [statCompletedProjects, setStatCompletedProjects] = useState(0);
  const [statTechnologies, setStatTechnologies] = useState(0);
  const [statInternshipMonths, setStatInternshipMonths] = useState(0);
  const [statPlacementReadiness, setStatPlacementReadiness] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const [entry] = entries;
      if (entry.isIntersecting) {
        const animateValue = (target, setter) => {
          let current = 0;
          const duration = 2000;
          const stepTime = Math.max(Math.floor(duration / target), 20);
          const timer = setInterval(() => {
            current += 1;
            setter(current);
            if (current >= target) {
              clearInterval(timer);
            }
          }, stepTime);
        };

        animateValue(15, setStatCompletedProjects);
        animateValue(12, setStatTechnologies);
        animateValue(6, setStatInternshipMonths);
        animateValue(100, setStatPlacementReadiness);

        observer.unobserve(entry.target);
      }
    }, {
      threshold: 0.3
    });

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }
    return () => observer.disconnect();
  }, []);

  // --- Skills Tab Filter & Animated Skill Bars ---
  const [activeTab, setActiveTab] = useState('all');
  const skillsRef = useRef(null);
  const [skillsAnimated, setSkillsAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const [entry] = entries;
      if (entry.isIntersecting) {
        setSkillsAnimated(true);
        observer.unobserve(entry.target);
      }
    }, {
      threshold: 0.1
    });

    if (skillsRef.current) {
      observer.observe(skillsRef.current);
    }
    return () => observer.disconnect();
  }, []);

  const skillsData = {
    frontend: [
      { name: "HTML5 / CSS3", level: 95, icon: <path d="M14.759 3.11L8 0 1.241 3.11 1.07 9.172 8 16l6.93-6.828.171-6.062zM8 1.29l5.903 2.716-.145 5.16L8 14.548 2.242 9.166l-.145-5.16L8 1.29z" /> },
      { name: "JavaScript (ES6+)", level: 90, icon: <path d="M12.9 14h1.6c.3 0 .5-.2.5-.5v-11c0-.3-.2-.5-.5-.5h-1.6c-.3 0-.5.2-.5.5v11c0 .3.2.5.5.5zM8.5 14h1.6c.3 0 .5-.2.5-.5v-11c0-.3-.2-.5-.5-.5H8.5c-.3 0-.5.2-.5.5v11c0 .3.2.5.5.5zM4 14h1.6c.3 0 .5-.2.5-.5v-11c0-.3-.2-.5-.5-.5H4c-.3 0-.5.2-.5.5v11c0 .3.2.5.5.5z" /> },
      { name: "React JS", level: 85, icon: <path d="M11.534 7h3.932a.25.25 0 0 1 .192.41l-1.966 2.36a.25.25 0 0 1-.384 0l-1.966-2.36a.25.25 0 0 1 .192-.41zm-8 0h3.932a.25.25 0 0 1 .192.41L5.7 9.77a.25.25 0 0 1-.384 0L3.342 7.41A.25.25 0 0 1 3.534 7z" /> },
      { name: "Bootstrap / Tailwind", level: 88, icon: <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z" /> }
    ],
    backend: [
      { name: "Python", level: 92, icon: <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0zM7 11.5a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-4a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v4zm3-2a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-2a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v2z" /> },
      { name: "Django", level: 88, icon: <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z" /> },
      { name: "REST APIs", level: 90, icon: <path d="M1.5 3a.5.5 0 0 0 0 1h13a.5.5 0 0 0 0-1h-13zm0 3a.5.5 0 0 0 0 1h13a.5.5 0 0 0 0-1h-13zm0 3a.5.5 0 0 0 0 1h13a.5.5 0 0 0 0-1h-13zm0 3a.5.5 0 0 0 0 1h13a.5.5 0 0 0 0-1h-13z" /> },
      { name: "MySQL & PostgreSQL", level: 85, icon: <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16zM5 8.5a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 0 1h-5a.5.5 0 0 1-.5-.5z" /> }
    ],
    tools: [
      { name: "Git", level: 90, icon: <path d="M15.698 7.287 8.712.302a1.03 1.03 0 0 0-1.457 0l-1.45 1.45 1.84 1.84a1.223 1.223 0 0 1 1.55 1.56l1.773 1.774a1.224 1.224 0 0 1 1.267 2.025 1.226 1.226 0 0 1-2.002-1.334L8.58 5.963v4.353a1.226 1.226 0 1 1-1.008-.036V5.887a1.226 1.226 0 0 1-.866-1.95L4.85 2.083l-4.55 4.55a1.03 1.03 0 0 0 0 1.457l6.986 6.986a1.03 1.03 0 0 0 1.457 0l6.955-6.955a1.03 1.03 0 0 0 0-1.457z" /> },
      { name: "GitHub", level: 92, icon: <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z" /> },
      { name: "VS Code / Postman", level: 88, icon: <path d="M10.478 1.647a.5.5 0 1 0-.956-.294l-4 13a.5.5 0 0 0 .956.294l4-13zM4.854 4.146a.5.5 0 1 0-.708-.708L1.707 5.896a.5.5 0 0 0 0 .708l2.439 2.439a.5.5 0 1 0 .708-.708L2.774 6.25l2.08-2.104zm6.292.708a.5.5 0 1 0 .708-.708l-2.439-2.439a.5.5 0 0 0-.708 0L6.274 4.146a.5.5 0 1 0 .708.708L9.06 2.774l2.086 2.08z" /> }
    ]
  };

  // --- Projects Grid Filter ---
  const [projectFilter, setProjectFilter] = useState('all');

  const projectsData = [
    {
      id: 1,
      category: "fullstack",
      name: "EVENTIX – Smart Event Ticket Booking",
      tags: ["Django", "Python", "REST API", "JS"],
      desc: "A comprehensive event booking marketplace with interactive real-time seat reservation concurrency, automated dynamic ticket QR code generation, and a secure reselling/refund ecosystem.",
      features: [
        "Interactive seat selection layout map",
        "Dual role dashboard: Admin & Customer",
        "Concurrency protection for seat holds",
        "Automated QR tickets and reseller market"
      ],
      gradient: "eventix-grad",
      gradientColors: ["#1e3a8a", "#1d4ed8"],
      circleColor: "#3b82f6",
      title: "EVENTIX",
      subtitle: "Smart Ticket Booking & Resale"
    },
    {
      id: 2,
      category: "fullstack",
      name: "MCA Placement Finder",
      tags: ["React JS", "Django", "MySQL", "Bootstrap"],
      desc: "An interactive academic dashboard connecting post-graduate students with recruiters, featuring student profile builders, dynamic job vacancy lists, and company application tracking pipelines.",
      features: [
        "Comprehensive student profiles & resume uploads",
        "HR posting portal and application tracking status",
        "Interactive statistics for university coordinators",
        "Clean notification alerts for placement milestones"
      ],
      gradient: "place-grad",
      gradientColors: ["#064e3b", "#047857"],
      circleColor: "#10b981",
      title: "MCA Placement Finder",
      subtitle: "Job Tracking & Recruitment System"
    },
    {
      id: 3,
      category: "web",
      name: "CAB Seat Sharing Platform",
      tags: ["HTML/CSS/JS", "Python", "API Integration", "PostgreSQL"],
      desc: "A peer-to-peer ride coordination utility that matches commuters along overlapping routes, calculates fair cost splits, and supports dynamic real-time seat bookings.",
      features: [
        "Overlap matching based on location inputs",
        "Cost sharing calculator per-mileage",
        "Interactive map routing coordinates integration",
        "Clean, glassmorphism dashboard controls"
      ],
      gradient: "cab-grad",
      gradientColors: ["#7c2d12", "#c2410c"],
      circleColor: "#ea580c",
      title: "CAB Seat Sharing",
      subtitle: "Route Matcher & Ride Optimizer"
    }
  ];

  // --- Contact Form Handling & Validation ---
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccessModalActive, setIsSuccessModalActive] = useState(false);
  const [successMessage, setSuccessMessage] = useState("Your message was sent successfully. Arjun will respond to you shortly!");

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    const { name, email, subject, message } = formData;

    if (!name || !email || !subject || !message) {
      alert("Please fill in all fields.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ name, email, subject, message })
      });

      const json = await response.json();

      if (response.ok) {
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: ''
        });
        setSuccessMessage(json.message || "Your message was sent successfully. Arjun will respond to you shortly!");
        setIsSuccessModalActive(true);
      } else {
        alert(json.message || "Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error(error);
      alert("Form submission failed. Please check your internet connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- Interactive Cursor Ambient Light (Premium Effect) ---
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [cursorOpacity, setCursorOpacity] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setCursorOpacity(1);
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    const handleMouseOut = () => {
      setCursorOpacity(0);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseout', handleMouseOut);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  return (
    <>
      {/* Interactive Cursor Ambient Light */}
      <div
        className="cursor-ambient-light"
        style={{
          position: 'fixed',
          width: '350px',
          height: '350px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(37, 99, 235, 0.06) 0%, rgba(37, 99, 235, 0) 70%)',
          pointerEvents: 'none',
          zIndex: -1,
          transform: 'translate(-50%, -50%)',
          transition: 'transform 0.1s ease-out, opacity 0.5s ease',
          opacity: cursorOpacity,
          left: `${cursorPos.x}px`,
          top: `${cursorPos.y}px`
        }}
      />

      {/* Floating Ambient Gradient Lights */}
      <div className="gradient-bg">
        <div className="grad-light-1"></div>
        <div className="grad-light-2"></div>
      </div>

      {/* Header / Navigation */}
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-container">
          <a href="#" className="logo">
            Arjun Dev P<span>.</span>
          </a>

          <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <li><a href="#home" className="nav-link" onClick={() => setIsMenuOpen(false)}>Home</a></li>
            <li><a href="#about" className="nav-link" onClick={() => setIsMenuOpen(false)}>About</a></li>
            <li><a href="#skills" className="nav-link" onClick={() => setIsMenuOpen(false)}>Skills</a></li>
            <li><a href="#projects" className="nav-link" onClick={() => setIsMenuOpen(false)}>Projects</a></li>
            <li><a href="#timeline" className="nav-link" onClick={() => setIsMenuOpen(false)}>Experience</a></li>
            <li><a href="#achievements" className="nav-link" onClick={() => setIsMenuOpen(false)}>Certifications</a></li>
            <li><a href="#contact" className="nav-link" onClick={() => setIsMenuOpen(false)}>Contact</a></li>
            <li>
              <a
                href="#contact"
                className="btn btn-secondary"
                style={{ padding: '8px 20px', fontSize: '0.85rem' }}
                onClick={() => setIsMenuOpen(false)}
              >
                Hire Me
              </a>
            </li>
          </ul>

          <button
            className={`hamburger ${isMenuOpen ? 'active' : ''}`}
            aria-label="Toggle navigation menu"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          {/* Scroll Progress Tracker */}
          <div className="scroll-progress-container">
            <div className="scroll-progress" style={{ width: `${scrollProgress}%` }}></div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-content">
              <div className="hero-badge">Available for Roles</div>
              <h1 className="hero-title">
                <span>Hi, I'm Arjun Dev P</span><br />
                <span className="typed-text">{typedText}</span>
              </h1>
              <p className="hero-desc">
                A passionate Software Developer and MCA Graduate specializing in building high-performance full-stack web
                applications, clean REST APIs, and responsive user interfaces. Focused on delivering premium, reliable, and
                user-centric software solutions.
              </p>
              <div className="hero-actions">
                <a href="#projects" className="btn btn-primary">
                  View Projects
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                    <path fillRule="evenodd"
                      d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z" />
                  </svg>
                </a>
                <a href="#contact" className="btn btn-secondary">Get In Touch</a>
              </div>

              <div className="social-links">
                <a href="https://github.com/arjunp4dev-cloud" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                    <path
                      d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
                  </svg>
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                    <path
                      d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 0 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z" />
                  </svg>
                </a>
                <a href="mailto:arjunp4dev@gmail.com" className="social-icon" aria-label="Email">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                    <path
                      d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4Zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1H2Zm13 2.383-4.708 2.825L15 11.105V5.383Zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741ZM1 11.105l4.708-2.897L1 5.383v5.722Z" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="hero-image-wrapper">
              <div className="hero-image-container">
                <Image
                  src="/assets/images/arjun_profile.png"
                  alt="Arjun Profile Photo"
                  className="hero-image"
                  width={320}
                  height={320}
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="section reveal">
        <div className="container">
          <h2 className="section-title">About <span>Me</span></h2>
          <div className="about-grid">
            <div className="about-text">
              <p>
                I am a Master of Computer Applications (MCA) graduate with a solid academic background and a deep obsession
                with full stack web development. Throughout my academic journey and personal endeavors, I have focused on
                translating ideas into premium digital products.
              </p>
              <p>
                My objective is to secure a challenging role as a Software Engineer where I can utilize my development
                expertise, analytical capabilities, and enthusiasm for problem-solving. I am committed to continuous
                learning and implementing software architecture best practices.
              </p>

              <div className="about-details">
                <div className="about-detail-item">
                  <span className="label">Degree</span>
                  <span className="val">Master of Computer Applications</span>
                </div>
                <div className="about-detail-item">
                  <span className="label">Location</span>
                  <span className="val">Kozhikode, Kerala</span>
                </div>
                <div className="about-detail-item">
                  <span className="label">Role Focus</span>
                  <span className="val">Full Stack Developer</span>
                </div>
                <div className="about-detail-item">
                  <span className="label">Interest</span>
                  <span className="val">UI/UX & Web Performance</span>
                </div>
              </div>
            </div>

            <div className="stats-grid" ref={statsRef}>
              <div className="stat-card">
                <div className="stat-num">{statCompletedProjects}+</div>
                <div className="stat-label">Projects Completed</div>
              </div>
              <div className="stat-card">
                <div className="stat-num">{statTechnologies}+</div>
                <div className="stat-label">Technologies Mastered</div>
              </div>
              <div className="stat-card">
                <div className="stat-num">{statInternshipMonths}m</div>
                <div className="stat-label">Internship Experience</div>
              </div>
              <div className="stat-card">
                <div className="stat-num">{statPlacementReadiness}%</div>
                <div className="stat-label">Placement Readiness</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section reveal" ref={skillsRef}>
        <div className="container">
          <h2 className="section-title">My <span>Skills</span></h2>
          <p className="section-subtitle">
            A comprehensive toolkit of languages, frameworks, databases, and development utilities I leverage to engineer
            premium applications.
          </p>

          <div className="skills-tabs">
            <button
              className={`skills-tab-btn ${activeTab === 'all' ? 'active' : ''}`}
              onClick={() => setActiveTab('all')}
            >
              All Skills
            </button>
            <button
              className={`skills-tab-btn ${activeTab === 'frontend' ? 'active' : ''}`}
              onClick={() => setActiveTab('frontend')}
            >
              Frontend
            </button>
            <button
              className={`skills-tab-btn ${activeTab === 'backend' ? 'active' : ''}`}
              onClick={() => setActiveTab('backend')}
            >
              Backend & DB
            </button>
            <button
              className={`skills-tab-btn ${activeTab === 'tools' ? 'active' : ''}`}
              onClick={() => setActiveTab('tools')}
            >
              Tools
            </button>
          </div>

          {/* Skill Grid Categories */}
          <div className="skills-wrapper">
            {/* Frontend Category */}
            {(activeTab === 'all' || activeTab === 'frontend') && (
              <div className="skills-category-wrapper">
                <h3 style={{ marginBottom: '20px', color: 'var(--text-primary)', fontSize: '1.3rem' }}>Frontend Technologies</h3>
                <div className="skills-pane" style={{ marginBottom: '40px' }}>
                  {skillsData.frontend.map((skill, index) => (
                    <div className="skill-card" key={index}>
                      <div className="skill-header">
                        <div className="skill-icon">
                          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                            {skill.icon}
                          </svg>
                        </div>
                        <div className="skill-name">{skill.name}</div>
                      </div>
                      <div className="skill-bar-container">
                        <div className="skill-bar" style={{ width: skillsAnimated ? `${skill.level}%` : '0%' }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Backend Category */}
            {(activeTab === 'all' || activeTab === 'backend') && (
              <div className="skills-category-wrapper">
                <h3 style={{ marginBottom: '20px', color: 'var(--text-primary)', fontSize: '1.3rem' }}>Backend & Databases</h3>
                <div className="skills-pane" style={{ marginBottom: '40px' }}>
                  {skillsData.backend.map((skill, index) => (
                    <div className="skill-card" key={index}>
                      <div className="skill-header">
                        <div className="skill-icon">
                          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                            {skill.icon}
                          </svg>
                        </div>
                        <div className="skill-name">{skill.name}</div>
                      </div>
                      <div className="skill-bar-container">
                        <div className="skill-bar" style={{ width: skillsAnimated ? `${skill.level}%` : '0%' }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tools Category */}
            {(activeTab === 'all' || activeTab === 'tools') && (
              <div className="skills-category-wrapper">
                <h3 style={{ marginBottom: '20px', color: 'var(--text-primary)', fontSize: '1.3rem' }}>Utilities & Dev Tools</h3>
                <div className="skills-pane">
                  {skillsData.tools.map((skill, index) => (
                    <div className="skill-card" key={index}>
                      <div className="skill-header">
                        <div className="skill-icon">
                          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                            {skill.icon}
                          </svg>
                        </div>
                        <div className="skill-name">{skill.name}</div>
                      </div>
                      <div className="skill-bar-container">
                        <div className="skill-bar" style={{ width: skillsAnimated ? `${skill.level}%` : '0%' }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section id="projects" className="section reveal">
        <div className="container">
          <h2 className="section-title">Featured <span>Projects</span></h2>
          <p className="section-subtitle">
            A hand-picked selection of major software solutions I designed and developed, focusing on robust backends,
            real-time concurrency, and premium interfaces.
          </p>

          <div className="projects-filter">
            <button
              className={`filter-btn ${projectFilter === 'all' ? 'active' : ''}`}
              onClick={() => setProjectFilter('all')}
            >
              All Projects
            </button>
            <button
              className={`filter-btn ${projectFilter === 'fullstack' ? 'active' : ''}`}
              onClick={() => setProjectFilter('fullstack')}
            >
              Full Stack
            </button>
            <button
              className={`filter-btn ${projectFilter === 'web' ? 'active' : ''}`}
              onClick={() => setProjectFilter('web')}
            >
              Web App
            </button>
          </div>

          <div className="projects-grid">
            {projectsData.map((project) => {
              const matchesFilter = projectFilter === 'all' || project.category === projectFilter;

              return (
                <div
                  className="project-card"
                  key={project.id}
                  style={{
                    display: matchesFilter ? 'flex' : 'none',
                    opacity: matchesFilter ? 1 : 0,
                    transform: matchesFilter ? 'translateY(0) scale(1)' : 'translateY(10px) scale(0.95)',
                    transition: 'opacity 0.3s ease, transform 0.3s ease'
                  }}
                >
                  <div className="project-img-wrapper">
                    <svg className="project-img" width="100%" height="100%" viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">
                      <rect width="100%" height="100%" fill="#0f172a" />
                      <defs>
                        <linearGradient id={project.gradient} x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor={project.gradientColors[0]} />
                          <stop offset="100%" stopColor={project.gradientColors[1]} />
                        </linearGradient>
                        <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(59, 130, 246, 0.05)" strokeWidth="1" />
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#grid)" />
                      <rect x="30" y="40" width="340" height="140" rx="10" fill={`url(#${project.gradient})`} opacity="0.8" stroke="rgba(255,255,255,0.05)" />
                      <text x="200" y="105" fontFamily="'Outfit', sans-serif" fontSize="24" fontWeight="bold" fill="#fff" textAnchor="middle">{project.title}</text>
                      <text x="200" y="130" fontFamily="'Inter', sans-serif" fontSize="12" fill="#93c5fd" textAnchor="middle">{project.subtitle}</text>
                      <circle cx="330" cy="70" r="15" fill={project.circleColor} opacity="0.6" />
                      <rect x="60" y="70" width="80" height="15" rx="4" fill="rgba(255,255,255,0.15)" />
                    </svg>
                    <div className="project-overlay">
                      <div className="project-links">
                        <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="project-link-btn" aria-label="GitHub Repository">
                          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 16 16">
                            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
                          </svg>
                        </a>
                        <a href="#" className="project-link-btn" aria-label="Live Demo">
                          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 16 16">
                            <path fillRule="evenodd" d="M8.636 3.5a.5.5 0 0 0-.5-.5H1.5A1.5 1.5 0 0 0 0 4.5v10A1.5 1.5 0 0 0 1.5 16h10a1.5 1.5 0 0 0 1.5-1.5V7.864a.5.5 0 0 0-1 0V14.5a.5.5 0 0 1-.5.5h-10a.5.5 0 0 1-.5-.5v-10a.5.5 0 0 1 .5-.5h6.636a.5.5 0 0 0 .5-.5z" />
                            <path fillRule="evenodd" d="M16 .5a.5.5 0 0 0-.5-.5h-5a.5.5 0 0 0 0 1h3.793L6.146 9.146a.5.5 0 1 0 .708.708L15 1.707V5.5a.5.5 0 0 0 1 0v-5z" />
                          </svg>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="project-info">
                    <div className="project-tags">
                      {project.tags.map((tag, i) => (
                        <span className="project-tag" key={i}>{tag}</span>
                      ))}
                    </div>
                    <h3 className="project-name">{project.name}</h3>
                    <p className="project-desc">{project.desc}</p>
                    <ul className="project-features">
                      {project.features.map((feature, i) => (
                        <li key={i}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Experience & Academic Timeline */}
      <section id="timeline" className="section reveal">
        <div className="container">
          <h2 className="section-title">Academic & <span>Project Experience</span></h2>
          <p className="section-subtitle">
            A timeline of my post-graduate studies, developer internships, academic milestones, and core projects.
          </p>

          <div className="timeline-container">
            {/* Item 1 */}
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <span className="timeline-date">2024 - 2026</span>
              <div className="timeline-content">
                <h3 className="timeline-title">Master of Computer Applications (MCA)</h3>
                <div className="timeline-org">Postgraduate Degree</div>
                <p className="timeline-desc">
                  Focused on advanced software engineering paradigms, database design, algorithms analysis, web
                  technologies, and cloud integrations. Graduated with honors.
                </p>
              </div>
            </div>

            {/* Item 2 */}
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <span className="timeline-date">2026</span>
              <div className="timeline-content">
                <h3 className="timeline-title">Web Developer Intern</h3>
                <div className="timeline-org">Tech Solutions Ltd.</div>
                <p className="timeline-desc">
                  Assisted in developing client backend REST APIs with Python and Django. Implemented front-end user
                  interfaces using React and verified API responses using Postman. Incremented caching strategies and
                  database indexes to optimize API response speeds by 20%.
                </p>
              </div>
            </div>

            {/* Item 3 */}
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <span className="timeline-date">2025</span>
              <div className="timeline-content">
                <h3 className="timeline-title">EVENTIX System Lead</h3>
                <div className="timeline-org">MCA Capstone Project</div>
                <p className="timeline-desc">
                  Architected the core system models, state machines, and concurrency locking mechanisms for booking
                  tickets. Programmed Django REST endpoints, integrated automated QR code scanners, and verified database
                  locks.
                </p>
              </div>
            </div>

            {/* Item 4 */}
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <span className="timeline-date">2021 - 2024</span>
              <div className="timeline-content">
                <h3 className="timeline-title">Bachelor of Computer Applications (BCA)</h3>
                <div className="timeline-org">Undergraduate Degree</div>
                <p className="timeline-desc">
                  Learnt fundamental object-oriented programming (C++, Java), data structures, data analysis, systems
                  architecture, and basic database normalization.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements & Certifications */}
      <section id="achievements" className="section reveal">
        <div className="container">
          <h2 className="section-title">Certifications & <span>Achievements</span></h2>
          <p className="section-subtitle">
            Certifications and milestones recognizing my dedication to software development and computer science fields.
          </p>

          <div className="achievements-grid">
            {/* Achievement 1 */}
            <div className="achievement-card">
              <div className="achievement-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M2.5.5A.5.5 0 0 1 3 0h10a.5.5 0 0 1 .5.5c0 .538-.012 1.05-.034 1.536a3 3 0 1 1-1.133 5.89c-.79 1.865-1.878 2.777-2.833 3.011v2.173l1.425.356c.194.048.319.232.319.437a.5.5 0 0 1-.5.5H5.5a.5.5 0 0 1-.5-.5c0-.205.125-.389.319-.437L6.75 13.62v-2.17c-.955-.234-2.043-1.146-2.833-3.012a3 3 0 1 1-1.132-5.89A32.222 32.222 0 0 1 2.5.5zm.97 4.84a2 2 0 1 0 0-3.669 31.393 31.393 0 0 0-.071 3.67zM12.53 1.671a2 2 0 1 0 0 3.67 31.39 31.39 0 0 0 .071-3.67z" />
                </svg>
              </div>
              <div className="achievement-details">
                <h4>Advanced Python Certification</h4>
                <p>Authorized by leading certification body, validating deep understanding of generators, decorators, memory management, and asynchronous Python programming.</p>
              </div>
            </div>

            {/* Achievement 2 */}
            <div className="achievement-card">
              <div className="achievement-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M3.5 11.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5z" />
                </svg>
              </div>
              <div className="achievement-details">
                <h4>Full Stack Web Development</h4>
                <p>Credential validating proficiency in frontend frameworks (React), UI libraries (Bootstrap, Tailwind), backend APIs (Node/Django), and database systems.</p>
              </div>
            </div>

            {/* Achievement 3 */}
            <div className="achievement-card">
              <div className="achievement-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16zM5.5 6.5A.5.5 0 0 1 6 6h4a.5.5 0 0 1 0 1H6a.5.5 0 0 1-.5-.5z" />
                </svg>
              </div>
              <div className="achievement-details">
                <h4>MCA Academic Excellence</h4>
                <p>Ranked in the top 5% of the postgraduate class, with consistent academic distinction in Advanced Database systems and Web Engineering.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section reveal">
        <div className="container">
          <h2 className="section-title">Get In <span>Touch</span></h2>
          <p className="section-subtitle">
            Have a job opportunity, a project proposal, or simply want to say hello? Drop me a message and I'll get back to
            you shortly.
          </p>

          <div className="contact-grid">
            <div className="contact-info">
              {/* Contact Detail 2 */}
              <div className="contact-card">
                <div className="contact-card-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4Zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1H2Zm13 2.383-4.708 2.825L15 11.105V5.383Zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741ZM1 11.105l4.708-2.897L1 5.383v5.722Z" />
                  </svg>
                </div>
                <div className="contact-card-details">
                  <span className="label">Email Me</span>
                  <span className="val">arjunp4dev@gmail.com</span>
                </div>
              </div>

              {/* Contact Detail 3 */}
              <div className="contact-card">
                <div className="contact-card-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
                  </svg>
                </div>
                <div className="contact-card-details">
                  <span className="label">Follow GitHub</span>
                  <span className="val">
                    <a href="https://github.com/arjunp4dev-cloud" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>
                      github.com/arjunp4dev-cloud
                    </a>
                  </span>
                </div>
              </div>
            </div>

            <div className="contact-form-wrapper">
              <form id="contactForm" className="contact-form" onSubmit={handleFormSubmit}>
                <div className="form-group">
                  <input
                    type="text"
                    id="name"
                    className="form-control"
                    placeholder=" "
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                  <label htmlFor="name">Your Name</label>
                </div>
                <div className="form-group">
                  <input
                    type="email"
                    id="email"
                    className="form-control"
                    placeholder=" "
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                  <label htmlFor="email">Your Email</label>
                </div>
                <div className="form-group">
                  <input
                    type="text"
                    id="subject"
                    className="form-control"
                    placeholder=" "
                    required
                    value={formData.subject}
                    onChange={handleInputChange}
                  />
                  <label htmlFor="subject">Subject</label>
                </div>
                <div className="form-group">
                  <textarea
                    id="message"
                    className="form-control"
                    placeholder=" "
                    required
                    value={formData.message}
                    onChange={handleInputChange}
                  ></textarea>
                  <label htmlFor="message">Message</label>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ justifyContent: 'center', width: '100%', height: '50px' }}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <span>Sending Message...</span>
                  ) : (
                    <>
                      Send Message
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M15.854.146a.5.5 0 0 1 .11.54l-5.819 14.547a.75.75 0 0 1-1.329.124l-3.178-4.995L.643 7.184a.75.75 0 0 1 .124-1.33L15.314.037a.5.5 0 0 1 .54.11ZM6.636 10.07l2.761 4.338L14.13 2.576 6.636 10.07Zm-.707-1.169L1.87 6.145l7.034-2.814L5.93 8.901Z" />
                      </svg>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Success Modal Popup */}
      <div id="successModal" className={`modal ${isSuccessModalActive ? 'active' : ''}`}>
        <div className="modal-content">
          <div className="modal-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 16 16">
              <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z" />
            </svg>
          </div>
          <h3 className="modal-title">Thank You!</h3>
          <p className="modal-text">{successMessage}</p>
          <button
            id="modalCloseBtn"
            className="btn btn-primary"
            style={{ width: '120px', justifyContent: 'center', margin: '0 auto' }}
            onClick={() => setIsSuccessModalActive(false)}
          >
            Close
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer>
        <div className="container">
          <div className="footer-content">
            <a href="#" className="logo">
              Arjun<span>.</span>
            </a>
            <div className="footer-links">
              <a href="#home" className="footer-link">Home</a>
              <a href="#about" className="footer-link">About</a>
              <a href="#skills" className="footer-link">Skills</a>
              <a href="#projects" className="footer-link">Projects</a>
              <a href="#contact" className="footer-link">Contact</a>
            </div>
          </div>
          <div className="footer-copy">
            &copy; {new Date().getFullYear()} Arjun. All rights reserved. Designed for professional showcase.
          </div>
        </div>
      </footer>
    </>
  );
}
