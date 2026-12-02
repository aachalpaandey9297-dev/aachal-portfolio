import React from "react";
import {
  ArrowUpRight, Download, Github, Linkedin, Mail, Phone, Code2, Zap,
  Cloud, Cpu, GraduationCap, ExternalLink, Menu, X, Award, BriefcaseBusiness
} from "lucide-react";

const profile = {
  name: "Aachal Pandey",
  email: "aachalpaandey9297@gmail.com",
  phone: "+91 7903558449",
  linkedin: "https://www.linkedin.com/in/aachal-pandey-0792652a9/",
  github: "https://github.com/aachalpaandey9297-dev",
  university: "Silicon University, Bhubaneswar, Odisha",
  degree: "B.Tech – Electrical & Electronics Engineering",
  years: "2023 – Present"
};

const itSkills = [
  "AWS", "Microsoft Azure", "Python", "JavaScript", "C Programming",
  "HTML", "CSS", "Bootstrap", "React.js", "MySQL", "DSA", "OOPS"
];

const eeeSkills = [
  "Power Systems", "Electrical Machines", "Power Electronics", "Circuit Analysis",
  "Voltage & Current Sensing", "Relay Control", "Control Systems", "SCADA (academic knowledge)",
  "AutoCAD (academic knowledge)", "ESP32", "Sensor Interfacing", "Arduino IDE",
  "Blynk IoT", "PCB Design", "Basic Circuit Design"
];

const projects = [
  {
    type: "EEE",
    title: "Smart Power Theft Detection System",
    tools: "ESP32 · Sensors · Blynk IoT",
    date: "April 2026",
    award: "2nd Prize",
    description: "Developed a microcontroller-based prototype to detect suspicious power diversion using DC voltage and current sensors. Processed sensor signals using ESP32, displayed system status on an LCD, and used relay/buzzer actions for theft alerts. Implemented Blynk IoT for remote monitoring within a specified 10–15 m Wi-Fi range."
  },
  {
    type: "IT + Cloud",
    title: "Cloud-Based Static Website Hosting using AWS",
    tools: "Amazon S3",
    description: "Hosted a static website on Amazon S3 and configured storage permissions. Explored deployment, hosting, and cloud storage concepts in AWS environments."
  },
  {
    type: "IT",
    title: "Property Listing & Real Estate Web Platform",
    tools: "React.js · JavaScript · Supabase · MongoDB",
    description: "Built a responsive property listing platform for showcasing properties, images, videos, and details. Integrated Supabase for content management and implemented responsive, user-friendly UI components.",
    link: "https://rudra-realestate.netlify.app/",
    linkLabel: "View live website"
  },
  {
    type: "IT",
    title: "Hostel PG Management Web Application",
    tools: "HTML · CSS · Bootstrap · JavaScript · React.js",
    description: "Developed a responsive web application for hostel and PG room searching, with room listings, a login system, and contact forms."
  }
];

const internships = [
  {
    role: "Summer Internship – Power System Analysis",
    org: "Silicon University",
    date: "May 2026 – June 2026",
    detail: "Completed specialized training in Power System Analysis through a hands-on summer internship programme. Studied fundamental concepts of electrical power generation, transmission and distribution systems, and developed an understanding of power system operation, electrical network behaviour and system performance."
  },
  {
    role: "Azure Masters Summer Internship – Cloud Intern",
    org: "Ingenious-tech",
    date: "July 2025 – August 2025",
    detail: "Worked with Azure Virtual Machines, Blob Storage, Virtual Networks and Azure AD, following basic security practices."
  },
  {
    role: "AWS Masters Summer Internship – Cloud Intern",
    org: "Ingenious-tech",
    date: "July 2024 – August 2024",
    detail: "Worked with AWS EC2, S3, IAM and Lambda; explored secure cloud environments and cost optimization."
  }
];

const certifications = [
  "AWS Masters 2024 – Ingenious-tech",
  "Azure Masters 2025 – Ingenious-tech",
  "Generative AI Mastermind 2025 – Outskill",
  "MERN Stack 2026 – ExcelR EdTech Pvt. Ltd.",
  "Full Stack Development with AI 2026 – Internshala",
  "Getting Started With Artificial Intelligence 2026 – IBM SkillsBuild",
  "Specialized Training in Power System Analysis – Silicon University (May–June 2026)",
  "16th National Workshop on Emerging Technologies (NWET), Silicon University (3–4 April 2026)",
  "One-Day Hands-on Workshop on PCB Designing – EEE Department & IEEE Student Chapter, Silicon University (25 April 2024)"
];

