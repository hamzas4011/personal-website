import "../styles/About.css";
import { FaUniversalAccess, FaRobot, FaChevronDown } from "react-icons/fa";
import { VscAzure } from "react-icons/vsc";

const highlights = [
  { label: "Azure AI Fundamentals certified", Icon: VscAzure, className: "azure" },
  { label: "Universal design", Icon: FaUniversalAccess, className: "access" },
  { label: "AI agents & features", Icon: FaRobot, className: "ai" },
];

export function About() {
  return (
    <section id="about" className="about">
      <div className="about-box">
        <h2>About</h2>
        <p>
          I&apos;m a full-stack developer in Oslo with a Master&apos;s in Applied Computer and
          Information Technology from OsloMet, specialising in universal design. I build web
          applications with TypeScript, React, C# and .NET, and I care about making them
          accessible and easy to use.
        </p>
        <p>
          My recent work focuses on AI. I&apos;ve built a knowledge assistant that answers
          questions from documents (RAG, .NET and React) and a local AI agent with tool calling
          and memory. I&apos;ve also completed Glasspaper Academy&apos;s programme in cloud, AI
          and the Microsoft stack, and I&apos;m Azure AI Fundamentals (AI-901) certified.
        </p>
        <p>Outside of coding, I enjoy reading, gaming and hiking.</p>
        <ul className="about-icons">
          {highlights.map(({ label, Icon, className }) => (
            <li key={label} className="about-item">
              <Icon className={`icon ${className}`} aria-hidden="true" />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>

      <a href="#projects" className="scroll-down" aria-label="Scroll to Projects section">
        <FaChevronDown className="scroll-icon" aria-hidden="true" />
      </a>
    </section>
  );
}

export default About;
