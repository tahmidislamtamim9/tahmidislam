import { useState, useEffect, useRef, useCallback } from 'react';
import {
  FiSun, FiMoon, FiMail, FiPhone, FiMapPin, FiDownload,
  FiArrowUp, FiArrowRight, FiChevronDown, FiExternalLink,
  FiGithub, FiCheck, FiSearch, FiEdit3, FiTag, FiMessageCircle,
  FiUser, FiCalendar, FiGlobe,
} from 'react-icons/fi';
import {
  FaWhatsapp, FaQuoteLeft, FaInstagram, FaStar, FaStarHalfAlt,
} from 'react-icons/fa';
import {
  HiCode, HiLightningBolt,
} from 'react-icons/hi';
import {
  BsPalette, BsPhone, BsGear, BsGraphUp,
} from 'react-icons/bs';
import {
  SiHtml5, SiJavascript,
} from 'react-icons/si';
import {
  IoRocketOutline,
} from 'react-icons/io5';
import {
  AiOutlineTeam,
} from 'react-icons/ai';
import {
  BiMedal, BiBadge,
} from 'react-icons/bi';

/* ============================================
   HOOKS
   ============================================ */

function useScrollAnimation() {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
}

function useTypingEffect(words: string[], typingSpeed = 100, deletingSpeed = 60, pauseTime = 2000) {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && text === currentWord) {
      timeout = setTimeout(() => setIsDeleting(true), pauseTime);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    } else {
      timeout = setTimeout(
        () => {
          setText(
            isDeleting
              ? currentWord.substring(0, text.length - 1)
              : currentWord.substring(0, text.length + 1)
          );
        },
        isDeleting ? deletingSpeed : typingSpeed
      );
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseTime]);

  return text;
}

function useCountUp(end: number, duration = 2000, isVisible = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, isVisible]);

  return count;
}

/* ============================================
   DATA
   ============================================ */

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

const skillsData = {
  categories: ['All', 'Marketing', 'Technical', 'Design'],
  skills: [
    { name: 'Digital Marketing', category: 'Marketing', icon: <BsGraphUp />, progress: 85, desc: 'Social media campaigns, ad management' },
    { name: 'SEO', category: 'Marketing', icon: <FiSearch />, progress: 75, desc: 'On-page SEO, keyword research' },
    { name: 'Content Management', category: 'Marketing', icon: <FiEdit3 />, progress: 90, desc: 'Content strategy, creation' },
    { name: 'HTML/CSS', category: 'Technical', icon: <SiHtml5 />, progress: 80, desc: 'Responsive web design' },
    { name: 'JavaScript', category: 'Technical', icon: <SiJavascript />, progress: 70, desc: 'Interactive applications' },
    { name: 'MS Office', category: 'Technical', icon: <BsGear />, progress: 95, desc: 'Word, Excel, PowerPoint' },
    { name: 'Graphic Design', category: 'Design', icon: <BsPalette />, progress: 75, desc: 'Visual content, branding' },
    { name: 'UI/UX Design', category: 'Design', icon: <BsPhone />, progress: 70, desc: 'User interface design' },
  ],
};

const servicesData = [
  {
    icon: <BsGraphUp />,
    title: 'Digital Marketing',
    description: 'Social media management, ad campaigns, analytics',
    features: ['Social Media Marketing', 'Ad Campaign Management', 'Performance Analytics'],
    featured: false,
  },
  {
    icon: <HiCode />,
    title: 'Web Development',
    description: 'Responsive websites, clean code, SEO optimized',
    features: ['Responsive Design', 'Custom Development', 'SEO Optimization'],
    featured: true,
  },
  {
    icon: <FiEdit3 />,
    title: 'Content Creation',
    description: 'Blog writing, social media content, copywriting',
    features: ['Blog Writing', 'Social Media Content', 'SEO Content'],
    featured: false,
  },
  {
    icon: <BsPalette />,
    title: 'Graphic Design',
    description: 'Logos, banners, marketing materials',
    features: ['Logo Design', 'Social Media Graphics', 'Brand Identity'],
    featured: false,
  },
  {
    icon: <FiSearch />,
    title: 'SEO Services',
    description: 'Keyword research, on-page SEO, audits',
    features: ['Keyword Research', 'On-Page SEO', 'SEO Audits'],
    featured: false,
  },
  {
    icon: <AiOutlineTeam />,
    title: 'Project Management',
    description: 'Planning, execution, team coordination',
    features: ['Project Planning', 'Task Management', 'Team Coordination'],
    featured: false,
  },
];

