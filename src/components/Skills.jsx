
import {
  Code2,
  Monitor,
  Server,
  Database,
  Wrench,
} from "lucide-react";

import "./Skills.css";

const skillCategories = [
  {
    title: "Programming",
    description: "Languages and programming fundamentals",
    icon: Code2,
    skills: ["Java", "JavaScript", "OOP", "Exception Handling"],
  },
  {
    title: "Frontend Development",
    description: "Building responsive user interfaces",
    icon: Monitor,
    skills: ["HTML5", "CSS3", "JavaScript", "React.js (Learning)"],
  },
  {
    title: "Backend Development",
    description: "Server-side development and APIs",
    icon: Server,
    skills: ["Java", "Spring Boot", "JDBC", "RESTful APIs"],
  },
  {
    title: "Database",
    description: "Database management and queries",
    icon: Database,
    skills: ["MySQL", "SQL"],
  },
  {
    title: "Tools & Technologies",
    description: "Tools used in development",
    icon: Wrench,
    skills: ["Git", "GitHub", "VS Code", "Maven", "Collections Framework"],
  },
];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">

        <div className="skills-header">
          <span className="section-tag">MY SKILLS</span>

          <h2>
            Technologies I <span>Work With.</span>
          </h2>

          <p>
            My technical skills and tools that I use while
            learning and building software projects.
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <div
                className="skill-card"
                key={category.title}
                style={{ "--card-index": index }}
              >
                <div className="skill-card-header">
                  <div className="skill-icon">
                    <Icon size={22} />
                  </div>

                  <span className="skill-number">
                    0{index + 1}
                  </span>
                </div>

                <h3>{category.title}</h3>

                <p>{category.description}</p>

                <div className="skill-tags">
                  {category.skills.map((skill) => (
                    <span className="skill-tag" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default Skills;
