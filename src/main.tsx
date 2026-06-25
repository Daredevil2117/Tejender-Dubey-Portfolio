import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  BriefcaseBusiness,
  Code2,
  Cpu,
  ExternalLink,
  Gauge,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Rocket,
  Server,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import './styles.css';

const navItems = ['About', 'Experience', 'Projects', 'Skills', 'Contact'];

const metrics = [
  { value: '4+', label: 'Years building scalable web apps' },
  { value: '100+ Cr', label: 'Revenue platform ownership' },
  { value: '35%', label: 'Page-load improvement delivered' },
  { value: '50%', label: 'Cross-team dependency reduction' },
];

const highlights = [
  'React.js, Next.js, TypeScript, JavaScript, Redux, Tailwind CSS',
  'Node.js, Express.js, Django, REST APIs, CI/CD',
  'Core Web Vitals: LCP, CLS, INP, FCP, SSR, SSG, ISR',
  'Vertex AI, Claude, Codex, Gemini API, Kibana, Postman',
];

const experiences = [
  {
    role: 'Senior Software Engineer',
    company: 'IndiaMART InterMESH Limited',
    period: 'Dec 2024 - Present',
    location: 'Noida, India',
    points: [
      'Directed migration of export.indiamart from PHP/JS to Next.js, TypeScript, and Tailwind, improving scalability by about 30%.',
      'Improved Core Web Vitals by 26% using SSR/SSG, code splitting, lazy loading, and focused performance work.',
      'Boosted engagement by 32% on mobile and 13% on desktop through UX and performance improvements.',
      'Owned IndiaMART Ads Landing Platform contributing to 100+ Cr revenue, improving page load by 35% and SEO rankings.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'IndiaMART InterMESH Limited',
    period: 'Mar 2022 - Nov 2024',
    location: 'Noida, India',
    points: [
      'Architected Desktop LMS migration from PHP/JS to React.js and Node.js, increasing user engagement by 17%.',
      'Led mobile-first responsive redesign, lifting mobile engagement by 25% and satisfaction by 20%.',
      'Enhanced Core Web Vitals across LCP, CLS, INP, and FCP, reducing user drop-offs by 30%.',
      'Engineered CI/CD pipelines for automated build and deployment, reducing release cycles by 40%.',
    ],
  },
];

const projects = [
  {
    title: 'AI-Powered Code Review & Auditor',
    year: '2025',
    icon: Cpu,
    stack: ['Next.js', 'Node.js', 'Vertex AI', 'Claude', 'Codex', 'Gemini API'],
    description:
      'An AI-driven review platform for automated static analysis, security auditing, best-practice enforcement, and refactoring insight.',
    outcomes: ['Reduced manual review time by about 60%', 'Routed code to optimal LLM by language and complexity', 'Added context-aware diff analysis and tech-debt scoring'],
  },
  {
    title: 'Ads Landing Platform Modernization',
    year: '2025',
    icon: Rocket,
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'SSR', 'SEO'],
    description:
      'A performance-first landing platform built for scale, measurable conversion impact, reusable frontend architecture, and high-volume acquisition pages.',
    outcomes: ['Improved load time by 35%', 'Contributed to 100+ Cr revenue platform', 'Accelerated 10+ high-impact feature launches'],
  },
  {
    title: 'Desktop LMS React Migration',
    year: '2024',
    icon: Layers3,
    stack: ['React.js', 'Node.js', 'Responsive UI', 'CI/CD'],
    description:
      'A legacy-to-modern migration focused on retention, cleaner workflows, responsive behavior, and faster delivery cycles.',
    outcomes: ['Increased engagement by 17%', 'Reduced release cycles by 40%', 'Cut mobile drop-offs with Core Web Vitals improvements'],
  },
];