const projectsData = {
  categories: ['All', 'Marketing', 'Web Dev', 'Design'],
  projects: [
    {
      title: 'Social Media Campaign',
      description: '250% engagement increase for local business',
      category: 'Marketing',
      tags: ['Facebook Ads', 'Instagram'],
      gradient: 'from-blue-500 to-indigo-600',
    },
    {
      title: 'E-commerce Platform',
      description: 'Online store with payment integration',
      category: 'Web Dev',
      tags: ['HTML/CSS', 'JavaScript'],
      gradient: 'from-emerald-500 to-teal-600',
    },
    {
      title: 'Brand Identity',
      description: 'Complete brand package design',
      category: 'Design',
      tags: ['Logo Design', 'Branding'],
      gradient: 'from-pink-500 to-rose-600',
    },
    {
      title: 'Content Strategy',
      description: '300% traffic increase through SEO content',
      category: 'Marketing',
      tags: ['SEO Content', 'Blog'],
      gradient: 'from-amber-500 to-orange-600',
    },
    {
      title: 'Portfolio Website',
      description: 'Responsive with animations',
      category: 'Web Dev',
      tags: ['Responsive', 'Animation'],
      gradient: 'from-cyan-500 to-blue-600',
    },
    {
      title: 'Social Media Graphics',
      description: 'Engaging visual content for brands',
      category: 'Design',
      tags: ['Graphic Design', 'Social Media'],
      gradient: 'from-violet-500 to-purple-600',
    },
  ],
};

const educationData = [
  {
    date: '2026',
    title: 'Secondary School Certificate (SSC)',
    company: 'CMP School & College',
    duties: ['Result: 5.00 GPA (Perfect Score)', 'Top Performance in batch'],
    badge: '★ Top Performance',
    icon: 'trophy',
  },
  {
    date: '2025',
    title: 'Computer Application Certificate',
    company: 'Bangladesh Computer Council (BCC)',
    duties: ['Smart Office Management', 'Computer Applications'],
    badge: '',
    icon: 'certificate',
  },
];

const experienceData = [
  {
    date: '2024 - Present',
    title: 'Freelance Digital Marketer',
    company: 'Self-Employed',
    duties: [
      'Managed 15+ successful ad campaigns',
      'Increased client engagement by avg 200%',
      'SEO optimization for multiple websites',
    ],
    badge: '',
    icon: 'rocket',
  },
  {
    date: '2023 - 2024',
    title: 'Content Creator',
    company: 'Various Platforms',
    duties: [
      'Wrote 50+ blog articles',
      'Created 100+ social media posts',
      'Managed content calendars',
    ],
    badge: '',
    icon: 'laptop',
  },
];

const testimonialsData = [
  {
    name: 'Rafiq Ahmed',
    role: 'Business Owner, Chattogram',
    text: "Tahmid's digital marketing expertise helped our business grow exponentially. His strategies increased our social media engagement by over 200%!",
    rating: 5,
    initials: 'RA',
  },
  {
    name: 'Sadia Rahman',
    role: 'Entrepreneur',
    text: 'Professional, dedicated, and extremely talented. Tahmid delivered a beautiful website that perfectly captured our brand essence. Highly recommended!',
    rating: 5,
    initials: 'SR',
  },
  {
    name: 'Kamal Hossain',
    role: 'Marketing Director',
    text: 'Working with Tahmid was a pleasure. His content creation skills and SEO knowledge helped us rank higher on Google and attract more customers.',
    rating: 4.5,
    initials: 'KH',
  },
];

const statsData = [
  { icon: <AiOutlineTeam />, value: 50, suffix: '+', label: 'Happy Clients' },
  { icon: <HiCode />, value: 15, suffix: '+', label: 'Projects Completed' },
  { icon: <BiMedal />, value: 10, suffix: '+', label: 'Awards Won' },
  { icon: <IoRocketOutline />, value: 3, suffix: '+', label: 'Years Experience' },
];

const certificationsData = [
  { icon: <BiBadge />, title: 'SSC - 5.00 GPA', issuer: 'CMP School & College, 2026', badge: 'Perfect Score' },
  { icon: <BsGear />, title: 'Computer Application', issuer: 'Bangladesh Computer Council, 2025', badge: 'Smart Office Management' },
  { icon: <BsGraphUp />, title: 'Digital Marketing', issuer: 'Online Certification, 2025', badge: 'SEO & Content Strategy' },
];

