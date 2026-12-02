const projects = [
  {
    name: 'FinSight-AI',
    url: 'https://github.com/yugibuten/FinSight-AI',
    description: 'AI-powered financial insights platform that analyzes market data and user activity to generate forecasts, identify trends, and provide personalized recommendations.',
    technologies: ['Python', 'TypeScript', 'CSS', 'Mako'],
  },
  {
    name: 'voice_assistant',
    url: 'https://github.com/yugibuten/voice_assistant',
    description: 'A Python-based voice assistant that recognizes spoken commands, processes user requests, and delivers speech-based responses to automate everyday tasks.',
    technologies: ['Python'],
  },
  {
    name: 'Llama2-Fine-Tuning',
    url: 'https://github.com/yugibuten/Llama2-Fine-Tuning',
    description: 'A Jupyter Notebook project demonstrating parameter-efficient fine-tuning of Meta’s LLaMA 2 model for customized language tasks.',
    technologies: ['Jupyter Notebook', 'Meta LLaMA 2'],
  },
  {
    name: 'pso-neural-network',
    url: 'https://github.com/yugibuten/pso-neural-network',
    description: 'A NumPy neural network trained using informant-based particle swarm optimization to classify banknotes, with reproducible experiments and convergence visualizations.',
    technologies: ['Python', 'NumPy', 'particle swarm optimization'],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="projects-preview content-section" aria-labelledby="projects-title">
      <div className="projects-heading">
        <div>
          <p className="section-eyebrow">What I’ve built</p>
          <h2 id="projects-title">Projects<span>.</span></h2>
        </div>
      </div>
      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.name}>
            <div className="project-card-top">
              <span className="project-card-label">Selected work</span>
              <svg className="project-card-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <path d="M5 10h9l3 3h10v12H5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                <path d="M5 10V7h8l3 3h11v3" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </div>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <ul className="project-tags" aria-label="Tech stack">
              {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
            </ul>
            <a className="project-github-link" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.name} on GitHub (opens in a new tab)`}>
              View on GitHub <span aria-hidden="true">↗</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
