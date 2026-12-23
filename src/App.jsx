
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
              React.js • Spring Boot • MySQL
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
              React.js • Node.js • Express.js • MongoDB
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
              Java • Spring Boot • JWT • MySQL
            </p>
            <h4>Key Features</h4>
            <ul className="project-features">
              <li>JWT authentication</li>
              <li>Quiz management</li>
              <li>Timed quizzes</li>
              <li>Scoring and leaderboards</li>
            </ul>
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
              React.js • JavaScript • Vite • REST API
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

          {/* Project 5 */}
          <div className="project-card">
            <h3>Gatsby Web Development POC</h3>
            <p>
              A responsive multi-page website developed using Gatsby
              and React.js, featuring reusable components, GraphQL
              data queries, MDX blog functionality and SEO optimization.
            </p>
            <p className="tech">
              Gatsby • React.js • GraphQL • MDX • JavaScript • CSS
            </p>
            <h4>Key Features</h4>
            <ul className="project-features">
              <li>Responsive multi-page website</li>
              <li>Reusable React components</li>
              <li>GraphQL data querying</li>
              <li>MDX-powered blog pages</li>
              <li>Gatsby static site generation</li>
              <li>SEO metadata integration</li>
            </ul>
            <div className="project-links">
              <a
                href="https://github.com/shriadarsh12/gatsby-poc-site"
                target="_blank"
                rel="noreferrer"
              >
                View on GitHub
              </a>
            </div>
          </div>

        </div>
      </section>
export default App;