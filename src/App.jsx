import "./App.css";

function App() {
  return (
    <div className="portfolio">

      {/* ================= NAVBAR ================= */}
      <nav className="navbar">
        <div className="logo">Adarsh Kumar</div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* ================= HERO ================= */}
<section id="home" className="hero">
  <div className="hero-content">

    <p className="hello">Hello, I'm</p>

    <h1>Adarsh Kumar</h1>

    <h2>Java Full Stack Developer</h2>

    <p className="hero-description">
      Software Developer with experience in Java, Spring Boot,
      React.js, REST APIs and SQL. I enjoy building scalable
      applications, solving real-world problems and writing
      clean, efficient code.
    </p>

    <div className="hero-buttons">

      <a href="#projects" className="btn primary-btn">
        View My Projects
      </a>

      <a href="#contact" className="btn secondary-btn">
        Contact Me
      </a>

      <a
        href="/Adarsh_Kumar_Resume.pdf"
        target="_blank"
        rel="noreferrer"
        className="btn secondary-btn"
      >
        Download Resume
      </a>

    </div>

    <div className="social-links">

    { /* <a
        href="https://github.com/shriadarsh12"
        target="_blank"
        rel="noreferrer"
      >
        GitHub
      </a>*/}

      <a
        href="https://leetcode.com/u/adarshshri8521/"
        target="_blank"
        rel="noreferrer"
      >
        LeetCode
      </a>

      <a
        href="https://www.linkedin.com/in/adarsh-kumar-shrivastava-7b6467235/"
        target="_blank"
        rel="noreferrer"
      >
        LinkedIn
      </a>

    </div>

  </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section id="about" className="section">
        <h2 className="section-title">About Me</h2>

        <div className="about-container">
          <div className="about-content">

            <p>
              I am Adarsh Kumar, a Software Developer with a strong
              foundation in Java, Spring Boot, React.js, JavaScript,
              SQL and database technologies.
            </p>

            <p>
              I have experience working on software development and
              software testing, including functional, regression,
              integration, UI and accessibility testing.
            </p>

            <p>
              I enjoy developing real-world applications, creating
              REST APIs, working with databases and continuously
              improving my problem-solving and coding skills.
            </p>

            <div className="about-highlights">

              <div>
                <h3>Java</h3>
                <p>Backend Development</p>
              </div>

              <div>
                <h3>Spring Boot</h3>
                <p>REST API Development</p>
              </div>

              <div>
                <h3>React.js</h3>
                <p>Frontend Development</p>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ================= SKILLS ================= */}
      <section id="skills" className="section">
        <h2 className="section-title">Technical Skills</h2>

        <div className="skills-grid">

          <div className="skill-category">
            <h3>Languages</h3>
            <div className="skill-list">
              <span>Java</span>
              <span>JavaScript</span>
              <span>SQL</span>
            </div>
          </div>

          <div className="skill-category">
            <h3>Frontend</h3>
            <div className="skill-list">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>React.js</span>
              <span>Gatsby</span>
              <span>GraphQL</span>
              <span>MDX</span>
            </div>
          </div>

          <div className="skill-category">
            <h3>Backend</h3>
            <div className="skill-list">
              <span>Java</span>
              <span>Spring Boot</span>
              <span>Node.js</span>
              <span>Express.js</span>
              <span>REST API</span>
            </div>
          </div>

          <div className="skill-category">
            <h3>Database</h3>
            <div className="skill-list">
              <span>MySQL</span>
              <span>MongoDB</span>
              <span>SQL</span>
            </div>
          </div>

          <div className="skill-category">
            <h3>Testing</h3>
            <div className="skill-list">
              <span>Manual Testing</span>
              <span>Regression Testing</span>
              <span>Accessibility Testing</span>
              <span>Functional Testing</span>
              <span>UI Testing</span>
            </div>
          </div>

          <div className="skill-category">
            <h3>Tools</h3>
            <div className="skill-list">
              <span>Git</span>
              <span>GitHub</span>
              <span>VS Code</span>
              <span>IntelliJ IDEA</span>
              <span>Maven</span>
            </div>
          </div>

        </div>
      </section>

     {/* ================= PROJECTS ================= */}