function SectionTitle({ eyebrow, title, description }) {
  return <div className="section-heading">
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    {description && <p>{description}</p>}
  </div>;
}

function SkillGroup({ icon: Icon, title, skills, tone }) {
  return <article className="skill-card">
    <div className={`icon-box ${tone}`}><Icon size={21} /></div>
    <h3>{title}</h3>
    <div className="skill-list">{skills.map(skill => <span className="skill-chip" key={skill}>{skill}</span>)}</div>
  </article>;
}

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const closeMenu = () => setMenuOpen(false);

  return <div>
    <header className="site-header">
      <a className="brand" href="#home" onClick={closeMenu}>AP<span>.</span></a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <X /> : <Menu />}
      </button>
      <nav className={menuOpen ? "nav nav-open" : "nav"}>
        {[["About", "#about"], ["Profiles", "#profiles"], ["Skills", "#skills"], ["Projects", "#projects"], ["Experience", "#experience"], ["Contact", "#contact"]].map(([label, href]) =>
          <a key={label} href={href} onClick={closeMenu}>{label}</a>
        )}
      </nav>
      <a className="header-cta" href="#contact">Let's connect <ArrowUpRight size={16}/></a>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="availability"><span></span> Open to opportunities</div>
          <p className="hero-kicker">HELLO, I'M</p>
          <h1>Aachal <span>Pandey.</span></h1>
          <h2>Electrical & Electronics Engineer<br className="desktop-break"/> with an interest in <em>technology.</em></h2>
          <p className="hero-description">Final-year B.Tech student at Silicon University, exploring the intersection of electrical engineering, cloud computing and software development.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#profiles">Explore my profiles <ArrowUpRight size={17}/></a>
            <a className="button button-light" href="#projects">View projects</a>
          </div>
          <div className="hero-socials">
            <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a>
            <a href={`mailto:${profile.email}`}><Mail size={17}/> Email</a>
          </div>
        </div>
        <div className="hero-aside">
          <div className="hero-mark">AP<span>.</span></div>
          <div className="hero-note">
            <span className="note-line"></span>
            <p>Curious by nature.<br/><strong>Building with purpose.</strong></p>
          </div>
          <div className="hero-index">PORTFOLIO / 2026</div>
        </div>
      </section>

      <section className="about-section section-wrap" id="about">
        <SectionTitle eyebrow="A LITTLE INTRODUCTION" title="About me" />
        <div className="about-grid">
          <p className="about-lead">I’m an engineering student who enjoys learning how technology can solve practical problems.</p>
          <div className="about-detail">
            <p>My academic foundation is in Electrical & Electronics Engineering, with knowledge of power systems, control systems, electrical machines and power electronics. Alongside my core discipline, I have developed skills in web technologies and cloud platforms through internships and projects.</p>
            <p>I’m interested in opportunities where I can apply my technical knowledge, keep learning and contribute to meaningful work across IT or core engineering roles.</p>
            <div className="education-line"><GraduationCap size={20}/><div><strong>{profile.university}</strong><span>{profile.degree} · {profile.years}</span></div></div>
          </div>
        </div>
      </section>

      <section className="profiles-section" id="profiles">
        <div className="section-wrap">
          <SectionTitle eyebrow="TWO CAREER PATHWAYS" title="Choose a profile" description="Explore the skills and experience relevant to the opportunity you're hiring for." />
          <div className="profile-grid">
            <article className="profile-card it-card">
              <div className="profile-top"><div className="profile-icon"><Code2 size={23}/></div><span>01 / INFORMATION TECHNOLOGY</span></div>
              <h3>IT & Cloud<br/>Computing</h3>
              <p>Software development and cloud computing, with hands-on experience in web applications and AWS and Azure services.</p>
              <div className="profile-tags"><span>React.js</span><span>JavaScript</span><span>AWS</span><span>Azure</span></div>
              <a className="profile-link" href="/resumes/Aachal_Pandey_IT_Resume.docx" download>Download IT Resume <Download size={17}/></a>
            </article>
            <article className="profile-card eee-card">
              <div className="profile-top"><div className="profile-icon"><Zap size={23}/></div><span>02 / ELECTRICAL ENGINEERING</span></div>
              <h3>EEE & Automation<br/>Protection</h3>
              <p>Electrical engineering foundation with project experience in sensing, relay control, ESP32 monitoring and IoT-enabled alerts.</p>
              <div className="profile-tags"><span>Power Systems</span><span>ESP32</span><span>Control</span><span>PCB Design</span></div>
              <a className="profile-link" href="/resumes/Aachal_Pandey_EEE_Resume.pdf" download>Download EEE Resume <Download size={17}/></a>
            </article>
          </div>
        </div>
      </section>

      <section className="section-wrap skills-section" id="skills">
        <SectionTitle eyebrow="WHAT I WORK WITH" title="Technical skills" description="A mix of software, cloud and electrical engineering knowledge." />
        <div className="skills-grid">
          <SkillGroup icon={Cloud} title="IT, Programming & Cloud" skills={itSkills} tone="blue" />
          <SkillGroup icon={Cpu} title="Electrical & Automation" skills={eeeSkills} tone="green" />
        </div>
      </section>

      <section className="projects-section" id="projects">
        <div className="section-wrap">
          <SectionTitle eyebrow="SELECTED WORK" title="Projects" description="Academic and practical projects across electrical engineering, web development and cloud." />
          <div className="project-grid">
            {projects.map((project, index) => <article className="project-card" key={project.title}>
              <div className="project-meta"><span>{project.type}</span><span>0{index + 1}</span></div>
              <h3>{project.title}</h3>
              <p className="project-tools">{project.tools}</p>
              <p className="project-description">{project.description}</p>
              {(project.date || project.award) && <div className="project-award">{project.date && <span>{project.date}</span>}{project.award && <span className="award-label"><Award size={14}/>{project.award}</span>}</div>}
              {project.link && <a className="text-link" href={project.link} target="_blank" rel="noreferrer">{project.linkLabel} <ExternalLink size={15}/></a>}
            </article>)}
          </div>
        </div>
      </section>

      <section className="section-wrap experience-section" id="experience">
        <SectionTitle eyebrow="WHERE I'VE LEARNED" title="Internships & training" />
        <div className="timeline">
          {internships.map((item, i) => <article className="timeline-item" key={item.role}>
            <div className="timeline-marker">{String(i + 1).padStart(2, "0")}</div>
            <div className="timeline-content"><div className="timeline-heading"><div><h3>{item.role}</h3><span className="org">{item.org}</span></div><span className="date">{item.date}</span></div><p>{item.detail}</p></div>
          </article>)}
        </div>
      </section>

      <section className="cert-section">
        <div className="section-wrap cert-grid">
          <div><SectionTitle eyebrow="CONTINUOUS LEARNING" title="Certifications & achievements" description="Courses, workshops and recognitions listed in my resumes." /></div>
          <ul className="cert-list">{certifications.map((cert, i) => <li key={cert}><span>{String(i + 1).padStart(2, "0")}</span>{cert}</li>)}</ul>
        </div>
      </section>

      <section className="contact-section section-wrap" id="contact">
        <div className="contact-panel">
          <span className="eyebrow">HAVE AN OPPORTUNITY?</span>
          <h2>Let's build<br/><em>something meaningful.</em></h2>
          <p>I'm open to connecting about entry-level opportunities, projects and learning experiences.</p>
          <a className="button button-white" href={`mailto:${profile.email}`}>Get in touch <ArrowUpRight size={17}/></a>
        </div>
        <div className="contact-details">
          <a href={`mailto:${profile.email}`}><Mail size={19}/><span><small>EMAIL</small>{profile.email}</span><ArrowUpRight size={16}/></a>
          <a href={`tel:${profile.phone.replaceAll(" ", "")}`}><Phone size={19}/><span><small>PHONE</small>{profile.phone}</span><ArrowUpRight size={16}/></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={19}/><span><small>LINKEDIN</small>Connect with me</span><ArrowUpRight size={16}/></a>
          <a href={profile.github} target="_blank" rel="noreferrer"><Github size={19}/><span><small>GITHUB</small>Explore my repositories</span><ArrowUpRight size={16}/></a>
        </div>
      </section>
    </main>

    <footer className="footer section-wrap">
      <a className="brand" href="#home">AP<span>.</span></a>
      <p>Designed & built by Aachal Pandey · 2026</p>
      <a href="#home">Back to top ↑</a>
    </footer>
  </div>;
}

export default App;