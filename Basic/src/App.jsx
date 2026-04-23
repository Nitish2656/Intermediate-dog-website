import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import {
  MessageSquare, User, Star, ArrowUpRight, ArrowDown,
  Play, Activity, Brain, Home, PawPrint, Dog,
  ChevronLeft, ChevronRight
} from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const wordAnimation = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
  }
};

const pulseAnim = {
  animate: {
    scale: [1, 1.05, 1],
    transition: { duration: 3, repeat: Infinity, ease: "easeInOut" }
  }
};

const MagneticButton = ({ children, className, filled }) => {
  const ref = useRef(null);
  const [position, setPosition] = React.useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    setPosition({ x: x * 0.3, y: y * 0.3 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={className}
    >
      {children}
    </motion.button>
  );
};

function App() {
  const containerRef = useRef(null);
  const carouselRef = useRef(null);
  const [siteLevel, setSiteLevel] = useState('basic'); // basic, intermediate, advanced
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Reveal animation delay
    const timer = setTimeout(() => setIsLoaded(true), 1000);
    
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  const scrollCarousel = (direction) => {
    if (carouselRef.current) {
      const scrollAmount = 344; // Card width (320) + gap (24)
      carouselRef.current.scrollBy({ left: direction * scrollAmount, behavior: 'smooth' });
    }
  };

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const heroDogY = useTransform(scrollYProgress, [0, 0.3], [0, siteLevel === 'advanced' ? -150 : -100]);
  const blobScale = useTransform(scrollYProgress, [0, 0.3], [1, siteLevel === 'advanced' ? 1.3 : 1.2]);

  const [activeTesti, setActiveTesti] = useState(0);
  const testimonials = [
    {
      name: "ELEANOR VANCE",
      text: "\"The personalized training changed everything. Our shy pup is now confident and happy. A second home we trust completely.\"",
      date: "MARCH 15, 2024",
      updated: "UPDATED 13, 2024",
      img: "/images/testimonial.png"
    },
    {
      name: "MARCUS CHEN",
      text: "\"A literal game-changer for my high-energy husky. The staff is knowledgeable and patient. Five stars aren't enough!\"",
      date: "APRIL 02, 2024",
      updated: "UPDATED 15, 2024",
      img: "/images/hero_woman.png"
    },
    {
      name: "SARAH JENKINS",
      text: "\"The boarding facilities are top-notch. I never worry about my dog's safety or happiness when I'm away. Highly recommend!\"",
      date: "FEBRUARY 28, 2024",
      updated: "UPDATED 10, 2024",
      img: "/images/woman_dog.png"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTesti((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const splitText = (text) => {
    return text.split(" ").map((word, i) => (
      <span key={i} style={{ display: 'inline-block', overflow: 'hidden', paddingRight: '0.2em' }}>
        <motion.span variants={wordAnimation} style={{ display: 'inline-block' }}>
          {word}
        </motion.span>
      </span>
    ));
  };

  const [showLevelMenu, setShowLevelMenu] = useState(false);

  return (
    <div ref={containerRef} style={{ overflow: 'hidden', position: 'relative' }}>
      {/* Page Reveal Animation */}
      <AnimatePresence>
        {!isLoaded && (
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="reveal-overlay colorful-gradient"
          >
            <div className="floating-paws">
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ 
                    y: [0, -100, 0], 
                    x: [0, i % 2 === 0 ? 50 : -50, 0],
                    rotate: [0, 360],
                    opacity: [0.1, 0.3, 0.1]
                  }}
                  transition={{ duration: 5 + i, repeat: Infinity, ease: "linear" }}
                  className="bg-paw"
                  style={{ 
                    left: `${(i + 1) * 15}%`, 
                    top: `${(i + 1) * 10}%` 
                  }}
                >
                  <PawPrint size={60} />
                </motion.div>
              ))}
            </div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="reveal-content"
            >
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="loader-dog-icon"
              >
                <Dog size={80} />
              </motion.div>
              <div className="reveal-logo">
                PAW <span>CARE</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Single Floating Level Switcher Button */}
      <div className="fab-container">
        <AnimatePresence>
          {showLevelMenu && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.9 }}
              className="level-menu"
            >
              {[
                { id: 'basic', label: 'LEVEL A', href: '#' },
                { id: 'intermediate', label: 'LEVEL B', href: '#' },
                { id: 'advanced', label: 'LEVEL C', href: '#' }
              ].map((lvl) => (
                <a
                  key={lvl.id}
                  href={lvl.href}
                  onClick={(e) => {
                    if (lvl.href === '#') {
                      e.preventDefault();
                      setSiteLevel(lvl.id);
                      setShowLevelMenu(false);
                    }
                  }}
                  className={`menu-btn ${siteLevel === lvl.id ? 'active' : ''}`}
                  style={{ textDecoration: 'none' }}
                >
                  {lvl.label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
        <button 
          className={`fab-main ${showLevelMenu ? 'open' : ''}`}
          onClick={() => setShowLevelMenu(!showLevelMenu)}
        >
          <div className="fab-icon">
            {siteLevel === 'basic' ? 'A' : siteLevel === 'intermediate' ? 'B' : 'C'}
          </div>
          <span className="fab-label">LEVEL</span>
        </button>
      </div>

      <div className="container">
        {siteLevel === 'basic' ? (
          <>
            {/* Navbar / Brand */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="brand"
            >
              PAW <span>CARE</span>
            </motion.div>

            {/* Hero Section */}
            <section className="hero-section">
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="hero-left"
              >
                <motion.h1 className="hero-title" style={{ display: 'block' }}>
                  {splitText("EXPERT CARE")} <br /> {splitText("FOR A HAPPIER,")} <br /> {splitText("HEALTHIER DOG.")}
                </motion.h1>
                <motion.p variants={fadeInUp} className="hero-desc">
                  Our goal is to create a secure, fun, and loving environment for every one of your furry companions.
                </motion.p>
                <motion.div variants={fadeInUp} className="hero-cta">
                  <MagneticButton className="btn-pill">
                    GET A FREE CONSULT
                    <span className="icon-circle"><MessageSquare size={16} /></span>
                  </MagneticButton>
                  <MagneticButton className="btn-pill filled">
                    MEET OUR DOG LOVERS
                    <span className="icon-circle"><User size={16} /></span>
                  </MagneticButton>
                </motion.div>
                <motion.div variants={fadeInUp} className="hero-breeds">
                  WORK WITH<br />ALL BREEDS
                  <div className="avatar-stack">
                    <motion.img whileHover={{ scale: 1.2, zIndex: 10 }} src="/images/card_1.png" alt="breed 1" />
                    <motion.img whileHover={{ scale: 1.2, zIndex: 10 }} src="/images/card_2.png" alt="breed 2" />
                    <motion.img whileHover={{ scale: 1.2, zIndex: 10 }} src="/images/frenchie.png" alt="breed 3" />
                    <motion.div whileHover={{ scale: 1.1 }} className="more"><ArrowUpRight size={18} /></motion.div>
                  </div>
                </motion.div>
              </motion.div>

              <div className="hero-center">
                <motion.div
                  style={{ scale: blobScale, y: heroDogY }}
                  variants={pulseAnim}
                  animate="animate"
                  className="blob-bg"
                >
                  <motion.img
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    src="/images/hero_dog.png"
                    alt="Jumping Dog"
                    className="hero-dog"
                  />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1, duration: 0.8 }}
                  className="scroll-indicator"
                >
                  <PawPrint size={20} />
                  <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    style={{ marginTop: 'auto' }}
                  >
                    <ArrowDown size={16} />
                  </motion.div>
                </motion.div>
              </div>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="hero-right"
              >
                <motion.div variants={fadeInUp} className="reviews-badge">
                  <div className="avatar-stack">
                    <motion.img whileHover={{ scale: 1.2, zIndex: 10 }} src="/images/card_1.png" alt="review 1" />
                    <motion.img whileHover={{ scale: 1.2, zIndex: 10 }} src="/images/card_2.png" alt="review 2" />
                    <motion.img whileHover={{ scale: 1.2, zIndex: 10 }} src="/images/frenchie.png" alt="review 3" />
                  </div>
                  <div>
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="rating">4.9 <Star fill="#ffcc00" color="#ffcc00" size={16} /></motion.div>
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="count">800+ reviews</motion.div>
                  </div>
                </motion.div>

                <motion.ul variants={staggerContainer} className="services-list">
              {[
                { name: 'AGILITY TRAINING', icon: Activity, active: true },
                { name: 'BEHAVIORAL CONSULTING', icon: Brain },
                { name: 'DELUXE BOARDING', icon: Home },
                { name: 'WELLNESS SPAW', icon: PawPrint },
                { name: 'DOG WALKING', icon: Dog },
              ].map((s, i) => (
                <motion.li
                  variants={fadeInUp}
                  whileHover={{ x: 15, color: 'var(--text-main)' }}
                  key={i}
                  className={s.active ? 'active' : ''}
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}
                >
                  <span style={{ display: 'inline-block', overflow: 'hidden' }}>
                    <motion.span 
                      initial={{ y: '100%' }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.8, delay: 0.5 + (i * 0.1), ease: [0.16, 1, 0.3, 1] }}
                      style={{ display: 'inline-block' }}
                    >
                      {s.name}
                    </motion.span>
                  </span>
                  <motion.span 
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 }}
                    whileHover={{ rotate: 360, scale: 1.2 }}
                  >
                    <s.icon size={18} color={s.active ? 'var(--text-main)' : "var(--text-muted)"} />
                  </motion.span>
                </motion.li>
              ))}
            </motion.ul>
              </motion.div>
            </section>

            {/* Peace of Mind Section */}
            <section className="peace-section">
              <motion.div
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
                variants={fadeInUp}
                className="playtime-circle"
              >
                <motion.img
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.5 }}
                  src="/images/card_2.png" alt="Playtime"
                />
                <motion.button
                  whileHover={{ scale: 1.2, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  className="play-btn"
                >
                  <Play fill="currentColor" size={20} />
                </motion.button>
                <svg className="rotating-text" viewBox="0 0 200 200">
                  <path id="curve" d="M 100 100 m -80 0 a 80 80 0 1 1 160 0 a 80 80 0 1 1 -160 0" fill="transparent" />
                  <text fontSize="14" letterSpacing="2" fontWeight="600" style={{ textTransform: 'uppercase' }}>
                    <textPath href="#curve">Watch our carefree playtime • Watch our carefree playtime • </textPath>
                  </text>
                </svg>
              </motion.div>

              <motion.h2
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeInUp}
                className="peace-title"
              >
                {splitText("PEACE OF MIND,")} <br /> {splitText("NO MATTER HOW")} <br /> {splitText("FAR AWAY.")}
              </motion.h2>

              <motion.div
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={staggerContainer}
                className="story-cluster"
              >
                <motion.img
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  variants={fadeInUp} src="/images/card_1.png" className="circle-img img-1"
                />
                <motion.img
                  animate={{ y: [0, 15, 0], x: [0, 5, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  variants={fadeInUp} src="/images/testimonial.png" className="circle-img img-2"
                />
                <motion.img
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  variants={fadeInUp} src="/images/card_2.png" className="circle-img img-3"
                />
                <motion.img
                  animate={{ x: [0, -10, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                  variants={fadeInUp} src="/images/frenchie.png" className="circle-img img-4"
                />
                <motion.div whileHover={{ scale: 1.1, rotate: -5 }} className="learn-more-badge">
                  LEARN THEIR<br />STORIES
                </motion.div>
              </motion.div>
            </section>

            {/* Benefits Section */}
            <section className="benefits-section">
              <motion.div
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeInUp}
                className="benefits-left container" style={{ paddingRight: 0 }}
              >
                <div>
                  <h2 className="benefits-title">
                    {splitText("Discover our")} <br /> {splitText("holistic benefits.")}
                    <motion.span
                      initial={{ width: 0 }}
                      whileInView={{ width: 100 }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="title-line"
                    ></motion.span>
                  </h2>
                </div>
                <div className="pagination">
                  <motion.span whileHover={{ scale: 1.2, color: 'var(--text-main)' }}>01</motion.span>
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    transition={{ duration: 1, delay: 0.8 }}
                    style={{ originX: 0 }}
                    className="line"
                  ></motion.div>
                  <motion.span whileHover={{ scale: 1.2, color: 'var(--text-main)' }} style={{ color: 'var(--text-muted)' }}>02</motion.span>
                  <motion.span whileHover={{ scale: 1.2, color: 'var(--text-main)' }} style={{ color: 'var(--text-muted)' }}>03</motion.span>
                  <motion.span whileHover={{ scale: 1.2, color: 'var(--text-main)' }} style={{ color: 'var(--text-muted)' }}>04</motion.span>
                  <motion.span whileHover={{ scale: 1.2, color: 'var(--text-main)' }} style={{ color: 'var(--text-muted)' }}>05</motion.span>
                </div>
              </motion.div>

              <div className="carousel-wrapper" style={{ flexGrow: 1, overflow: 'hidden' }}>
                <motion.div
                  ref={carouselRef}
                  className="cards-carousel"
                  initial={{ x: 200, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  viewport={{ once: true }}
                >
                  {[
                    {
                      num: "01/",
                      title: "ENRICHMENT-FOCUSED PLAY",
                      desc: "Supervised group play, puzzle games, and sensory activities.",
                      icon: Activity,
                      img: "/images/cute_dog.png",
                      bg: "bg-green"
                    },
                    {
                      num: "02/",
                      title: "INDIVIDUALIZED CARE PLANS",
                      desc: "Tailored care based on breed, age, and health history.",
                      icon: Brain,
                      img: "/images/golden.png",
                      bg: "bg-peach"
                    },
                    {
                      num: "03/",
                      title: "COMMUNITY ENGAGEMENT",
                      desc: "Positive social interactions with other dogs.",
                      icon: Home,
                      img: "/images/labrador.png",
                      bg: "bg-yellow"
                    },
                    {
                      num: "04/",
                      title: "WELLNESS MONITORING",
                      desc: "Daily health checks to ensure your dog is always happy and healthy.",
                      icon: PawPrint,
                      img: "/images/beagle.png",
                      bg: "bg-purple"
                    },
                    {
                      num: "05/",
                      title: "STRESS-FREE BOARDING",
                      desc: "Cozy, quiet spaces for a perfect night's sleep.",
                      icon: Home,
                      img: "/images/golden.png",
                      bg: "bg-green"
                    },
                  ].map((card, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ y: -15, scale: 1.02 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className={`benefit-card ${card.bg}`}
                    >
                      <div className="card-number">{card.num}</div>
                      <h3 className="card-title">{card.title}</h3>
                      <p className="card-desc">{card.desc}</p>
                      <motion.div whileHover={{ rotate: 15 }} className="card-icon"><card.icon /></motion.div>
                      <motion.img
                        whileHover={{ scale: 1.1, x: 10 }}
                        src={card.img} alt="Dog" className="card-dog-img"
                      />
                      <motion.a
                        whileHover={{ gap: 12 }}
                        href="#" className="card-link"
                      >
                        VIEW DETAILS <ArrowUpRight size={14} />
                      </motion.a>
                    </motion.div>
                  ))}
                </motion.div>
                <div className="carousel-controls">
                  <button className="carousel-btn" onClick={() => scrollCarousel(-1)}>
                    <ChevronLeft size={24} />
                  </button>
                  <button className="carousel-btn" onClick={() => scrollCarousel(1)}>
                    <ChevronRight size={24} />
                  </button>
                </div>
              </div>
            </section>

            {/* Testimonials Folder */}
            <section className="testimonial-folder-wrap">
              <motion.div
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeInUp}
              >
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="folder-tab"
                ></motion.div>
                <div className="folder-body">
                  <div className="folder-img-wrap" style={{ position: 'relative', overflow: 'hidden' }}>
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activeTesti}
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.8 }}
                        src={testimonials[activeTesti].img}
                        alt="Reviewer"
                        className="folder-img"
                      />
                    </AnimatePresence>
                  </div>

                  <div className="folder-content">
                    <motion.div
                      whileHover={{ scale: 1.05, backgroundColor: 'var(--text-main)', color: 'white' }}
                      className="testi-pill"
                    >
                      Testimonials
                    </motion.div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeTesti}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.5 }}
                      >
                        <div className="reviewer-info">
                          <span className="reviewer-name">{testimonials[activeTesti].name}</span>
                          <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>
                            {[1, 2, 3, 4, 5].map((s) => (
                              <Star key={s} fill="#1a1a1a" size={12} style={{ verticalAlign: 'middle', marginTop: '-2px' }} />
                            ))}
                            <span style={{ marginLeft: '4px' }}>4.9</span>
                          </span>
                        </div>

                        <p className="testi-date" style={{ fontSize: '0.8rem', fontWeight: 700, margin: '15px 0 5px', color: 'var(--text-muted)' }}>
                          {testimonials[activeTesti].updated}
                        </p>

                        <p className="testi-text" style={{ fontSize: '1.4rem', lineHeight: 1.4, fontWeight: 500, margin: '20px 0' }}>
                          {testimonials[activeTesti].text}
                        </p>

                        <p className="testi-date" style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                          {testimonials[activeTesti].date}
                        </p>
                      </motion.div>
                    </AnimatePresence>

                    <div className="testi-dots" style={{ position: 'absolute', right: '30px', top: '50%', transform: 'translateY(-50%)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {testimonials.map((_, i) => (
                        <motion.div
                          key={i}
                          animate={{
                            height: activeTesti === i ? 24 : 8,
                            backgroundColor: activeTesti === i ? '#1a1a1a' : '#ccc'
                          }}
                          className="testi-dot"
                          style={{ width: '8px', borderRadius: '4px', cursor: 'pointer' }}
                          onClick={() => setActiveTesti(i)}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </section>

            {/* Footer CTA */}
            <section className="footer-cta">
              <motion.h2
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeInUp}
              >
                {splitText("Elevate your dog's life today.")}
              </motion.h2>

              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
                <MagneticButton className="btn-pill filled" style={{ background: 'var(--text-main)', color: 'white' }}>
                  START YOUR DOG'S JOURNEY TODAY
                  <span className="icon-circle" style={{ background: 'white', color: 'var(--text-main)' }}><Star fill="currentColor" size={16} /></span>
                </MagneticButton>
              </motion.div>

              <motion.div
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={staggerContainer}
                className="tags-cloud"
              >
                {['Agility', 'Wellness Check-ins', 'Senior Care', 'Socialization', 'Group Play', 'Positive Reinforcement', 'Holistic', 'Behavior Mod', 'Training Classes'].map((tag, i) => {
                  const bgClass = ['bg-purple', 'bg-green', 'bg-peach', 'bg-yellow', ''][i % 5];
                  return (
                    <motion.div
                      key={i}
                      variants={fadeInUp}
                      whileHover={{
                        scale: 1.1,
                        y: -5,
                        boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
                        rotate: (i % 2 === 0 ? 2 : -2)
                      }}
                      className={`tag ${bgClass}`}
                    >
                      {tag}
                    </motion.div>
                  )
                })}
              </motion.div>

              <div className="bottom-images">
                <motion.div
                  initial={{ y: 200, opacity: 0, rotate: -10 }}
                  whileInView={{ y: 0, opacity: 1, rotate: 0 }}
                  transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  className="bottom-img-wrap bg-peach"
                >
                  <motion.img
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    src="/images/frenchie.png" alt="French Bulldog"
                  />
                </motion.div>
                <motion.div
                  initial={{ y: 200, opacity: 0, rotate: 10 }}
                  whileInView={{ y: 0, opacity: 1, rotate: 0 }}
                  transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                  className="bottom-img-wrap bg-green"
                >
                  <motion.img
                    animate={{ y: [0, -15, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    src="/images/basset.png" alt="Basset Hound"
                  />
                </motion.div>
              </div>
            </section>

            {/* Footer Bottom */}
            <footer className="footer-bottom">
              <div className="footer-links">
                <motion.a whileHover={{ x: 5, color: 'var(--text-main)' }} href="#">FAQs</motion.a>
                <motion.a whileHover={{ x: 5, color: 'var(--text-main)' }} href="#">Contact</motion.a>
                <motion.a whileHover={{ x: 5, color: 'var(--text-main)' }} href="#">Privacy</motion.a>
              </div>
              <div className="footer-social">
                {['FB', 'X', 'IG'].map((social) => (
                  <motion.a
                    key={social}
                    whileHover={{ y: -5, scale: 1.2, color: 'var(--purple-light)' }}
                    href="#"
                  >
                    {social}
                  </motion.a>
                ))}
              </div>
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1 }}
              >
                © 2024 youthink
              </motion.div>
            </footer>
          </>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="empty-state"
          >
            <h2 style={{ fontSize: '3rem', fontWeight: 800, color: '#ccc', textAlign: 'center', marginTop: '20vh' }}>
              {siteLevel.toUpperCase()} DESIGN <br /> <span style={{ fontSize: '1rem', color: '#999' }}>COMING SOON</span>
            </h2>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default App;