<section id="projects" className="section">
  <h2 className="section-title">Projects</h2>

  <div className="projects-container">

    {/* Project 1 */}
    <div className="project-card">
      <h3>Electronic Store Web Application</h3>

      <p>
        A full-stack e-commerce web application built to manage
        products and provide a smooth online shopping experience.
      </p>

      <p className="tech">
        React.js ΓÇó Spring Boot ΓÇó MySQL
      </p>

      <h4>Key Features</h4>

      <ul className="project-features">
        <li>Product management</li>
        <li>REST API integration</li>
        <li>MySQL database integration</li>
        <li>Responsive user interface</li>
      </ul>
    </div>

    {/* Project 2 */}
    <div className="project-card">
      <h3>URL Shortener</h3>

      <p>
        A web application that converts long URLs into short,
        easy-to-share links using the MERN stack.
      </p>

      <p className="tech">
        React.js ΓÇó Node.js ΓÇó Express.js ΓÇó MongoDB
      </p>

      <h4>Key Features</h4>

      <ul className="project-features">
        <li>Short URL generation</li>
        <li>REST API development</li>
        <li>MongoDB database integration</li>
        <li>Easy URL redirection</li>
      </ul>
    </div>

    {/* Project 3 */}
    <div className="project-card">
      <h3>Quiz Platform</h3>

      <p>
        A backend application for conducting timed quizzes with
        secure authentication, scoring and leaderboard functionality.
      </p>

      <p className="tech">
        Java ΓÇó Spring Boot ΓÇó JWT ΓÇó MySQL
      </p>

      <h4>Key Features</h4>

      <ul className="project-features">
        <li>JWT authentication</li>
        <li>Quiz management</li>
        <li>Timed quizzes</li>
        <li>Scoring and leaderboards</li>
      </ul>
    </div>

  </div>



    {/* Project 4 */}
    <div className="project-card">
      <h3>Recipe Finder</h3>

      <p>
        A responsive recipe discovery application that allows
        users to search and explore recipes from different
        cuisines, including Indian recipes.
      </p>

      <p className="tech">
        React.js ΓÇó JavaScript ΓÇó Vite ΓÇó REST API
      </p>

      <h4>Key Features</h4>

      <ul className="project-features">
        <li>Search recipes by name</li>
        <li>Integrated TheMealDB API</li>
        <li>Custom Indian recipe API</li>
        <li>Recipe categories and details</li>
        <li>Favourite recipes functionality</li>
        <li>Surprise Me feature</li>
        <li>Responsive user interface</li>
      </ul>

      <div className="project-links">
        <a
          href="https://github.com/shriadarsh12/recipe-finder"
          target="_blank"
          rel="noreferrer"
        >
          View on GitHub
        </a>
      </div>
    </div>
    </section>


      {/* ================= EXPERIENCE ================= */}
      <section id="experience" className="section">
        <h2 className="section-title">Experience</h2>

        <div className="timeline">

          <div className="timeline-item">
            <div className="timeline-dot"></div>

            <div className="timeline-content">
              <span className="timeline-date">
                May 2026 - Present
              </span>

              <h3>Software Testing Engineer</h3>

              <h4>Magic EdTech</h4>

              <p>
                Working on manual testing of web and mobile applications.
                Designed and executed test cases and performed functional,
                regression, integration, UI and accessibility testing.
              </p>

              <div className="experience-tags">
                <span>Manual Testing</span>
                <span>Accessibility Testing</span>
                <span>Regression Testing</span>
                <span>UI Testing</span>
              </div>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-dot"></div>

            <div className="timeline-content">
              <span className="timeline-date">
                August 2025 - February 2026
              </span>

              <h3>Java Developer</h3>

              <h4>SOFTOGRID SOLUTIONS PRIVATE LIMITED</h4>

              <p>
                Developed REST APIs using Spring Boot and Spring Security.
                Worked on the Open Payment Framework for banking payment
                processing solutions. Used Java, Hibernate, Struts, EJB
                and SQL for backend development.
              </p>

              <div className="experience-tags">
                <span>Java</span>
                <span>Hibernate</span>
                <span>SQL</span>
                <span>REST APIs</span>
                <span>Spring Boot</span>
                <span>Spring Security</span>
              </div>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-dot"></div>

            <div className="timeline-content">
              <span className="timeline-date">
                June 2024 - December 2024
              </span>

              <h3>DSA & System Design Intern</h3>

              <h4>Coding Blocks Pvt. Ltd.</h4>

              <p>
                Strengthened problem-solving skills through Data Structures,
                Algorithms and System Design concepts.
              </p>

              <div className="experience-tags">
                <span>Java</span>
                <span>DSA</span>
                <span>System Design</span>
              </div>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-dot"></div>

            <div className="timeline-content">
              <span className="timeline-date">
                July 2023 - August 2023
              </span>

              <h3>Java Intern</h3>

              <h4>GS Technologies</h4>

              <p>
                Worked on Java programming concepts and developed a strong
                foundation in object-oriented programming and application
                development.
              </p>

              <div className="experience-tags">
                <span>Java</span>
                <span>OOP</span>
                <span>Programming</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ================= EDUCATION ================= */}
      <section id="education" className="section">
        <h2 className="section-title">Education</h2>

        <div className="education-card">
          <div className="education-content">

            <span className="timeline-date">
              2021 - 2025
            </span>

            <h3>
              B.Tech. - Electronics & Communication Engineering
            </h3>

            <h4>
              Guru Nanak Dev Engineering College, Ludhiana
            </h4>

            <p>
              I.K. Gujral Punjab Technical University
            </p>

          </div>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section id="contact" className="section contact-section">
        <h2 className="section-title">Get In Touch</h2>

        <p className="contact-subtitle">
          Looking for a software developer or testing professional?
          Let's connect and discuss opportunities.
        </p>

        <div className="contact-container">

          <div className="contact-card">
            <h3>Contact Information</h3>

            <div className="contact-item">
              <strong>Email</strong>

              <a href="mailto:adarshshri8521@gmail.com">
                adarshshri8521@gmail.com
              </a>
            </div>

            <div className="contact-item">
              <strong>Phone Number</strong>

              <a href="tel:+6299093401">
                +91 6299093401
              </a>
            </div>

            <div className="contact-item">
              <strong>Location</strong>
              <span>Noida, India</span>
            </div>

            <div className="contact-item">
              <strong>Role</strong>
              <span>Software Developer</span>
              <span>Software Testing Engineer</span>
              <span>Open to opportunities</span>
            </div>
          </div>

          <form
  className="contact-form"
  action="mailto:adarshshri8521@gmail.com"
  method="POST"
  encType="text/plain"
>
          
<input
  type="text"
  name="name"
  placeholder="Your Name"
  required
/>

<input
  type="email"
  name="email"
  placeholder="Your Email"
  required
/>

<textarea
  name="message"
  rows="6"
  placeholder="Your Message"
  required
></textarea>

<button type="submit">Send Message</button>
          </form>

        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer>
        <p>
          ┬⌐ 2026 Adarsh Kumar. All Rights Reserved.
        </p>
      </footer>

    </div>
  );
}

export default App;
