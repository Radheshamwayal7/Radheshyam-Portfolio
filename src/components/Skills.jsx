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
    description: "Languages used in application development",
    icon: Code2,
    skills: ["Java", "JavaScript"],
  },
  {
    title: "Frontend Development",
    description: "Web structure, styling and user interfaces",
    icon: Monitor,
    skills: ["HTML5", "CSS3", "React.js (Learning)"],
  },
  {
    title: "Backend Development",
    description: "Java backend fundamentals and APIs",
    icon: Server,
    skills: ["JDBC", "REST APIs", "Spring Boot (Learning)"],
  },
  {
    title: "Database",
    description: "Relational database fundamentals",
    icon: Database,
    skills: ["MySQL", "SQL"],
  },
  {
    title: "Core Concepts",
    description: "Programming and Java fundamentals",
    icon: Code2,
    skills: ["OOP", "Exception Handling", "Collections Framework"],
  },
  {
    title: "Tools & Technologies",
    description: "Tools used during development",
    icon: Wrench,
    skills: ["Git", "GitHub", "VS Code", "Maven"],
  },
];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">
        <div className="skills-header">
          <span className="section-tag">MY SKILLS</span>

          <h2>
            Skills & <span>Technologies.</span>
          </h2>

          <p>
            My current technical foundation and the tools
            I use while building and learning through projects.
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
                    <Icon size={20} />
                  </div>

                  <span className="skill-number">
                    {String(index + 1).padStart(2, "0")}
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