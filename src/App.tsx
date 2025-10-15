import React from "react";
import "./App.css";

const App: React.FC = () => {
  return (
    <>
      <header>
        <h1>Welcome to My Portfolio</h1>
        <nav>
          <button>About</button>
          <button>Skills</button>
          <button>Projects</button>
          <button>Contact</button>
        </nav>
      </header>

      <main>
        <section id="about">
          <h2>About Me</h2>
          <p>
            Hello! I'm Dedeepya, a B.Tech CSE student passionate about web
            development, embedded systems, and innovative projects.
          </p>
        </section>

        <section id="skills">
          <h2>Skills</h2>
          <ul>
            <li>HTML, CSS, JavaScript, React, TypeScript</li>
            <li>Arduino & Embedded Systems</li>
            <li>Python, Java, C</li>
          </ul>
        </section>

        <section id="projects">
          <h2>Projects</h2>

          <div className="project">
            <h3>Frost and Flame Smart Water Bottle</h3>
            <p>
              A smart water bottle that can heat or cool water on demand using a
              Peltier module. Includes Arduino control and temperature display.
            </p>
          </div>

          <div className="project">
            <h3>Smart Footwear – Walk Smart, Live Smart</h3>
            <p>
              IoT-enabled footwear to track walking habits, count steps, and
              monitor health metrics.
            </p>
          </div>

          <div className="project">
            <h3>Saree-to-Dress Suggestion App</h3>
            <p>
              Web app that analyzes saree images and suggests dress designs or
              blouses. Includes custom tailoring connection.
            </p>
          </div>
        </section>

        <section id="contact">
          <h2>Contact</h2>
          <p>Email: dedeepya@example.com</p>
        </section>
      </main>

      <footer>
        <p>© 2025 Dedeepya KLU | All Rights Reserved</p>
      </footer>
    </>
  );
};

export default App;
