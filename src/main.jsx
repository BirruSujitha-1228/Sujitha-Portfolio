import React, { useState } from "react";
import { createRoot } from "react-dom/client";



import {
  ArrowUpRight, Mail, Menu, X, Code2, Database,
  Server, Braces, GraduationCap, BriefcaseBusiness,
  ExternalLink, Download, MapPin, ChevronRight
} from "lucide-react";
import "./styles.css";

const skills = [
  { title: "Programming", items: ["Java", "Python", "OOP", "DSA"] },
  { title: "Backend", items: ["Spring Boot", "Spring MVC", "Spring Security", "REST APIs", "JDBC", "Servlets", "JSP", "Hibernate", "Spring Data JPA"] },
  { title: "Frontend", items: ["React.js", "JavaScript", "HTML5", "CSS3", "Bootstrap", "Axios"] },
  { title: "Database & Tools", items: ["MySQL", "SQL", "Git", "GitHub", "Maven", "Postman", "Eclipse"] },
];

const projects = [
  {
    number: "01",
    name: "FindBack",
    type: "Full Stack Web Application",
    description: "An intelligent lost-and-found management system designed to help users report, discover, and claim misplaced items in a campus environment.",
    stack: ["Spring Boot", "Spring Data JPA", "MySQL", "React.js", "Axios", "Spring Security", "JWT"],
    points: [
      "Built REST APIs using a Controller–Service–Repository architecture.",
      "Implemented user registration and login using Spring Security and JWT authentication.",
      "Added lost/found item reporting, search, status filtering, and claim-management workflows.",
      "Connected the React frontend to backend APIs using Axios."
    ],
    link: "https://github.com/BirruSujitha-1228/FindBack",
    linkLabel: "View on GitHub"
  },
  {
    number: "02",
    name: "ATM Management System",
    type: "Core Java Project",
    description: "A console-based ATM application developed to practise core Java programming and object-oriented concepts.",
    stack: ["Core Java", "OOP", "Control Flow"],
    points: [
      "Practised object-oriented programming concepts and Java fundamentals.",
      "Implemented basic ATM-style operations and menu-driven interaction."
    ],
    link: "https://github.com/BirruSujitha-1228/ATM-Project",
    linkLabel: "View on GitHub"
  },
    {
    number: "03",
    name: "FoodieHub",
    type: "Java Web Application",
    description: "An online food ordering application where customers can browse food items, manage their cart, and place orders.",
    stack: ["Java", "Servlets", "JSP", "JDBC", "MySQL", "HTML", "CSS"],
    points: [
      "Implemented customer registration, login, food browsing, and cart management.",
      "Developed order placement and order history features.",
      "Created a separate admin module to manage food items and customer orders.",
      "Implemented password hashing using BCrypt."
    ],
    link: "https://github.com/BirruSujitha-1228/FoodieHub",
    linkLabel: "View on GitHub"
  }

];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const nav = [["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Experience", "#experience"], ["Contact", "#contact"]];

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">S</span><span>SUJITHA<span className="brand-dot">.</span></span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> OPEN TO ENTRY-LEVEL OPPORTUNITIES</div>
            <p className="hero-kicker">Hello, I'm</p>
            <h1>Sujitha <span>Birru.</span></h1>
            <h2>Java Full Stack <span className="gradient-text">Developer</span></h2>
            <p className="hero-description">I build practical web applications with Java, Spring Boot, SQL, and React. I enjoy turning ideas into reliable, user-focused software.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
              <a className="button button-ghost" href="#contact">Get in touch <Mail size={16}/></a>
            </div>
            <div className="hero-meta"><span><MapPin size={15}/> Hyderabad, India</span><span className="meta-separator">•</span><span>Available for opportunities across India</span></div>
          </div>
          <div className="hero-visual">
            <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
            <div className="code-card">
              <div className="code-top"><div className="window-dots"><i/><i/><i/></div><span>developer.java</span><span className="code-top-right">JAVA</span></div>
              <div className="code-content">
                <div><span className="line-no">01</span><span className="syntax-purple">public class</span> <span className="syntax-blue">Developer</span> {"{"}</div>
                <div><span className="line-no">02</span>&nbsp;&nbsp;<span className="syntax-purple">private</span> String name</div>
                <div><span className="line-no">03</span>&nbsp;&nbsp;&nbsp;&nbsp;= <span className="syntax-green">"Sujitha"</span>;</div>
                <div><span className="line-no">04</span>&nbsp;</div>
                <div><span className="line-no">05</span>&nbsp;&nbsp;<span className="syntax-purple">void</span> <span className="syntax-yellow">build</span>() {"{"}</div>
                <div><span className="line-no">06</span>&nbsp;&nbsp;&nbsp;&nbsp;learn();</div>
                <div><span className="line-no">07</span>&nbsp;&nbsp;&nbsp;&nbsp;create();</div>
                <div><span className="line-no">08</span>&nbsp;&nbsp;&nbsp;&nbsp;improve();</div>
                <div><span className="line-no">09</span>&nbsp;&nbsp;{"}"}</div>
                <div><span className="line-no">10</span>{"}"}</div>
              </div>
              <div className="code-footer"><span><span className="status-dot"/> Always learning</span><span>UTF-8</span></div>
            </div>
            <div className="float-chip chip-java"><span className="chip-icon">☕</span><span><b>Java</b><small>Backend</small></span></div>
            <div className="float-chip chip-spring"><span className="chip-icon spring-icon">✳</span><span><b>Spring Boot</b><small>REST APIs</small></span></div>
          </div>
          <a className="scroll-cue" href="#about"><span/> SCROLL TO EXPLORE</a>
        </section>

        <section className="section about-section" id="about">
          <div className="section-heading"><p className="section-label">01 / ABOUT ME</p><h2>Building with purpose.<br/><span className="muted-heading">Growing with every project.</span></h2></div>
          <div className="about-grid">
            <div className="about-text"><p className="lead">I'm a Computer Science graduate focused on Java full stack development.</p><p>I have hands-on practice building backend services with Java and Spring Boot, working with relational databases, and connecting applications to responsive React interfaces. I value clean code, understanding the problem, and learning by building.</p><p>I'm currently looking for an entry-level opportunity where I can contribute, learn from experienced developers, and grow as a software engineer.</p></div>
            <div className="stats-grid">
              <div className="stat-card"><span className="stat-number">8.84</span><span className="stat-caption">B.Tech CGPA</span></div>
              <div className="stat-card"><span className="stat-number">2026</span><span className="stat-caption">Graduate</span></div>
              <div className="stat-card"><span className="stat-number">03</span><span className="stat-caption">Featured projects</span></div>
              <div className="stat-card"><span className="stat-number">Java</span><span className="stat-caption">Primary focus</span></div>
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="section-heading"><p className="section-label">02 / TOOLKIT</p><h2>Skills & <span className="muted-heading">technologies.</span></h2><p className="section-intro">The tools I use to build, connect, and improve applications.</p></div>
          <div className="skills-grid">
            {skills.map((group, i) => {
              const Icon = [Braces, Server, Code2, Database][i];
              return <article className="skill-card" key={group.title}><div className="skill-card-top"><span className="skill-icon"><Icon size={20}/></span><span className="skill-index">0{i+1}</span></div><h3>{group.title}</h3><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></article>
            })}
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-heading"><p className="section-label">03 / SELECTED WORK</p><h2>Projects that <span className="muted-heading">solve problems.</span></h2><p className="section-intro">A look at what I've been building and the concepts I've put into practice.</p></div>
          <div className="projects-list">
            {projects.map(project => <article className="project-card" key={project.number}>
              <div className="project-number">{project.number}</div>
              <div className="project-main">
                <div className="project-type">{project.type}</div><h3>{project.name}</h3><p className="project-description">{project.description}</p>
                <ul className="project-points">{project.points.map(point => <li key={point}><ChevronRight size={15}/>{point}</li>)}</ul>
                <div className="project-stack">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
              </div>
              <div className="project-link-wrap">{project.link ? <a className="project-link" href={project.link} target="_blank" rel="noreferrer"><Code2 size={17}/>{project.linkLabel}<ArrowUpRight size={15}/></a> : <span className="project-link unavailable">Add repository link when available</span>}</div>
            </article>)}
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="section-heading"><p className="section-label">04 / EXPERIENCE & EDUCATION</p><h2>The path <span className="muted-heading">so far.</span></h2></div>
          <div className="timeline">
            <div className="timeline-item"><div className="timeline-marker"><BriefcaseBusiness size={17}/></div><div className="timeline-content"><div className="timeline-top"><div><h3>Java Full Stack Trainee</h3><p className="timeline-org">V Cube Software Solutions</p></div><span className="timeline-date">May 2026 – Oct 2026</span></div><p>Hands-on training in Java full stack development, including building REST APIs with Spring Boot, working with Spring JDBC and Spring Data JPA, developing MVC-based applications, and creating frontend interfaces with HTML, CSS, JavaScript, and Bootstrap. Used Git and Maven during development and debugging.</p></div></div>
            <div className="timeline-item"><div className="timeline-marker"><GraduationCap size={17}/></div><div className="timeline-content"><div className="timeline-top"><div><h3>B.Tech – Computer Science & Engineering</h3><p className="timeline-org">Annamacharya Institute of Technology & Sciences, Rajampet</p></div><span className="timeline-date">2022 – 2026</span></div><p>CGPA: <strong>8.84</strong></p></div></div>
            <div className="timeline-item"><div className="timeline-marker"><GraduationCap size={17}/></div><div className="timeline-content"><div className="timeline-top"><div><h3>Intermediate – MPC</h3><p className="timeline-org">Sri Vidya Junior College, Proddatur</p></div><span className="timeline-date">2020 – 2022</span></div><p>Percentage: <strong>79%</strong></p></div></div>
            <div className="timeline-item"><div className="timeline-marker"><GraduationCap size={17}/></div><div className="timeline-content"><div className="timeline-top"><div><h3>SSC</h3><p className="timeline-org">Z.P.H. School, Poltladurthi</p></div><span className="timeline-date">2019 – 2020</span></div><p>CGPA: <strong>9.8</strong></p></div></div>
          </div>
        </section>

        <section className="section certifications-section">
          <div className="section-heading"><p className="section-label">05 / CERTIFICATIONS</p><h2>Learning beyond <span className="muted-heading">the classroom.</span></h2></div>
          <div className="cert-list">
            <div><span className="cert-bullet">✳</span><span>Java Full Stack Training</span><small>V Cube</small></div>
            <div><span className="cert-bullet">✳</span><span>Cloud Computing</span><small>AWS</small></div>
            <div><span className="cert-bullet">✳</span><span>Salesforce Certified Agentforce Specialist</span><small>Salesforce</small></div>
            <div><span className="cert-bullet">✳</span><span>NCC A Grade</span><small>NCC</small></div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="contact-panel"><p className="section-label">06 / CONTACT</p><h2>Have an opportunity<br/>or an idea? <span>Let's connect.</span></h2><p className="contact-copy">I'm open to entry-level Java Developer, Java Full Stack Developer, and Associate Software Engineer opportunities.</p>
            <div className="contact-actions">
              <a className="button button-primary" href="https://mail.google.com/mail/?view=cm&fs=1&to=sujithabirru@gmail.com"><Mail size={17}/> Email me <ArrowUpRight size={16}/></a>
              <a className="button button-ghost" href="https://github.com/BirruSujitha-1228" target="_blank" rel="noreferrer"><Code2 size={17}/> GitHub</a>
              <a className="button button-ghost" href="https://www.linkedin.com/in/sujitha-birru-5947a032a" target="_blank" rel="noreferrer"><ExternalLink size={17}/> LinkedIn</a>
            </div>
            
          </div>
        </section>
      </main>
      <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">S</span><span>SUJITHA<span className="brand-dot">.</span></span></a><span>Designed & built with care · © {new Date().getFullYear()} Sujitha Birru</span><a href="#home" className="back-top">Back to top ↑</a></footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
