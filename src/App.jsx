import { useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  Award,
  Briefcase,
  Code2,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Mic,
  Pause,
  Phone,
  Play,
  Send,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import TechBackgroundCanvas from './components/TechBackgroundCanvas';
import CharacterGuideWidget from './components/CharacterGuideWidget';
import ProjectVisualPreview from './components/ProjectVisualPreview';
import { useCharacterGuide } from './hooks/useCharacterGuide';
import { SECTION_NARRATIONS } from './data/sections';
import {
  CERTIFICATIONS,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  TECH_MARQUEE,
  VOICE_SCRIPTS,
} from './data/portfolioData';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', voiceKey: 'intro' },
  { id: 'about', label: 'About', voiceKey: 'about' },
  { id: 'experience', label: 'Experience', voiceKey: 'experience' },
  { id: 'projects', label: 'Projects', voiceKey: 'projects' },
  { id: 'skills', label: 'Skills', voiceKey: 'skills' },
  { id: 'contact', label: 'Contact', voiceKey: 'contact' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24 });

  const [activeFilter, setActiveFilter] = useState('all');
  const [activeCardId, setActiveCardId] = useState(null);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: '',
  });

  const debugMode =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('debug') === '1';

  const guide = useCharacterGuide({ debugMode });
  const {
    isSpeaking,
    isPaused,
    soundEnabled,
    activeSpeech,
    activeSectionId,
    speak,
    stop,
    togglePause,
    toggleSound,
  } = guide;

  const isMuted = !soundEnabled;
  const autoSpeakOnNav = soundEnabled;

  const speakTopic = (key, { force = false } = {}) => {
    const script = VOICE_SCRIPTS[key];
    if (!script) return;
    const sectionId = key === 'intro' ? 'home' : key;
    const sectionEntry = SECTION_NARRATIONS[sectionId];
    setActiveCardId(key);
    if (force && !soundEnabled) {
      toggleSound();
    }
    speak(
      {
        id: sectionId,
        title: sectionEntry?.title || script.label,
        text: sectionEntry?.text || script.text,
      },
      { force }
    );
  };

  const handleNavClick = (item) => {
    const el = document.getElementById(item.id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (soundEnabled) {
      speakTopic(item.voiceKey);
    }
  };

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  const handleEmailSend = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${contactForm.name || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Hi Tayaba,\n\n${contactForm.message || 'I would love to connect regarding a role or project.'}\n\nFrom: ${contactForm.name}\nEmail: ${contactForm.email}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleWhatsAppSend = () => {
    const text = encodeURIComponent(
      `Hi Tayaba! I visited your portfolio. ${contactForm.message ? contactForm.message : 'I would like to connect with you.'}`
    );
    window.open(`${PROFILE.whatsappUrl}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="portfolio-root">
      {/* Top Scroll Telemetry Bar */}
      <motion.div className="scroll-progress-bar" style={{ scaleX }} />

      {/* Minimalist Luxury Glass Navbar */}
      <header className="site-header">
        <div className="header-inner">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick(NAV_ITEMS[0]);
            }}
            className="brand-mark"
          >
            <span className="brand-monogram">TJ</span>
            <span className="brand-text">
              Tayaba Jamil
              <span className="brand-gold-dot" />
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item)}
                className={`nav-link-btn ${
                  activeSpeech.id === item.voiceKey ? 'is-active' : ''
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              onClick={toggleSound}
              className={`voice-auto-pill ${autoSpeakOnNav && !isMuted ? 'on' : 'off'}`}
              aria-pressed={autoSpeakOnNav && !isMuted}
              title="Automatically narrate when clicking navigation or sections"
            >
              <Mic size={13} />
              <span>Auto Voice: {autoSpeakOnNav && !isMuted ? 'ON' : 'OFF'}</span>
            </button>
            <a href="#contact" onClick={(e) => { e.preventDefault(); handleNavClick(NAV_ITEMS[5]); }} className="header-hire-btn">
              Hire Me
            </a>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section id="home" className="hero-section">
        <TechBackgroundCanvas />

        <div className="hero-content-wrap">
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="hero-top-pill"
          >
            <span className="status-beacon" />
            <span>{PROFILE.availability}</span>
            <span className="pill-sep">•</span>
            <MapPin size={13} />
            <span>{PROFILE.location}</span>
          </motion.div>

          {/* Hero Display Typography & Voice Controls */}
          <div className="hero-title-stage">
            <div className="hero-heading-block">
              <div className="hero-name-row hero-name-top">
                <span>{PROFILE.firstName}</span>
              </div>
              <div className="hero-name-row hero-name-bottom">
                <span>{PROFILE.lastName}</span>
              </div>
            </div>

            <div className="hero-voice-console">
              <div className="hero-voice-buttons">
                <button
                  type="button"
                  onClick={isSpeaking ? togglePause : () => speakTopic('intro', { force: true })}
                  className="btn-luxury-primary"
                >
                  {isSpeaking && !isPaused ? <Pause size={17} /> : <Play size={17} />}
                  <span>
                    {isSpeaking
                      ? isPaused
                        ? 'Resume Voice'
                        : 'Pause Voice'
                      : 'Play Voice Introduction'}
                  </span>
                </button>

                {isSpeaking && (
                  <button type="button" onClick={stop} className="btn-luxury-ghost">
                    Stop
                  </button>
                )}

                <button
                  type="button"
                  onClick={toggleSound}
                  className="btn-luxury-icon"
                  title={isMuted ? 'Unmute Voice' : 'Mute Voice'}
                  aria-label={isMuted ? 'Unmute Voice' : 'Mute Voice'}
                >
                  {isMuted ? <VolumeX size={17} /> : <Volume2 size={17} />}
                </button>
              </div>

              <div className={`hero-speech-card ${isSpeaking && !isPaused ? 'is-speaking' : ''}`}>
                <div className="speech-card-head">
                  <div className="equalizer" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className="speech-topic-label">{activeSpeech.title}</span>
                </div>
                <p className="speech-transcript">{activeSpeech.text}</p>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15 }}
            className="hero-sub-banner"
          >
            <p className="hero-role-title">{PROFILE.role}</p>
            <p className="hero-role-sub">{PROFILE.subRole}</p>

            {/* Quick Voice Navigation Pills */}
            <div className="hero-quick-voice-row">
              {Object.entries(VOICE_SCRIPTS).map(([key, item]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    speakTopic(key);
                    const targetMap = {
                      intro: 'home',
                      about: 'about',
                      experience: 'experience',
                      projects: 'projects',
                      skills: 'skills',
                      certifications: 'certifications',
                      contact: 'contact',
                    };
                    if (key !== 'intro') {
                      const target = document.getElementById(targetMap[key]);
                      if (target) {
                        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }
                    }
                  }}
                  className={`quick-voice-chip ${
                    activeSpeech.id === key && isSpeaking ? 'is-playing' : ''
                  }`}
                >
                  <Volume2 size={13} />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* KINETIC TECH MARQUEE */}
      <div className="marquee-strip" aria-hidden="true">
        <div className="marquee-track">
          {[...TECH_MARQUEE, ...TECH_MARQUEE].map((item, idx) => (
            <span key={`${item}-${idx}`} className="marquee-item">
              <span className="marquee-diamond">◆</span>
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ABOUT SECTION */}
      <section id="about" className="section-block">
        <div className="container">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="section-header-row"
          >
            <div>
              <span className="section-eyebrow">01 / Architectural Profile</span>
              <h2 className="section-title">
                Minimalist Craft, <span className="text-gradient">Enterprise Scale</span>
              </h2>
            </div>
            <button
              type="button"
              onClick={() => speakTopic('about')}
              className="voice-section-btn"
            >
              <Volume2 size={15} />
              <span>Voice Overview</span>
            </button>
          </motion.div>

          <div className="about-grid">
            <motion.div
              variants={fadeUp}
              custom={0.05}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="about-narrative-card"
            >
              <p className="about-lead">
                I’m <strong>Tayaba Jamil</strong>, a Full Stack &amp; Java Backend Developer
                who bridges resilient enterprise APIs with luminous, luxury-grade web
                interfaces.
              </p>
              <p className="about-body">
                Over the past year, I’ve built production Spring Boot features and REST
                integrations at <strong>OneZapp (E Processing System)</strong>—validating
                telecom subscription state machines, Maker-Checker approval flows, and
                tracing production logs—alongside launching full-stack MERN &amp; SQLite
                applications live on Render and designing automated AI pipelines with{' '}
                <strong>n8n &amp; Google Gemini AI</strong>.
              </p>
              <div className="about-mini-badges">
                <span>Spring Boot &amp; REST APIs</span>
                <span>MERN Full Stack</span>
                <span>n8n × Gemini AI</span>
                <span>Agile / Scrum</span>
              </div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              custom={0.14}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="stats-bento-grid"
            >
              <div className="stat-card" onClick={() => speakTopic('experience')}>
                <span className="stat-value">1+ Yr</span>
                <span className="stat-label">Industry Experience</span>
                <span className="stat-sub">OneZapp Backend + ISPR</span>
              </div>
              <div className="stat-card" onClick={() => speakTopic('projects')}>
                <span className="stat-value">8 Live</span>
                <span className="stat-label">Deployed Web Apps</span>
                <span className="stat-sub">3D Web, E-Commerce &amp; POS</span>
              </div>
              <div className="stat-card" onClick={() => speakTopic('projects')}>
                <span className="stat-value">3 AI/Ops</span>
                <span className="stat-label">Automation Pipelines</span>
                <span className="stat-sub">n8n, Gemini AI &amp; Jira</span>
              </div>
              <div className="stat-card" onClick={() => speakTopic('certifications')}>
                <span className="stat-value">2 Certs</span>
                <span className="stat-label">NAVTTC Certified</span>
                <span className="stat-sub">Huawei AI &amp; Full Stack</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section id="experience" className="section-block section-tinted">
        <div className="container">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="section-header-row"
          >
            <div>
              <span className="section-eyebrow">02 / Career Trajectory</span>
              <h2 className="section-title">
                Professional <span className="text-gradient">Experience</span>
              </h2>
            </div>
            <button
              type="button"
              onClick={() => speakTopic('experience')}
              className="voice-section-btn"
            >
              <Volume2 size={15} />
              <span>Hear Experience</span>
            </button>
          </motion.div>

          <div className="experience-timeline">
            {EXPERIENCES.map((exp, index) => {
              const isSelected = activeCardId === exp.id && isSpeaking;
              return (
                <motion.article
                  key={exp.id}
                  variants={fadeUp}
                  custom={index * 0.1}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  onClick={() => {
                    setActiveCardId(exp.id);
                    speak({
                      id: exp.id,
                      title: `${exp.role} • ${exp.company}`,
                      badge: 'Explaining Experience',
                      action: 'presenting',
                      text: exp.voiceText,
                    });
                  }}
                  className={`experience-card ${isSelected ? 'is-voice-active' : ''}`}
                >
                  <div className="exp-card-top">
                    <div className="exp-title-group">
                      <span className="exp-type-badge">
                        <Briefcase size={13} />
                        {exp.type}
                      </span>
                      <h3 className="exp-role">{exp.role}</h3>
                      <p className="exp-company">
                        {exp.company} <span className="gold-sep">•</span> {exp.location}
                      </p>
                    </div>

                    <div className="exp-right-meta">
                      <span className="exp-period">{exp.period}</span>
                      <span className="card-voice-trigger">
                        <Volume2 size={14} />
                        <span>Voice Brief</span>
                      </span>
                    </div>
                  </div>

                  <ul className="exp-highlights">
                    {exp.highlights.map((bullet, bIdx) => (
                      <li key={bIdx}>{bullet}</li>
                    ))}
                  </ul>

                  <div className="exp-tags">
                    {exp.tags.map((tag) => (
                      <span key={tag} className="luxury-chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="section-block">
        <div className="container">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="section-header-row"
          >
            <div>
              <span className="section-eyebrow">03 / Selected Builds</span>
              <h2 className="section-title">
                Live Platforms &amp; <span className="text-gradient">AI Systems</span>
              </h2>
            </div>

            <div className="projects-controls">
              <div className="filter-tabs" role="tablist" aria-label="Filter projects">
                {[
                  { id: 'all', label: `All (${PROJECTS.length})` },
                  {
                    id: 'web',
                    label: `Live Web (${PROJECTS.filter((p) => p.category === 'web').length})`,
                  },
                  {
                    id: 'automation',
                    label: `AI & Ops (${PROJECTS.filter((p) => p.category === 'automation').length})`,
                  },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeFilter === tab.id}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`filter-tab-btn ${activeFilter === tab.id ? 'active' : ''}`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => speakTopic('projects')}
                className="voice-section-btn"
              >
                <Volume2 size={15} />
                <span>Hear All</span>
              </button>
            </div>
          </motion.div>

          <div className="projects-grid">
            {filteredProjects.map((project, index) => {
              const isSelected = activeCardId === project.id && isSpeaking;
              return (
                <motion.article
                  key={project.id}
                  layout
                  variants={fadeUp}
                  custom={(index % 3) * 0.08}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  whileHover={{ y: -6 }}
                  className={`project-card ${isSelected ? 'is-voice-active' : ''}`}
                >
                  {/* Visual Preview Frame */}
                  <div className="project-visual-wrap">
                    <ProjectVisualPreview project={project} />
                    <span className="project-floating-badge">
                      <Sparkles size={11} />
                      {project.badge}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="project-body">
                    <div className="project-head-row">
                      <div>
                        <h3 className="project-title">{project.title}</h3>
                        <p className="project-subtitle">{project.subtitle}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveCardId(project.id);
                          speak({
                            id: project.id,
                            title: project.title,
                            badge: `Showcasing ${project.title}`,
                            action: 'showcasing',
                            text: project.voiceText,
                          });
                        }}
                        className="project-voice-btn"
                        title={`Hear AI explain ${project.title}`}
                      >
                        <Volume2 size={15} />
                      </button>
                    </div>

                    <p className="project-description">{project.description}</p>

                    <div className="project-metrics-row">
                      {project.metrics.map((metric) => (
                        <span key={metric} className="metric-pill">
                          {metric}
                        </span>
                      ))}
                    </div>

                    <div className="project-stack-row">
                      {project.stack.map((tech) => (
                        <span key={tech} className="stack-tag">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="project-footer-actions">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveCardId(project.id);
                          speak({
                            id: project.id,
                            title: project.title,
                            badge: `Showcasing ${project.title}`,
                            action: 'showcasing',
                            text: project.voiceText,
                          });
                        }}
                        className="btn-card-secondary"
                      >
                        <Volume2 size={14} />
                        <span>Explain Project</span>
                      </button>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-card-primary"
                        >
                          <span>Live Demo</span>
                          <ExternalLink size={14} />
                        </a>
                      )}

                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-card-secondary"
                        >
                          <Github size={14} />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SKILLS & CERTIFICATIONS SECTION */}
      <section id="skills" className="section-block section-tinted">
        <div className="container">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="section-header-row"
          >
            <div>
              <span className="section-eyebrow">04 / Technical Arsenal</span>
              <h2 className="section-title">
                Skills &amp; <span className="text-gradient">Certifications</span>
              </h2>
            </div>
            <button
              type="button"
              onClick={() => speakTopic('skills')}
              className="voice-section-btn"
            >
              <Volume2 size={15} />
              <span>Hear Stack</span>
            </button>
          </motion.div>

          <div className="skills-bento-grid">
            {SKILL_GROUPS.map((group, idx) => {
              const isSelected = activeCardId === group.id && isSpeaking;
              return (
                <motion.div
                  key={group.id}
                  variants={fadeUp}
                  custom={idx * 0.08}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  onClick={() => {
                    setActiveCardId(group.id);
                    speak({
                      id: group.id,
                      title: group.title,
                      badge: 'Analyzing Skills',
                      action: 'analyzing',
                      text: group.voiceText,
                    });
                  }}
                  className={`skill-group-card ${isSelected ? 'is-voice-active' : ''}`}
                >
                  <div className="skill-card-head">
                    <div>
                      <span className="skill-accent-label">{group.accent}</span>
                      <h3 className="skill-group-title">{group.title}</h3>
                    </div>
                    <span className="skill-icon-box">
                      <Code2 size={18} />
                    </span>
                  </div>
                  <div className="skill-pill-wrap">
                    {group.items.map((skill) => (
                      <span key={skill} className="skill-pill">
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Certifications Strip */}
          <div id="certifications" className="certifications-wrap">
            <div className="certs-header">
              <div className="certs-title-block">
                <Award size={20} className="gold-icon" />
                <h3>Verified NAVTTC Certifications</h3>
              </div>
              <button
                type="button"
                onClick={() => speakTopic('certifications')}
                className="voice-section-btn"
              >
                <Volume2 size={15} />
                <span>Hear Credentials</span>
              </button>
            </div>

            <div className="certs-grid">
              {CERTIFICATIONS.map((cert) => (
                <motion.div
                  key={cert.id}
                  whileHover={{ y: -4 }}
                  onClick={() => speakTopic('certifications')}
                  className="cert-card"
                >
                  <div className="cert-seal">
                    <Award size={22} />
                  </div>
                  <div className="cert-info">
                    <span className="cert-tag">{cert.year} • {cert.tag}</span>
                    <h4 className="cert-title">{cert.title}</h4>
                    <p className="cert-issuer">{cert.issuer}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="section-block">
        <div className="container">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="section-header-row"
          >
            <div>
              <span className="section-eyebrow">05 / Direct Channels</span>
              <h2 className="section-title">
                Let’s Build Something <span className="text-gradient">Remarkable</span>
              </h2>
            </div>
            <button
              type="button"
              onClick={() => speakTopic('contact')}
              className="voice-section-btn"
            >
              <Volume2 size={15} />
              <span>Voice Contact Info</span>
            </button>
          </motion.div>

          <div className="contact-grid">
            <div className="contact-channels-grid">
              <a href={`mailto:${PROFILE.email}`} className="contact-channel-card">
                <span className="channel-icon">
                  <Mail size={20} />
                </span>
                <div>
                  <span className="channel-label">Email</span>
                  <strong className="channel-value">{PROFILE.email}</strong>
                </div>
              </a>

              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-channel-card"
              >
                <span className="channel-icon">
                  <MessageCircle size={20} />
                </span>
                <div>
                  <span className="channel-label">WhatsApp</span>
                  <strong className="channel-value">{PROFILE.phone}</strong>
                </div>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-channel-card"
              >
                <span className="channel-icon">
                  <Linkedin size={20} />
                </span>
                <div>
                  <span className="channel-label">LinkedIn</span>
                  <strong className="channel-value">{PROFILE.linkedinDisplay}</strong>
                </div>
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-channel-card"
              >
                <span className="channel-icon">
                  <Github size={20} />
                </span>
                <div>
                  <span className="channel-label">GitHub</span>
                  <strong className="channel-value">{PROFILE.githubDisplay}</strong>
                </div>
              </a>
            </div>

            <form onSubmit={handleEmailSend} className="contact-composer-card">
              <div className="composer-head">
                <h3>Quick Inquiry</h3>
                <p>Send directly via Email or WhatsApp</p>
              </div>
              <div className="composer-fields">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={contactForm.name}
                  onChange={(e) =>
                    setContactForm((f) => ({ ...f, name: e.target.value }))
                  }
                  required
                />
                <input
                  type="email"
                  placeholder="Your Email Address"
                  value={contactForm.email}
                  onChange={(e) =>
                    setContactForm((f) => ({ ...f, email: e.target.value }))
                  }
                  required
                />
                <textarea
                  rows={3}
                  placeholder="Tell me about your project, backend architecture, or opportunity..."
                  value={contactForm.message}
                  onChange={(e) =>
                    setContactForm((f) => ({ ...f, message: e.target.value }))
                  }
                  required
                />
              </div>
              <div className="composer-actions">
                <button type="submit" className="btn-luxury-primary">
                  <Send size={15} />
                  <span>Send via Email</span>
                </button>
                <button
                  type="button"
                  onClick={handleWhatsAppSend}
                  className="btn-luxury-gold"
                >
                  <Phone size={15} />
                  <span>Chat on WhatsApp</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <span className="brand-monogram">TJ</span>
            <div>
              <strong>{PROFILE.name}</strong>
              <p>{PROFILE.role}</p>
            </div>
          </div>
          <p className="footer-copy">
            &copy; {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
          </p>
        </div>
      </footer>

      {/* ANIMATED INLINE SVG CHARACTER GUIDE WIDGET */}
      <CharacterGuideWidget
        guide={guide}
        onSpeakCurrent={() => speakTopic(activeSectionId === 'home' ? 'intro' : activeSectionId, { force: true })}
      />
    </div>
  );
}