const skillGroups = [
  { label: 'Frontend', items: ['React.js', 'Next.js', 'TypeScript', 'JavaScript ES6+', 'Redux', 'Tailwind CSS', 'HTML5', 'CSS3'] },
  { label: 'Backend', items: ['Node.js', 'Express.js', 'Django', 'REST APIs'] },
  { label: 'Performance', items: ['Core Web Vitals', 'SSR', 'SSG', 'ISR', 'Lazy Loading', 'Code Splitting', 'Responsive Design'] },
  { label: 'Tools & AI', items: ['Git', 'CI/CD', 'Kibana', 'Vertex AI', 'Claude', 'Codex', 'Gemini API', 'Postman'] },
];

const marqueeSkills = ['React', 'Next.js', 'TypeScript', 'Node.js', 'Performance', 'AI Workflows', 'SSR', 'CI/CD'];

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [theme, setTheme] = React.useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') {
      return 'dark';
    }

    return window.localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark';
  });

  React.useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((current) => (current === 'dark' ? 'light' : 'dark'));

  return (
    <main>
      <div className="ambient-bg" aria-hidden="true"></div>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Tejender Dubey home">
          <span>TD</span>
          <strong>Tejender Dubey</strong>
        </a>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
              {item}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="theme-button" type="button" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} onClick={toggleTheme}>
            {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <button className="menu-button" type="button" aria-label="Toggle navigation" onClick={() => setMenuOpen((value) => !value)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow">
            <Sparkles size={16} /> Software Developer
          </p>
          <h1>Building fast, scalable web platforms with React, Next.js, and Node.js.</h1>
          <p className="hero-text">
            Results-driven engineer with 4+ years of experience modernizing large-scale web applications, improving Core Web Vitals, and shipping revenue-critical frontend platforms.
          </p>
          <div className="hero-badges" aria-label="Engineering focus areas">
            <span>Frontend Architecture</span>
            <span>Core Web Vitals</span>
            <span>AI Developer Tools</span>
          </div>
          <div className="hero-actions">
            <a className="primary-button" href="mailto:tejenderdubey2117@gmail.com">
              <Mail size={18} /> Contact Me
            </a>
            <a className="secondary-button" href="#projects">
              View Work <ArrowUpRight size={18} />
            </a>
          </div>
          <div className="contact-strip" aria-label="Contact information">
            <span><MapPin size={15} /> Noida, India</span>
            <a href="tel:+917668030236"><Phone size={15} /> +91 7668030236</a>
            <a href="https://linkedin.com/in/tejender-dubey-593586199" target="_blank" rel="noreferrer"><Linkedin size={15} /> LinkedIn</a>
            <a href="https://github.com/Daredevil2117" target="_blank" rel="noreferrer"><Github size={15} /> GitHub</a>
          </div>
        </div>

        <div className="hero-visual" aria-label="Portfolio performance dashboard">
          <div className="visual-grid" aria-hidden="true"></div>
          <div className="terminal-card floating-card">
            <div className="terminal-top"><span></span><span></span><span></span></div>
            <pre>{`deploy profile --target=scale

status  performance +26%
stack   next.js typescript node
impact  100+ Cr revenue platform`}</pre>
          </div>
          <div className="score-card floating-card">
            <Gauge size={28} />
            <div>
              <strong>26%</strong>
              <span>Core Web Vitals improvement</span>
            </div>
          </div>
          <div className="system-panel floating-card">
            <div className="system-node primary-node">TD</div>
            <span className="system-line line-a"></span>
            <span className="system-line line-b"></span>
            <span className="system-line line-c"></span>
            <div className="system-node node-react">React</div>
            <div className="system-node node-next">Next</div>
            <div className="system-node node-ai">AI</div>
            <div className="system-node node-node">Node</div>
          </div>
          <div className="marquee-card floating-card">
            <div>
              {[...marqueeSkills, ...marqueeSkills].map((skill, index) => (
                <span key={`${skill}-${index}`}>{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="metrics-grid" aria-label="Career metrics">
        {metrics.map((metric) => (
          <article key={metric.label}>
            <strong>{metric.value}</strong>
            <span>{metric.label}</span>
          </article>
        ))}
      </section>

      <section className="section split-section" id="about">
        <div>
          <p className="section-kicker">About</p>
          <h2>Product-minded frontend engineering with measurable business outcomes.</h2>
        </div>
        <div className="about-body">
          <p>
            I specialize in modern frontend architecture, performance optimization, and scalable React ecosystems. My recent work spans PHP/JS to Next.js migrations, user engagement improvements, Core Web Vitals optimization, and reusable frontend systems for high-impact product teams.
          </p>
          <div className="highlight-list">
            {highlights.map((item) => (
              <span key={item}><BadgeCheck size={16} /> {item}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="experience">
        <div className="section-heading">
          <p className="section-kicker">Experience</p>
          <h2>Recent roles and shipped impact.</h2>
        </div>
        <div className="timeline">
          {experiences.map((job) => (
            <article className="timeline-item" key={`${job.role}-${job.period}`}>
              <div className="timeline-dot"><BriefcaseBusiness size={18} /></div>
              <div className="experience-card">
                <div className="card-title-row">
                  <div>
                    <h3>{job.role}</h3>
                    <p>{job.company}</p>
                  </div>
                  <span>{job.period}</span>
                </div>
                <p className="location"><MapPin size={14} /> {job.location}</p>
                <ul>
                  {job.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="projects">
        <div className="section-heading">
          <p className="section-kicker">Projects</p>
          <h2>Case studies shaped from real delivery patterns.</h2>
        </div>
        <div className="project-grid">
          {projects.map((project) => {
            const Icon = project.icon;
            return (
              <article className="project-card" key={project.title}>
                <div className="project-icon"><Icon size={24} /></div>
                <div className="project-meta">
                  <h3>{project.title}</h3>
                  <span>{project.year}</span>
                </div>
                <p>{project.description}</p>
                <div className="stack-list">
                  {project.stack.map((item) => <span key={item}>{item}</span>)}
                </div>
                <ul>
                  {project.outcomes.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section skills-section" id="skills">
        <div className="section-heading">
          <p className="section-kicker">Skills</p>
          <h2>Tools I use to ship reliable product experiences.</h2>
        </div>
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article key={group.label}>
              <h3><Code2 size={18} /> {group.label}</h3>
              <div>
                {group.items.map((item) => <span key={item}>{item}</span>)}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section credentials">
        <article>
          <GraduationCap size={24} />
          <p className="section-kicker">Education</p>
          <h3>Madan Mohan Malaviya University of Technology</h3>
          <p>B.Tech, Computer Science & Engineering - CGPA 7.94 / 10.0</p>
          <span>2018 - 2022</span>
        </article>
        <article>
          <Award size={24} />
          <p className="section-kicker">Awards</p>
          <h3>Recognition for consistent delivery</h3>
          <p>Employee of the Month, Best Performer of the Month, and Emerging Star honors across 2022-2025.</p>
          <span>IndiaMART</span>
        </article>
      </section>

      <section className="contact-section" id="contact">
        <div>
          <p className="section-kicker">Contact</p>
          <h2>Let's build fast, useful web products.</h2>
          <p>Available for frontend architecture, React/Next.js development, performance optimization, and AI-enabled engineering workflows.</p>
        </div>
        <div className="contact-actions">
          <a href="mailto:tejenderdubey2117@gmail.com"><Mail size={18} /> Email</a>
          <a href="tel:+917668030236"><Phone size={18} /> Call</a>
          <a href="https://linkedin.com/in/tejender-dubey-593586199" target="_blank" rel="noreferrer"><ExternalLink size={18} /> LinkedIn</a>
          <a href="https://github.com/Daredevil2117" target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
        </div>
      </section>

      <footer>
        <span>Tejender Dubey</span>
        <span><Server size={15} /> React.js / Next.js / Node.js</span>
      </footer>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
