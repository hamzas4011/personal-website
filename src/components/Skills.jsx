import "../styles/Skills.css";
import { FaPython, FaReact, FaChevronDown, FaMicrosoft } from "react-icons/fa";
import {
  SiTypescript, SiNextdotjs, SiDotnet, SiTailwindcss, SiClaude, SiLangchain,
  SiPostgresql, SiDocker
} from "react-icons/si";
import { VscAzure } from "react-icons/vsc";

const skillCategories = [
  {
    title: "Frontend",
    skills: [
      { name: "TypeScript", Icon: SiTypescript, className: "typescript" },
      { name: "React", Icon: FaReact, className: "react" },
      { name: "Next.js", Icon: SiNextdotjs, className: "nextjs" },
      { name: "Tailwind CSS", Icon: SiTailwindcss, className: "tailwind" },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "C#", Icon: FaMicrosoft, className: "csharp" },
      { name: ".NET", Icon: SiDotnet, className: "dotnet" },
      { name: "PostgreSQL", Icon: SiPostgresql, className: "postgresql" },
      { name: "Docker", Icon: SiDocker, className: "docker" },
    ],
  },
  {
    title: "AI & Cloud",
    skills: [
      { name: "Python", Icon: FaPython, className: "python" },
      { name: "Claude API", Icon: SiClaude, className: "claude" },
      { name: "LangChain", Icon: SiLangchain, className: "langchain" },
      { name: "Azure", Icon: VscAzure, className: "azure" },
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="skills">
      <div className="skills-box">
        <h2>Skills</h2>

        <div className="skills-categories">
          {skillCategories.map(({ title, skills }) => (
            <div key={title} className="skills-category">
              <h3>{title}</h3>
              <ul className="skills-list">
                {skills.map(({ name, Icon, className }) => (
                  <li key={name} className="skill-item">
                    <Icon className={`skill-icon ${className}`} aria-hidden="true" />
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <a href="#projects" className="scroll-down" aria-label="Scroll to Projects section">
        <FaChevronDown className="scroll-icon" aria-hidden="true" />
      </a>
    </section>
  );
};

export default Skills;
