import { useState } from "react";
import "./portfolio.css";

const projects = [
  {
    id: "emi", category: "fintech", number: "01", eyebrow: "01 — CUSTOMER JOURNEY",
    visual: "EMI", stamp: "FLOW FIX", color: "yellow", company: "RAM FINCORP · FINTECH / NBFC",
    title: "When an approved plan disappears",
    summary: "Investigating a mismatch between loan decisioning and the customer-facing EMI experience.",
    detail: "At Ram Fincorp, I investigated a discrepancy where EMI plans approved by the Business Rule Engine were not appearing on the frontend. I examined API responses and the lending journey to help identify the issue. The 40% figure refers to the overall EMI funnel drop-off context, not an improvement attributed to this investigation."
  },
  {
    id: "mcp", category: "saas", number: "02", eyebrow: "02 — AI PRODUCT",
    visual: "MCP", stamp: "DEV TOOLS", color: "cobalt", company: "DEVTRON · B2B SAAS",
    title: "Giving AI a way into DevOps",
    summary: "Defining an MCP server experience connecting GitLab Duo with Devtron's orchestration infrastructure.",
    detail: "At Devtron, I defined product requirements for an MCP server integrating GitLab Duo with Devtron orchestration infrastructure. I translated technical requirements, data quality considerations and enterprise use cases into PRDs and engineering priorities, collaborating with engineering."
  },
  {
    id: "syn", category: "saas", number: "03", eyebrow: "03 — PERFORMANCE",
    visual: "2.1s → 750ms", stamp: "750 MS", color: "coral", company: "SYNAPSE TECHNOLOGIES · B2B",
    title: "Making data feel faster",
    summary: "Contributing to platform priorities that reduced query response time from 2.1 seconds to 750 milliseconds.",
    detail: "At Synapse Technologies, product roadmap work contributed to reducing query response time from 2.1 seconds to 750 milliseconds. My work included translating client requirements into specifications and prioritising platform performance improvements."
  },
  {
    id: "lab", category: "independent", number: "04", eyebrow: "04 — INDEPENDENT BUILD",
    visual: "LAB", stamp: "HEALTH TECH", color: "lime", company: "LABMATE · INDEPENDENT PROJECT",
    title: "Making clinic operations simpler",
    summary: "Building dynamic appointment slots, real-time availability and simpler clinic workflows.",
    detail: "LabMate is an independent product and development project focused on appointment scheduling. Dynamic slot booking and real-time availability were designed to prevent overbooking across 15+ specialists. Operational dashboards and appointment workflows reduced manual appointment modification and billing processing time by 60%."
  }
];

const roles = [
  {
    period: "NOV 2026 — PRESENT", place: "GURUGRAM, INDIA",
    role: "Product Management Intern", company: "RAM FINCORP / FINTECH & NBFC",
    bullets: [
      "Analyze end-to-end lending funnels in CleverTap to identify stage-wise conversion patterns and customer drop-offs.",
      "Work across Lentra and 1LMS, spanning loan origination, application processing, disbursement and repayment."
    ],
    more: "Investigated a BRE-to-frontend discrepancy where approved EMI plans were not displayed to eligible customers. Worked through API responses to help identify and resolve the issue. Also worked on CKYC using HyperVerge."
  },
  {
    period: "MAR 2026 — JUL 2026", place: "GURUGRAM, INDIA",
    role: "Product Management Intern", company: "DEVTRON / B2B SAAS",
    bullets: [
      "Defined requirements for an AI-native MCP server integrating GitLab Duo with Devtron's orchestration infrastructure.",
      "Authored PRDs translating technical requirements, data quality considerations and enterprise use cases into product features."
    ],
    more: "Collaborated with engineering on agentic AI workflows and evaluated DevOps workflows to prioritise product improvements."
  },
  {
    period: "JUL 2024 — DEC 2024", place: "INDORE, INDIA",
    role: "Product Management Intern", company: "SYNAPSE TECHNOLOGIES / B2B",
    bullets: [
      "Led product lifecycle activities for three enterprise B2B applications and translated client requirements into technical specifications.",
      "Worked on a real-estate data platform, reducing query response time from 2.1 seconds to 750 milliseconds."
    ],
    more: "Contributed to AWS CI/CD priorities associated with 99.5% uptime and authored PRDs for backend data architecture supporting 1,000+ concurrent real-time data transactions."
  }
];

