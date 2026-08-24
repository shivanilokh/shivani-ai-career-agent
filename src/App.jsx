import "./App.css";

function App() {
  const streamlitUrl =
    "https://shivani-ai-career-agent-d5xznrk744hpief76ucjmh.streamlit.app/";

  const projects = [
    {
      title: "AI Career Assistant",
      description:
        "An AI-powered career assistant that helps users with career guidance, resume-related questions, skills and interview preparation.",
      tech: "Python • Streamlit • Gemini AI",
    },
    {
      title: "SQL Data Analysis",
      description:
        "A practical SQL project focused on querying data, generating insights and presenting business-oriented findings.",
      tech: "SQL • Data Analysis • Business Insights",
    },
    {
      title: "Python Calculator",
      description:
        "A simple Python application demonstrating programming fundamentals, calculations and user interaction.",
      tech: "Python",
    },
  ];

  const skills = [
    "Python",
    "SQL",
    "React",
    "JavaScript",
    "HTML",
    "CSS",
    "Streamlit",
    "Git & GitHub",
    "Generative AI",
    "Data Analysis",
  ];

  return (
    <div className="portfolio">
      <nav className="navbar">
        <a href="#home" className="logo">
          Shivani<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#resume">Resume</a>
          <a href="#assistant">AI Assistant</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section id="home" className="hero">
        <div className="hero-content">
          <p className="hero-small">HELLO, I'M</p>

          <h1>
            Shivani <span>Mukund Lokhande</span>
          </h1>

          <h2>AI & Data Enthusiast | Python Developer</h2>

          <p className="hero-description">
            I build practical projects using Python, SQL, React and
            Generative AI, with a focus on creating useful and user-friendly
            applications.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              View My Projects
            </a>

            <a href="#contact" className="secondary-btn">
              Contact Me
            </a>
          </div>
        </div>

        <div className="hero-card">
          <div className="profile-circle">SL</div>
          <p>Building ideas with</p>
          <strong>Code + AI + Data</strong>
        </div>
      </section>

      <section id="about" className="section">
        <div className="section-heading">
          <p>ABOUT ME</p>
          <h2>Turning ideas into practical solutions</h2>
        </div>

        <div className="about-content">
          <div className="about-text">
            <p>
              I am passionate about technology, programming, data and
              Artificial Intelligence. I enjoy learning new technologies and
              applying them to real-world projects.
            </p>

            <p>
              My current focus includes Python development, SQL, web
              development, Generative AI and building AI-powered applications.
            </p>

            <p>
              I believe in continuous learning and improving my technical
              skills by building hands-on projects.
            </p>
          </div>

          <div className="about-stats">
            <div>
              <strong>10+</strong>
              <span>Technical Skills</span>
            </div>

            <div>
              <strong>3+</strong>
              <span>Projects</span>
            </div>

            <div>
              <strong>AI</strong>
              <span>Current Focus</span>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="section dark-section">
        <div className="section-heading">
          <p>MY SKILLS</p>
          <h2>Technologies I work with</h2>
        </div>

        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill-card" key={skill}>
              {skill}
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="section">
        <div className="section-heading">
          <p>MY WORK</p>
          <h2>Featured Projects</h2>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.title}>
              <div className="project-number">0{index + 1}</div>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <span>{project.tech}</span>
            </article>
          ))}
        </div>
      </section>

      <section id="experience" className="section dark-section">
        <div className="section-heading">
          <p>EXPERIENCE</p>
          <h2>My Learning Journey</h2>
        </div>

        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-dot"></div>

            <div>
              <span className="timeline-date">2026</span>

              <h3>AI & Data Projects</h3>

              <p>
                Working on practical projects involving Python, SQL,
                Generative AI, Streamlit and modern web technologies.
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-dot"></div>

            <div>
              <span className="timeline-date">
                Learning & Development
              </span>

              <h3>Technical Skill Development</h3>

              <p>
                Continuously improving programming, database, web development
                and AI skills through hands-on assignments and projects.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="resume" className="resume-section">
        <div>
          <p>WANT TO KNOW MORE?</p>
          <h2>Download My Resume</h2>
        </div>

        <a href="#resume" className="primary-btn">
          View Resume
        </a>
      </section>

      <section id="assistant" className="section assistant-section">
        <div className="assistant-box">
          <div className="assistant-icon">🤖</div>

          <div>
            <p className="hero-small">AI POWERED</p>

            <h2>Try My AI Career Assistant</h2>

            <p>
              Ask questions about my skills, projects, experience and career
              journey using my AI-powered assistant.
            </p>

            <a
              href={streamlitUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="primary-btn"
            >
              🤖 Try My AI Assistant
            </a>
          </div>
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <div className="section-heading">
          <p>GET IN TOUCH</p>
          <h2>Let's Connect</h2>
        </div>

        <p className="contact-text">
          Interested in collaborating, discussing technology or connecting
          professionally? Feel free to reach out.
        </p>

        <div className="contact-links">
          <a href="mailto:shivlokh@gmail.com">Email Me</a>

          <a
            href="https://github.com/shivanilokh"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </section>

      <footer>
        <p>© 2026 Shivani Mukund Lokhande. Built with React.</p>
      </footer>
    </div>
  );
}

export default App;