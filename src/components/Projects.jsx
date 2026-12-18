import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import "./Projects.css";

const projects = [
  {
    number: "01",
    title: "Mauli Events & Decorations",
    category: "Business Website",
    image: `${import.meta.env.BASE_URL}projects/logo.jpeg`,
    description:
      "A responsive business website showcasing wedding, birthday and engagement decoration services. Includes a visual gallery and WhatsApp-based enquiry options.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    github:
      "https://github.com/Radheshamwayal7/Mauli_Event-Decorations_web",
    demo:
      "https://radheshamwayal7.github.io/Mauli_Event-Decorations_web/",
  },
  {
    number: "02",
    title: "SkyCast",
    category: "Weather Forecast Application",
    image: `${import.meta.env.BASE_URL}projects/FAVICON-SKYCAST.png`,
    description:
      "A weather application that provides current weather information through city search and geolocation, using data from the OpenWeather API.",
    technologies: ["HTML5", "CSS3", "JavaScript", "OpenWeather API"],
    github:
      "https://github.com/Radheshamwayal7/SKYCAST-Weather_Forecast-Project",
    demo:
      "https://skycast-weather-forecast-project.vercel.app/",
  },
  {
    number: "03",
    title: "AI Smart Hospital Management System",
    category: "Collaborative Full Stack Application",
    image: `${import.meta.env.BASE_URL}projects/hospital-favicon.png`,
    description:
      "A collaborative hospital management platform with separate Admin, Doctor and Patient workflows. It includes doctor management, appointments, medical records, prescriptions and billing functionality.",
    technologies: [
      "Java",
      "Spring Boot",
      "React.js",
      "MySQL",
      "REST APIs",
    ],
    github:
      "https://github.com/AI-Hospital-Team/Ai-Powered_Smart_Hospital_Management_System",
    demo:
      "https://ai-powered-smart-hospital-managemen.vercel.app/",
  },
];

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">
        <div className="projects-header">
          <span className="section-tag">MY PROJECTS</span>

          <h2>
            Things I've <span>Built.</span>
          </h2>

          <p>
            Selected projects where I've applied my technical
            knowledge to build practical applications.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-image-wrapper">
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  className="project-image"
                  loading="lazy"
                />
              </div>

              <div className="project-content">
                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-tech">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-links">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-demo-btn"
                  >
                    <ExternalLink size={15} />
                    Live Demo
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-code-btn"
                  >
                    <FaGithub size={16} />
                    GitHub
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;