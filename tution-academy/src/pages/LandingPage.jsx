import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  BookOpen,
  Clock,
  Video,
  FileText,
  ArrowRight,
  Calculator,
  Atom,
  Code2,
  CheckCircle2,
  CalendarDays,
  ShieldCheck,
  Menu,
  X,
  Sparkles,
  GraduationCap,
  Star,
  Play,
  ArrowUpRight,
  Users,
  Zap,
  ChevronRight,
  Sun,
  Moon,
} from "lucide-react";
import "./LandingPage.css";

const dailySlots = [
  { id: 1, time: "5:00 PM - 6:00 PM", status: "available" },
  { id: 2, time: "6:00 PM - 7:00 PM", status: "booked" },
  { id: 3, time: "7:00 PM - 8:00 PM", status: "available" },
  { id: 4, time: "8:00 PM - 9:00 PM", status: "booked" },
  { id: 5, time: "9:00 PM - 10:00 PM", status: "available" },
];

const courses = [
  {
    id: 1,
    title: "Mathematics",
    level: "Grade 10–12",
    price: "₹500",
    unit: "/ hour",
    icon: Calculator,
    tag: "MOST POPULAR",
    color: "blue",
    desc: "Build strong mathematical foundations with concept clarity, board exam preparation and step-by-step problem solving.",
    topics: ["Algebra", "Geometry", "Calculus"],
  },
  {
    id: 2,
    title: "Science & Physics",
    level: "School Level",
    price: "₹500",
    unit: "/ hour",
    icon: Atom,
    tag: "LIVE NUMERICALS",
    color: "purple",
    desc: "Understand science through practical explanations, formula mastery and focused chapter revisions.",
    topics: ["Physics", "Chemistry", "Science"],
  },
  {
    id: 3,
    title: "Computer Science",
    level: "School & College",
    price: "₹600",
    unit: "/ hour",
    icon: Code2,
    tag: "HANDS-ON",
    color: "green",
    desc: "Learn programming fundamentals, develop logical thinking and get guidance on coding projects.",
    topics: ["Python", "Programming", "Logic"],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.13 },
  },
};