/* ============================================
   COMPONENTS
   ============================================ */

function Preloader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHidden(true), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`preloader ${hidden ? 'hidden' : ''}`}>
      <div className="loader">
        <div className="circle" />
        <div className="circle" />
        <div className="circle" />
      </div>
      <div className="preloader-text">Tahmid Islam</div>
    </div>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <a href="#home" className="logo">Tahmid<span>.</span>Islam</a>
          <ul className={`nav-menu ${menuOpen ? 'active' : ''}`}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={(e) => handleNavClick(e, link.href)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="nav-actions">
            <a href="#" className="btn-resume">
              <FiDownload /> Resume
            </a>
            <button
              className={`hamburger ${menuOpen ? 'active' : ''}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation menu"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </nav>
      <div
        className={`nav-overlay ${menuOpen ? 'active' : ''}`}
        onClick={() => setMenuOpen(false)}
      />
    </>
  );
}

function Hero() {
  const typedText = useTypingEffect([
    'Digital Marketer',
    'Web Developer',
    'Content Creator',
    'SEO Specialist',
  ]);

  return (
    <section className="hero" id="home">
      <div id="particles-js" />
      <div className="hero-overlay" />
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <p className="greeting">
              <span className="wave">👋</span> This Is
            </p>
            <h1>Tahmid Islam Tamim</h1>
            <div className="typing-container">
              <span className="typing-text">I'm a </span>
              <span className="typed-text">{typedText}</span>
              <span className="cursor">&nbsp;</span>
            </div>
            <p className="description">
              Digital Marketing Expert & Computer Enthusiast from Chattogram, Bangladesh.
              Creating innovative digital solutions with passion and dedication.
            </p>
            <div className="hero-stats">
              <div className="stat-item">
                <h3>3+</h3>
                <p>Years Experience</p>
              </div>
              <div className="stat-item">
                <h3>15+</h3>
                <p>Projects</p>
              </div>
              <div className="stat-item">
                <h3>50+</h3>
                <p>Happy Clients</p>
              </div>
            </div>
            <div className="hero-btns">
              <a href="#contact" className="btn btn-primary">
                ✉ Hire Me
              </a>
              <a href="#projects" className="btn btn-secondary">
                👁 View Work
              </a>
              <a href="#" className="btn btn-outline">
                ⬇ Download CV
              </a>
            </div>
            <div className="social-links">
              <a href="https://www.instagram.com/tahmid_islam__tamim" className="social-icon instagram" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href="https://github.com/tahmidislam" className="social-icon github" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <FiGithub />
              </a>
              <a href="mailto:tahmid.islam.tamim.09@g0a53.c60" className="social-icon email" aria-label="Email">
                <FiMail />
              </a>
              <a href="tel:+8801826585589" className="social-icon phone" aria-label="Phone">
                <FiPhone />
              </a>
            </div>
          </div>
          <div className="hero-img">
            <div className="img-box">
              <div className="img-border" />
              <div className="img-placeholder">
                <span className="avatar-initials">TIT</span>
              </div>
              <div className="floating-badge badge-1">
                <HiCode /> <span>Developer</span>
              </div>
              <div className="floating-badge badge-2">
                <BsGraphUp /> <span>Marketer</span>
              </div>
              <div className="floating-badge badge-3">
                <HiLightningBolt /> <span>Innovator</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="scroll-down">
        <a href="#about">
          <FiChevronDown style={{ color: 'var(--text-light)', marginBottom: '4px' }} />
          <span />
          <span />
          <span />
        </a>
      </div>
    </section>
  );
}

function About() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="about" id="about">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Get To Know</span>
          <h2 className="section-title">About <span>Me</span></h2>
          <div className="title-underline" />
        </div>
        <div className={`about-card fade-in ${isVisible ? 'visible' : ''}`} ref={ref}>
          <div className="about-img">
            <div className="img-placeholder">
              <HiCode className="placeholder-icon" />
            </div>
            <div className="about-experience">
              <h3>3+</h3>
              <p>Years<br/>Experience</p>
            </div>
          </div>
          <div className="about-content">
            <h3>I'm <span>Tahmid Islam Tamim</span></h3>
            <p className="intro">Passionate about digital innovation and medical sciences</p>
            <div className="about-info">
              <div className="info-item">
                <FiUser /> <div><span>Name:</span><p>Tahmid Islam Tamim</p></div>
              </div>
              <div className="info-item">
                <FiCalendar /> <div><span>Born:</span><p>December 15, 2009</p></div>
              </div>
              <div className="info-item">
                <FiMapPin /> <div><span>Location:</span><p>Chattogram, Bangladesh</p></div>
              </div>
              <div className="info-item">
                <FiMail /> <div><span>Email:</span><p>tahmid.islam.tamim.09@g0a53.c60</p></div>
              </div>
              <div className="info-item">
                <FiPhone /> <div><span>Phone:</span><p>+880 182 658 5589</p></div>
              </div>
              <div className="info-item">
                <FiGlobe /> <div><span>Languages:</span><p>Bengali, English, Japanese</p></div>
              </div>
            </div>
            <p className="about-text">
              I completed SSC in 2026 with perfect 5.00 GPA from CMP School & College.
              I specialize in Digital Marketing, Content Management, and Computer Applications.
              My future goal is to become a Doctor specializing in Cardiology.
            </p>
            <div className="about-btns">
              <a href="#" className="btn btn-primary">
                <FiDownload /> Download CV
              </a>
              <a href="#contact" className="btn btn-secondary">
                <FiMail /> Contact Me
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');
  const { ref, isVisible } = useScrollAnimation();

  const filteredSkills = activeCategory === 'All'
    ? skillsData.skills
    : skillsData.skills.filter((s) => s.category === activeCategory);

  return (
    <section className="skills" id="skills">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">What I Know</span>
          <h2 className="section-title">My <span>Skills</span></h2>
          <div className="title-underline" />
        </div>
        <div className={`skill-categories fade-in ${isVisible ? 'visible' : ''}`} ref={ref}>
          {skillsData.categories.map((cat) => (
            <button
              key={cat}
              className={`category-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat === 'All' && '🔲'} {cat === 'Marketing' && '📊'} {cat === 'Technical' && '💻'} {cat === 'Design' && '🎨'} {cat}
            </button>
          ))}
        </div>
        <div className="skills-grid">
          {filteredSkills.map((skill, i) => (
            <SkillCard key={skill.name} skill={skill} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillCard({ skill, delay }: { skill: typeof skillsData.skills[0]; delay: number }) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <div
      className={`skill-card fade-in ${isVisible ? 'visible' : ''}`}
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="skill-icon">{skill.icon}</div>
      <h3>{skill.name}</h3>
      <div className="progress-bar">
        <div
          className="progress"
          style={{ width: isVisible ? `${skill.progress}%` : '0%' }}
        />
      </div>
      <span className="progress-text">{skill.progress}%</span>
      <p>{skill.desc}</p>
    </div>
  );
}

function Services() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="services" id="services">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">What I Offer</span>
          <h2 className="section-title">My <span>Services</span></h2>
          <div className="title-underline" />
        </div>
        <div className={`services-grid fade-in ${isVisible ? 'visible' : ''}`} ref={ref}>
          {servicesData.map((service, i) => (
            <div
              key={i}
              className={`service-card ${service.featured ? 'featured' : ''}`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {service.featured && <span className="featured-badge">★ Popular</span>}
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul className="service-features">
                {service.features.map((f, j) => (
                  <li key={j}><FiCheck /> {f}</li>
                ))}
              </ul>
              <a href="#contact" className="service-btn">
                Get Started <FiArrowRight />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = activeFilter === 'All'
    ? projectsData.projects
    : projectsData.projects.filter((p) => p.category === activeFilter);

  return (
    <section className="projects" id="projects">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">My Work</span>
          <h2 className="section-title">Featured <span>Projects</span></h2>
          <div className="title-underline" />
        </div>
        <div className="project-filters">
          {projectsData.categories.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${activeFilter === cat ? 'active' : ''}`}
              onClick={() => setActiveFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="projects-grid">
          {filteredProjects.map((project, i) => (
            <div key={project.title} className="project-item" style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="project-image">
                <div className={`img-fallback bg-gradient-to-br ${project.gradient}`}>
                  <HiCode size={42} style={{ color: 'rgba(255,255,255,0.4)', position: 'relative', zIndex: 1 }} />
                </div>
                <div className="project-overlay">
                  <div className="project-overlay-info">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="project-tags">
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <div className="project-links">
                      <a href="#" className="project-link" aria-label="View project">
                        <FiExternalLink />
                      </a>
                      <a href="#" className="project-link" aria-label="View details">
                        <FiSearch />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Timeline() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="experience" id="experience">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">My Journey</span>
          <h2 className="section-title">Education & <span>Experience</span></h2>
          <div className="title-underline" />
        </div>
        <div className={`timeline fade-in ${isVisible ? 'visible' : ''}`} ref={ref}>
          {/* Education Column */}
          <div>
            <h3 className="timeline-title">🎓 Education</h3>
            {educationData.map((item, i) => (
              <div key={i} className="timeline-item">
                <div className="timeline-icon">
                  {item.icon === 'trophy' ? '🏆' : '📜'}
                </div>
                <div className="timeline-content">
                  <span className="timeline-date">📅 {item.date}</span>
                  <h4>{item.title}</h4>
                  <h5>{item.company}</h5>
                  <ul>
                    {item.duties.map((d, j) => (
                      <li key={j}>{d}</li>
                    ))}
                  </ul>
                  {item.badge && <span className="timeline-badge">{item.badge}</span>}
                </div>
              </div>
            ))}
          </div>
          {/* Experience Column */}
          <div>
            <h3 className="timeline-title">💼 Experience</h3>
            {experienceData.map((item, i) => (
              <div key={i} className="timeline-item">
                <div className="timeline-icon">
                  {item.icon === 'rocket' ? '🚀' : '💻'}
                </div>
                <div className="timeline-content">
                  <span className="timeline-date">📅 {item.date}</span>
                  <h4>{item.title}</h4>
                  <h5>{item.company}</h5>
                  <ul>
                    {item.duties.map((d, j) => (
                      <li key={j}>{d}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const { ref, isVisible } = useScrollAnimation();

  const renderStars = (rating: number) => {
    const stars = [];
    const full = Math.floor(rating);
    const hasHalf = rating % 1 !== 0;
    for (let i = 0; i < full; i++) {
      stars.push(<FaStar key={`full-${i}`} style={{ color: '#fbbf24', fontSize: '0.95rem' }} />);
    }
    if (hasHalf) {
      stars.push(<FaStarHalfAlt key="half" style={{ color: '#fbbf24', fontSize: '0.95rem' }} />);
    }
    return stars;
  };

  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Client Feedback</span>
          <h2 className="section-title">What <span>Clients Say</span></h2>
          <div className="title-underline" />
        </div>
        <div className={`testimonials-slider fade-in ${isVisible ? 'visible' : ''}`} ref={ref}>
          {testimonialsData.map((testimonial, i) => (
            <div key={i} className="testimonial-card">
              <div className="quote-icon">
                <FaQuoteLeft />
              </div>
              <p className="testimonial-text">"{testimonial.text}"</p>
              <div className="rating">
                {renderStars(testimonial.rating)}
              </div>
              <div className="testimonial-author">
                <div className="testimonial-avatar">{testimonial.initials}</div>
                <div className="testimonial-author-info">
                  <h4>{testimonial.name}</h4>
                  <p>{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="stats-section">
      <div className="container">
        <div className="stats-grid" ref={ref}>
          {statsData.map((stat, i) => (
            <StatBox key={i} stat={stat} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatBox({ stat, isVisible }: { stat: typeof statsData[0]; isVisible: boolean }) {
  const count = useCountUp(stat.value, 2000, isVisible);

  return (
    <div className="stat-box">
      <div style={{ fontSize: '2.5rem', marginBottom: '1rem', opacity: 0.9 }}>{stat.icon}</div>
      <h3>{count}{stat.suffix}</h3>
      <p>{stat.label}</p>
    </div>
  );
}

function Certifications() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="certifications" id="certifications">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">My Achievements</span>
          <h2 className="section-title">Certifications & <span>Awards</span></h2>
          <div className="title-underline" />
        </div>
        <div className={`cert-grid fade-in ${isVisible ? 'visible' : ''}`} ref={ref}>
          {certificationsData.map((cert, i) => (
            <div key={i} className="cert-card">
              <div className="cert-icon">{cert.icon}</div>
              <h3>{cert.title}</h3>
              <p>{cert.issuer}</p>
              <span className="cert-badge">{cert.badge}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const { ref, isVisible } = useScrollAnimation();
  const [formState, setFormState] = useState<'idle' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setFormState('error');
      setTimeout(() => setFormState('idle'), 3000);
      return;
    }
    setFormState('success');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    setTimeout(() => setFormState('idle'), 4000);
  };

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Get In Touch</span>
          <h2 className="section-title">Contact <span>Me</span></h2>
          <div className="title-underline" />
        </div>
        <div className={`contact-content fade-in ${isVisible ? 'visible' : ''}`} ref={ref}>
          <div className="contact-info">
            <h3>Let's Work Together!</h3>
            <p className="contact-intro">
              I'm always interested in hearing about new projects and opportunities. Feel free to reach out!
            </p>
            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-icon"><FiMapPin /></div>
                <div className="contact-text">
                  <h4>Location</h4>
                  <p>Wasa, HighLevel Road, Chattogram</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon"><FiMail /></div>
                <div className="contact-text">
                  <h4>Email</h4>
                  <p>tahmid.islam.tamim.09@g0a53.c60</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon"><FiPhone /></div>
                <div className="contact-text">
                  <h4>Phone</h4>
                  <p>+880 182 658 5589</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon"><FaInstagram /></div>
                <div className="contact-text">
                  <h4>Social Media</h4>
                  <p>@tahmid_islam__tamim</p>
                </div>
              </div>
            </div>
            <div className="contact-social">
              <a href="https://www.instagram.com/tahmid_islam__tamim" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></a>
              <a href="https://github.com/tahmidislam" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FiGithub /></a>
              <a href="mailto:tahmid.islam.tamim.09@g0a53.c60" aria-label="Email"><FiMail /></a>
            </div>
          </div>
          <div className="contact-form-wrapper">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder=" "
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                  <label htmlFor="name">Your Name</label>
                  <i><FiUser /></i>
                </div>
                <div className="form-group">
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder=" "
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                  <label htmlFor="email">Your Email</label>
                  <i><FiMail /></i>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder=" "
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                  <label htmlFor="phone">Phone Number</label>
                  <i><FiPhone /></i>
                </div>
                <div className="form-group">
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    placeholder=" "
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    required
                  />
                  <label htmlFor="subject">Subject</label>
                  <i><FiTag /></i>
                </div>
              </div>
              <div className="form-group">
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder=" "
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                />
                <label htmlFor="message">Your Message</label>
                <i><FiMessageCircle /></i>
              </div>
              <button type="submit" className="btn btn-primary btn-submit">
                <span>Send Message</span> ✉
              </button>
              {formState === 'success' && (
                <div className="form-status success">
                  ✅ Message sent successfully! I'll get back to you soon.
                </div>
              )}
              {formState === 'error' && (
                <div className="form-status error">
                  ❌ Please fill in all required fields (Name, Email, Subject, Message).
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-logo">Tahmid<span>.</span>Islam</h3>
            <p>Digital Marketing Expert & Aspiring Medical Professional</p>
            <div className="footer-social">
              <a href="https://www.instagram.com/tahmid_islam__tamim" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></a>
              <a href="https://github.com/tahmidislam" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FiGithub /></a>
              <a href="mailto:tahmid.islam.tamim.09@g0a53.c60" aria-label="Email"><FiMail /></a>
            </div>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#projects">Projects</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Services</h4>
            <ul className="footer-links">
              <li><a href="#services">Digital Marketing</a></li>
              <li><a href="#services">Web Development</a></li>
              <li><a href="#services">Content Creation</a></li>
              <li><a href="#services">SEO Services</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact Info</h4>
            <ul className="footer-contact">
              <li><FiMapPin /><span>Chattogram, Bangladesh</span></li>
              <li><FiPhone /><span>+880 182 658 5589</span></li>
              <li><FiMail /><span>tahmid.islam.tamim.09@g0a53.c60</span></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Tahmid Islam Tamim. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}

function ScrollTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <button
      className={`scroll-top ${visible ? 'visible' : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
    >
      <FiArrowUp />
    </button>
  );
}

/* ============================================
   MAIN APP
   ============================================ */

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = useCallback(() => {
    setDarkMode((prev) => !prev);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  return (
    <>
      <Preloader />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Services />
      <Projects />
      <Timeline />
      <Testimonials />
      <Stats />
      <Certifications />
      <Contact />
      <Footer />

      {/* Fixed Elements */}
      <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle dark mode">
        {darkMode ? <FiSun /> : <FiMoon />}
      </button>

      <a
        className="whatsapp-btn"
        href="https://wa.me/8801826585589"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp />
      </a>

      <ScrollTop />
    </>
  );
}
