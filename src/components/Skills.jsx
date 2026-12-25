import {
  Code2,
  Monitor,
  Server,
  Database,
  Wrench,
} from "lucide-react";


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
    description: "Tools Learned during development",
    icon: Wrench,
    skills: ["Git", "GitHub", "VS Code", "Maven" , "Docker" , "Intellij" , "JShell"],
  },
];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">
        <div className="skills-header">

          <h2>
            Skills & <span>Technologies.</span>
          </h2>

          <p>
            My current technical foundation and the tools
            I use while building and learning through projects.
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category) => {
            

            return (
              <div
                className="skill-card"
                key={category.title}
                
              >

                <h3>{category.title}</h3>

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