export default function App() {
  const [filter, setFilter] = useState("all");
  const [activeCase, setActiveCase] = useState(null);
  const [expandedRoles, setExpandedRoles] = useState([]);

  const toggleRole = (index) => {
    setExpandedRoles((current) =>
      current.includes(index) ? current.filter((item) => item !== index) : [...current, index]
    );
  };

  return (
    <div id="portfolio">
      <div className="site">
        <nav className="nav">
          <a className="logo" href="#top">SUSHANT<span style={{ color: "#2b50c8" }}>.</span></a>
          <div className="navlinks">
            <a href="#work">WORK</a><a href="#experience">EXPERIENCE</a><a href="#about">ABOUT</a><a href="#contact">CONTACT ↗</a>
          </div>
        </nav>

        <header className="hero" id="top">
          <div className="hero-content">
            <div className="hero-meta"><span>● PRODUCT MANAGER · GURUGRAM</span><span>PORTFOLIO / 2026</span></div>
            <h1>GOOD<br />PRODUCTS<br />START WITH<br /><span>GOOD QUESTIONS.</span></h1>
            <div className="hero-lower">
              <div>
                <p className="hero-copy">I'm Sushant — a Product Manager working across fintech, B2B SaaS and AI-native products. I like getting close to the problem, finding the friction, and helping teams turn insight into something useful.</p>
                <a className="action" href="#work">SEE WHAT I'VE BEEN WORKING ON ↘</a>
              </div>
              <div className="hero-quote">Curiosity first.<br />Clarity always.<br />Execution matters.</div>
            </div>
          </div>
          <div className="hero-art">
            <img src="/career-timeline.webp" alt="Career timeline showing education and work experience" width="600" height="900" decoding="async" />
          </div>
        </header>

        <div className="marquee" aria-label="Scrolling product interests">
          <div className="marquee-track">
            <span>PRODUCT STRATEGY ✳ B2B SAAS ✳ CUSTOMER JOURNEYS ✳ PRODUCT DISCOVERY ✳ FUNNEL ANALYSIS ✳ DIGITAL LENDING ✳ AI-NATIVE PRODUCTS ✳&nbsp;</span>
            <span aria-hidden="true">PRODUCT STRATEGY ✳ B2B SAAS ✳ CUSTOMER JOURNEYS ✳ PRODUCT DISCOVERY ✳ FUNNEL ANALYSIS ✳ DIGITAL LENDING ✳ AI-NATIVE PRODUCTS ✳&nbsp;</span>
          </div>
        </div>

        <section className="section" id="work">
          <div className="eyebrow">01 / SELECTED WORK</div>
          <div className="section-head"><h2>Less presentation.<br />More product thinking.</h2><div className="side-note">Choose a project to explore the context, my role, the decisions and what I learned.</div></div>
          <div className="filters">
            {[["all","ALL WORK"],["fintech","FINTECH"],["saas","B2B SAAS"],["independent","INDEPENDENT"]].map(([value,label]) =>
              <button key={value} className={filter === value ? "filter active" : "filter"} onClick={() => setFilter(value)}>{label}</button>
            )}
          </div>
          <div className="projects">
            {projects.filter((project) => filter === "all" || project.category === filter).map((project) => (
              <button className="project" key={project.id} onClick={() => setActiveCase(project)}>
                <div className={"visual " + project.color}>
                  <span className="micro">{project.eyebrow}</span>
                  <span className={"visual-word" + (project.id === "syn" ? " small" : "")}>{project.visual}</span>
                  <span className="stamp">{project.stamp}</span>
                </div>
                <div className="project-info">
                  <div className="brand">{project.company}</div>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <div className="read"><span>READ CASE STUDY</span><span>↗</span></div>
                </div>
              </button>
            ))}
          </div>
          {activeCase && (
            <div className="case" aria-live="polite">
              <h3>{activeCase.title}</h3><p>{activeCase.detail}</p>
              <button className="close" onClick={() => setActiveCase(null)}>CLOSE ×</button>
            </div>
          )}
        </section>

        <section className="section experience" id="experience">
          <div className="eyebrow">02 / EXPERIENCE</div>
          <div className="section-head"><h2>Where I've learned<br />to make things happen.</h2><div className="side-note">A mix of fintech, enterprise technology and AI-enabled product work.</div></div>
          {roles.map((role, index) => (
            <div className="job" key={role.company}>
              <div className="job-date">{role.period}<br />{role.place}</div>
              <div>
                <h3>{role.role}</h3><div className="company">{role.company}</div>
                {role.bullets.map((bullet) => <p key={bullet}>{bullet}</p>)}
                <div className={expandedRoles.includes(index) ? "more show" : "more"}><p>{role.more}</p></div>
                <button className="expand" onClick={() => toggleRole(index)}>{expandedRoles.includes(index) ? "− SHOW LESS" : "+ SHOW MORE DETAILS"}</button>
              </div>
            </div>
          ))}
        </section>

        <section className="section about" id="about">
          <div className="eyebrow">03 / A LITTLE ABOUT ME</div>
          <h2 style={{ marginTop: 10 }}>Product brain.<br />Technical curiosity.</h2>
          <div className="about-grid">
            <div className="about-card yellow"><div className="about-label">THE WAY I THINK</div><h3>Start with the why.</h3><p>I enjoy understanding where users get stuck, how systems behave, and how teams can turn insights into meaningful improvements. My experience spans digital lending, enterprise software and AI-enabled workflows.</p></div>
            <div className="about-card blue"><div className="about-label">THE TOOLBOX</div><h3>Things I work with.</h3><div className="skills">{["SQL","CleverTap","Jira","Postman","PRDs","Funnel analysis","REST APIs","MCP","React.js","AWS","Kubernetes"].map((skill) => <span className="skill" key={skill}>{skill}</span>)}</div></div>
            <div className="about-card green"><div className="about-label">EDUCATION</div><h3>VIT Bhopal University</h3><p>Bachelor of Technology<br />Computer Science &amp; Engineering<br />2022–2026 · CGPA 8.13/10</p></div>
            <div className="about-card peach"><div className="about-label">OUTSIDE THE ROADMAP</div><h3>Always exploring.</h3><p>Interested in how technology, people and changing behaviours shape products—and how thoughtful execution can make everyday experiences better.</p></div>
          </div>
        </section>

        <section className="contact" id="contact">
          <div><div className="eyebrow" style={{ color: "#2546a7" }}>04 / YOUR TURN</div><h2>Have a problem worth solving?</h2><p>I'm open to Product Manager and APM opportunities. Let's talk.</p><a className="action" href="mailto:skrajsushant698@gmail.com">SEND ME A NOTE ↗</a></div>
          <div className="contact-links"><a href="mailto:skrajsushant698@gmail.com">EMAIL ↗</a><a href="https://linkedin.com/in/sushant9692" target="_blank" rel="noreferrer">LINKEDIN ↗</a><a href="https://github.com/sushantrajput" target="_blank" rel="noreferrer">GITHUB ↗</a></div>
        </section>
        <footer className="footer"><span>© {new Date().getFullYear()} SUSHANT KUMAR</span><span>MADE WITH CURIOSITY.</span></footer>
      </div>
    </div>
  );
}
