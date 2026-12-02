const journey = [
  { type: 'Work', title: 'Database Developer & Analyst', organization: 'Leemat Infosystems Inc.', location: 'Remote, USA', dates: 'Sep 2026 – Present', technologies: ['SQL', 'Data analysis'], description: 'Manages and maintains company databases using SQL while preserving data integrity. Analyses data for stakeholder reporting and documents data processes and procedures.' },
  { type: 'Work', title: 'Data Engineer Intern', organization: 'baraka (YC S21)', location: 'Dubai (Remote)', dates: 'Feb 2026 – Apr 2026', technologies: ['LangGraph', 'FastAPI', 'LiteLLM', 'ETL'], description: 'Designed and deployed a conversational financial assistant that answers natural-language questions using real-time financial data. Built the agent with LangGraph and LiteLLM, served it through FastAPI, and integrated Claude Sonnet. Developed ETL pipelines for structured and unstructured financial data with validation and integrity checks, and optimised MySQL and MongoDB query performance.' },
  { type: 'Education', title: 'MSc Artificial Intelligence', organization: 'Heriot-Watt University', location: 'Dubai, UAE', dates: 'Jan 2026 – Present' },
  { type: 'Work', title: 'Associate Software Developer', organization: 'Quantum Acumen Pvt. Ltd.', location: 'Remote, India', dates: 'Jul 2024 – Nov 2025', technologies: ['Python', 'RAG', 'LangChain', 'Azure'], description: 'Built LLM-powered SQL retrieval systems, RAG applications, AI agents, and voice-processing workflows.', details: <><ul><li><strong>LLM-Powered SQL Retrieval Systems:</strong> Designed and developed natural-language-to-SQL solutions using Python and LLMs, enabling users to query structured databases through conversational interfaces. Integrated SQL execution tools with Azure SQL Database and implemented retrieval workflows to improve query accuracy and response reliability.</li><li><strong>RAG Architecture &amp; Framework Optimization:</strong> Built Retrieval-Augmented Generation (RAG) applications using LangChain and LlamaIndex, including document-based question-answering systems and PDF chat applications. Evaluated framework performance, identified latency and hallucination issues, and developed a LangChain-based SQL tool-calling proof of concept as an alternative to the existing LlamaIndex implementation, achieving approximately 2.8-second response latency in testing.</li><li><strong>AI Agents &amp; Tool Orchestration:</strong> Developed experimental LLM-powered agents capable of interacting with external tools, executing multi-step workflows, and handling system-level errors. Explored agent orchestration using LangChain, CrewAI, and Model Context Protocol (MCP) servers.</li><li><strong>Speech &amp; Voice AI Integration:</strong> Developed voice-processing workflows integrating OpenAI Whisper and AssemblyAI for speech-to-text transcription and natural-language processing.</li><li><strong>Backend Engineering &amp; Infrastructure:</strong> Built Python-based backend services and API integrations using FastAPI. Worked with Docker, CI/CD pipelines, and Microsoft Azure while gaining exposure to distributed data pipelines and infrastructure technologies including Apache Kafka, MQTT, and Fluentd.</li></ul><p><strong>Technologies:</strong> Python, FastAPI, LangChain, LlamaIndex, OpenAI, Azure SQL, Microsoft Azure, Whisper, AssemblyAI, CrewAI, MCP, Docker, CI/CD, Apache Kafka, MQTT, Fluentd.</p></> },
  { type: 'Work', title: 'Software Engineer Intern', organization: 'Quantum Acumen Pvt. Ltd.', location: 'Remote, India', dates: 'Jan 2024 – Jul 2024', technologies: ['Flask', 'FastAPI', 'React', 'AWS S3'], description: <>Engineered backend components and REST API services using <strong>Flask and FastAPI</strong>, supporting application workflows, data processing, and frontend-backend communication. Worked with <strong>AWS S3</strong> for cloud-based object storage and file management, and contributed to building responsive frontend components using <strong>React</strong>, following UI/UX specifications created in Figma. Played a role in developing an <strong>LLM-integrated analytics application</strong>, implementing AI-driven insight generation, data visualization, performance metrics, and automated PowerPoint reporting to transform application data into actionable business intelligence.</> },
  { type: 'Education', title: "Bachelor’s in Computer Science (B.Tech)", organization: 'SCMS School of Engineering and Technology', location: 'Kerala, India', dates: 'May 2020 – May 2024', description: 'CGPA: 7.7' },
].reverse();

export default function Experience() {
  return (
    <section id="experience" className="experience-section content-section" aria-labelledby="experience-title">
      <div className="section-heading">
        <p className="section-eyebrow">Experience</p>
        <h2 id="experience-title">My Journey<span>.</span></h2>
      </div>
      <div className="experience-list">
        {journey.map((item) => (
          <article className="experience-item" key={`${item.title}-${item.organization}`}>
            <div className="experience-item-heading">
              <div>
                <p className="experience-type">{item.type}</p>
                <h3>{item.title}</h3>
                <p className="experience-organization">{item.organization}</p>
                <p className="experience-location">{item.location}</p>
              </div>
              <p className="experience-dates">{item.dates}</p>
            </div>
            {item.description && <p className="experience-description">{item.description}</p>}
            {item.technologies && <ul className="experience-technologies" aria-label="Technologies">{item.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>}
            {item.details && <details className="experience-details"><summary>View full experience</summary><div className="experience-details-content">{item.details}</div></details>}
          </article>
        ))}
      </div>
    </section>
  );
}