function Reveal({ children, className = "", delay = 0 }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { delay }
      }
    >
      {children}
    </motion.div>
  );
}

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("lp-theme") || 
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("lp-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === "dark" ? "light" : "dark"));
  };

  const shouldReduceMotion = useReducedMotion();

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="lp-page">

      {/* NAVIGATION */}

      <nav className="lp-navbar">
        <div className="lp-nav-inner">

          <Link to="/" className="lp-brand" onClick={closeMenu}>
            <span className="lp-brand-icon">
              <BookOpen size={23} />
            </span>

            <span className="lp-brand-text">
              Mam's <strong>Academy</strong>
              <small>LEARN. GROW. ACHIEVE.</small>
            </span>
          </Link>

          <div className="lp-nav-right">
            <div className={`lp-nav-links ${menuOpen ? "open" : ""}`}>
              <a href="#timings" onClick={closeMenu}>Daily Slots</a>
              <a href="#courses" onClick={closeMenu}>Courses</a>
              <a href="#features" onClick={closeMenu}>How It Works</a>

              <Link
                to="/auth"
                className="lp-btn-primary"
                onClick={closeMenu}
              >
                Student Login <ArrowUpRight size={17} />
              </Link>
            </div>

            <button
              onClick={toggleTheme}
              className="lp-theme-toggle"
              title="Toggle theme"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button
              className="lp-mobile-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>

        </div>
      </nav>


      {/* HERO SECTION */}

      <header className="lp-hero">
        <div className="lp-hero-glow lp-glow-one" />
        <div className="lp-hero-glow lp-glow-two" />

        <div className="lp-hero-inner">

          <motion.div
            className="lp-hero-left"
            initial={shouldReduceMotion ? false : { opacity: 0, x: -45 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >

            <span className="lp-badge">
              <Sparkles size={15} />
              PERSONALIZED LEARNING EXPERIENCE
            </span>

            <h1>
              Learning made
              <br />
              <span>personal.</span>
              <br />
              Success made
              <br />
              <span className="lp-heading-outline">possible.</span>
            </h1>

            <p className="lp-hero-description">
              Your learning journey deserves personal attention.
              Experience focused one-on-one live classes, flexible
              daily slots and learning materials designed around you.
            </p>

            <div className="lp-hero-actions">

              <Link to="/auth" className="lp-btn-hero">
                Book Your Class
                <ArrowRight size={19} />
              </Link>

              <a href="#courses" className="lp-btn-ghost">
                <Play size={16} />
                Explore Courses
              </a>

            </div>

            <div className="lp-hero-trust">

              <div>
                <CheckCircle2 />
                <span>1-on-1 Classes</span>
              </div>

              <div>
                <CheckCircle2 />
                <span>Live Online Learning</span>
              </div>

              <div>
                <CheckCircle2 />
                <span>Free Study Notes</span>
              </div>

            </div>

          </motion.div>


          {/* HERO VISUAL */}

          <motion.div
            className="lp-hero-right"
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.88, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >

            <motion.div
              className="lp-floating-badge lp-floating-top"
              animate={shouldReduceMotion ? {} : { y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <span className="lp-floating-icon">
                <GraduationCap size={21} />
              </span>
              <span>
                <strong>Personal Attention</strong>
                <small>Focused learning</small>
              </span>
            </motion.div>

            <div className="lp-hero-visual">

              <div className="lp-visual-top">
                <span className="lp-visual-label">
                  <span className="lp-live-dot" />
                  YOUR LEARNING SPACE
                </span>
                <Sparkles size={20} />
              </div>

              <div className="lp-visual-content">

                <div className="lp-visual-icon">
                  <BookOpen size={39} />
                </div>

                <span className="lp-visual-small">
                  EVERY LESSON MATTERS
                </span>

                <h2>
                  One hour.
                  <br />
                  <span>One goal.</span>
                </h2>

                <p>
                  Learn at your pace with dedicated
                  one-on-one teaching sessions.
                </p>

                <div className="lp-visual-divider" />

                <div className="lp-visual-stats">
                  <div>
                    <strong>1:1</strong>
                    <small>Teaching</small>
                  </div>
                  <div>
                    <strong>60</strong>
                    <small>Minutes</small>
                  </div>
                  <div>
                    <strong>100%</strong>
                    <small>Focus</small>
                  </div>
                </div>

              </div>

              <div className="lp-visual-bottom">
                <span><ShieldCheck size={15} /> Dedicated learning</span>
                <span>ACADEMY</span>
              </div>

            </div>

            <motion.div
              className="lp-floating-badge lp-floating-bottom"
              animate={shouldReduceMotion ? {} : { y: [0, 9, 0] }}
              transition={{ duration: 3.5, repeat: Infinity }}
            >
              <span className="lp-floating-icon lp-green-icon">
                <CheckCircle2 size={21} />
              </span>
              <span>
                <strong>Study Materials</strong>
                <small>Accessible online</small>
              </span>
            </motion.div>

          </motion.div>

        </div>

        <div className="lp-hero-bottom">
          <span>SCROLL TO EXPLORE</span>
          <div className="lp-scroll-line" />
        </div>

      </header>


      {/* HIGHLIGHTS */}

      <section className="lp-highlights">
        <div className="lp-container lp-highlights-grid">

          {[
            { icon: Clock, title: "5 Daily Slots", desc: "Flexible evening timings" },
            { icon: Video, title: "Live Classes", desc: "Google Meet sessions" },
            { icon: FileText, title: "Study Materials", desc: "Notes through Google Drive" },
            { icon: ShieldCheck, title: "Secure Booking", desc: "No double booking" },
          ].map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal key={item.title} delay={index * 0.08}>
                <div className="lp-highlight-item">
                  <span className="lp-highlight-icon">
                    <Icon size={23} />
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}

        </div>
      </section>


      {/* DAILY SLOTS */}

      <section id="timings" className="lp-section">
        <div className="lp-container">

          <Reveal className="lp-section-head">
            <span className="lp-eyebrow">
              <CalendarDays size={15} /> CLASS SCHEDULE
            </span>
            <h2>
              Find your perfect
              <span> learning time.</span>
            </h2>
            <p>
              Five dedicated one-hour sessions every evening.
              Choose a convenient slot and start learning.
            </p>
          </Reveal>

          <div className="lp-slot-panel">

            <div className="lp-slot-panel-head">
              <div>
                <span className="lp-panel-label">DAILY SCHEDULE</span>
                <h3>Evening Batch</h3>
              </div>

              <span className="lp-schedule-time">
                <Clock size={15} /> 5 PM – 10 PM
              </span>
            </div>

            <div className="lp-legend">
              <span>
                <i className="lp-dot available" />
                Available
              </span>
              <span>
                <i className="lp-dot booked" />
                Booked
              </span>
            </div>

            <motion.div
              className="lp-slots-grid"
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
            >
              {dailySlots.map((slot) => (
                <motion.div
                  key={slot.id}
                  className={`lp-slot-card ${slot.status}`}
                  variants={fadeUp}
                  whileHover={shouldReduceMotion ? {} : { y: -5, scale: 1.02 }}
                >
                  <div className="lp-slot-card-top">
                    <span className="lp-slot-number">
                      SLOT 0{slot.id}
                    </span>
                    <span className={`lp-status-chip ${slot.status}`}>
                      {slot.status === "available" ? "Available" : "Booked"}
                    </span>
                  </div>

                  <div className="lp-slot-time">
                    <Clock size={18} />
                    <strong>{slot.time}</strong>
                  </div>

                  <div className="lp-slot-bottom">
                    <span>
                      {slot.status === "available"
                        ? "Ready to book"
                        : "Already reserved"}
                    </span>
                    <ChevronRight size={17} />
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <div className="lp-slot-note">
              <ShieldCheck size={18} />
              <p>
                Slot availability shown here is a sample preview.
                Actual availability is confirmed during booking.
              </p>
            </div>

            <Link to="/auth" className="lp-slot-cta">
              Login to Book Your Slot <ArrowRight size={18} />
            </Link>

          </div>

        </div>
      </section>


      {/* COURSES */}

      <section id="courses" className="lp-section lp-section-alt">
        <div className="lp-container">

          <Reveal className="lp-section-head">
            <span className="lp-eyebrow">
              <BookOpen size={15} /> OUR PROGRAMS
            </span>
            <h2>
              Learn what
              <span> moves you forward.</span>
            </h2>
            <p>
              Personalized academic support designed to
              strengthen your understanding and confidence.
            </p>
          </Reveal>

          <motion.div
            className="lp-courses-grid"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {courses.map((course) => {
              const Icon = course.icon;

              return (
                <motion.div
                  key={course.id}
                  className={`lp-course-card ${course.color}`}
                  variants={fadeUp}
                  whileHover={shouldReduceMotion ? {} : { y: -9 }}
                  transition={{ duration: 0.25 }}
                >

                  <div className="lp-course-top">
                    <span className="lp-course-icon">
                      <Icon size={26} />
                    </span>
                    <span className="lp-course-tag">
                      {course.tag}
                    </span>
                  </div>

                  <span className="lp-course-level">
                    {course.level}
                  </span>

                  <h3>{course.title}</h3>

                  <p className="lp-course-desc">
                    {course.desc}
                  </p>

                  <div className="lp-course-topics">
                    {course.topics.map((topic) => (
                      <span key={topic}>{topic}</span>
                    ))}
                  </div>

                  <div className="lp-course-divider" />

                  <div className="lp-course-footer">
                    <div className="lp-price">
                      <strong>{course.price}</strong>
                      <span>{course.unit}</span>
                    </div>

                    <Link to="/auth" className="lp-course-link">
                      Select Course <ArrowUpRight size={18} />
                    </Link>
                  </div>

                </motion.div>
              );
            })}
          </motion.div>

          <Reveal>
            <p className="lp-course-note">
              <ShieldCheck size={16} />
              Choose your course during the booking process.
            </p>
          </Reveal>

        </div>
      </section>


      {/* HOW IT WORKS */}

      <section id="features" className="lp-section">
        <div className="lp-container">

          <Reveal className="lp-section-head">
            <span className="lp-eyebrow">
              <Zap size={15} /> SIMPLE PROCESS
            </span>
            <h2>
              From booking
              <span> to learning.</span>
            </h2>
            <p>
              Everything you need for a smooth online learning experience.
            </p>
          </Reveal>

          <div className="lp-steps-grid">

            {[
              {
                number: "01",
                icon: CalendarDays,
                title: "Choose Your Slot",
                desc: "Sign in and select an available one-hour class slot.",
              },
              {
                number: "02",
                icon: Video,
                title: "Join Live Class",
                desc: "Receive your Google Meet details through email.",
              },
              {
                number: "03",
                icon: FileText,
                title: "Access Materials",
                desc: "Get your subject-wise study notes and PDFs through Google Drive.",
              },
            ].map((step, index) => {
              const Icon = step.icon;

              return (
                <Reveal key={step.number} delay={index * 0.12}>
                  <div className="lp-step-card">
                    <div className="lp-step-number">{step.number}</div>
                    <div className="lp-step-icon">
                      <Icon size={25} />
                    </div>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                    <span className="lp-step-arrow">
                      <ArrowUpRight size={19} />
                    </span>
                  </div>
                </Reveal>
              );
            })}

          </div>
        </div>
      </section>


      {/* CTA */}

      <section className="lp-cta-section">
        <div className="lp-container">
          <Reveal>
            <div className="lp-cta-card">

              <div className="lp-cta-glow" />

              <span className="lp-cta-label">
                <Star size={15} /> YOUR NEXT STEP STARTS HERE
              </span>

              <h2>
                Your goals deserve
                <br />
                <span>personal attention.</span>
              </h2>

              <p>
                Make every hour count. Start your learning journey
                with a personalized class today.
              </p>

              <Link to="/auth" className="lp-cta-button">
                Get Started Today <ArrowRight size={19} />
              </Link>

              <div className="lp-cta-decoration">
                <GraduationCap size={130} />
              </div>

            </div>
          </Reveal>
        </div>
      </section>


      {/* FOOTER */}

      <footer className="lp-footer">
        <div className="lp-container">

          <div className="lp-footer-main">

            <div className="lp-footer-brand">
              <Link to="/" className="lp-brand">
                <span className="lp-brand-icon">
                  <BookOpen size={22} />
                </span>
                <span className="lp-brand-text">
                  Mam's <strong>Academy</strong>
                  <small>LEARN. GROW. ACHIEVE.</small>
                </span>
              </Link>

              <p>
                Making personalized learning more accessible,
                one hour at a time.
              </p>
            </div>

            <div className="lp-footer-links">
              <h4>Explore</h4>
              <a href="#timings">Daily Slots</a>
              <a href="#courses">Our Courses</a>
              <a href="#features">How It Works</a>
            </div>

            <div className="lp-footer-links">
              <h4>Account</h4>
              <Link to="/auth">Student Login</Link>
              <Link to="/auth">Admin Login</Link>
            </div>

          </div>

          <div className="lp-footer-bottom">
            <p>© {new Date().getFullYear()} Mam's Tuition Academy. All rights reserved.</p>
            <span>Made for better learning.</span>
          </div>

        </div>
      </footer>

    </div>
  );
}
