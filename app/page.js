import Image from 'next/image';
import Experience from './components/Experience';
import Navigation from './components/Navigation';
import Projects from './components/Projects';
import Writing from './components/Writing';

export default function Home() {
  return (
    <main id="home" className="portfolio">
      <header className="site-header">
        <a className="site-name" href="#home" aria-label="Mohammad Safwan, home">
          <span className="site-name-initial">M</span>Safwan
        </a>
        <Navigation />
        <a className="cv-button" href="/Safwan_Resume.pdf" download>Download CV</a>
      </header>

      <section className="hero-layout" aria-labelledby="hero-title">
        <div className="minimal-portrait">
          <Image
            src="/safwan-portrait-cutout.png"
            alt="Portrait of Mohammad Safwan"
            fill
            priority
            sizes="(max-width: 700px) 180px, 280px"
          />
        </div>
        <div className="hero-introduction">
          <p className="section-eyebrow">AI Engineer · Dubai</p>
          <h1 id="hero-title" className="hero-title">Mohammad Safwan</h1>
          <p className="minimal-introduction">
            I build LLM applications, RAG systems, and the backends that support them.
          </p>
          <div className="hero-socials" aria-label="Social and contact links">
            <a href="https://www.linkedin.com/in/mohammad-safwan-74a894219/" aria-label="LinkedIn (opens in a new tab)" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9A1.55 1.55 0 0 0 3.55 22h16.9A1.55 1.55 0 0 0 22 20.45V3.55A1.55 1.55 0 0 0 20.45 2ZM8.1 19H5.13V9.46H8.1ZM6.61 8.16a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44ZM19 19h-2.96v-4.64c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46V19H9.74V9.46h2.84v1.3h.04a3.11 3.11 0 0 1 2.8-1.54c2.99 0 3.58 1.97 3.58 4.53Z" /></svg>
            </a>
            <a href="https://github.com/yugibuten" aria-label="GitHub (opens in a new tab)" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.13c-3.1.68-3.75-1.32-3.75-1.32-.51-1.3-1.24-1.65-1.24-1.65-1.01-.7.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15 1 1.7 2.61 1.21 3.25.93.1-.72.39-1.21.7-1.49-2.48-.28-5.1-1.24-5.1-5.49 0-1.21.43-2.2 1.14-2.98-.11-.28-.5-1.41.11-2.94 0 0 .93-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.53.22 2.66.11 2.94a4.27 4.27 0 0 1 1.14 2.98c0 4.26-2.62 5.2-5.12 5.48.4.35.76 1.03.76 2.07v3.13c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" /></svg>
            </a>
            <a href="mailto:msafwan2002@gmail.com" aria-label="Email">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>
            </a>
            <a href="https://medium.com/@msafwan2002" aria-label="Medium (opens in a new tab)" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.7 12c0 3.36-2.6 6.09-5.8 6.09S2.1 15.36 2.1 12 4.7 5.91 7.9 5.91s5.8 2.73 5.8 6.09Zm6.36 0c0 3.16-1.3 5.73-2.9 5.73s-2.9-2.57-2.9-5.73 1.3-5.73 2.9-5.73 2.9 2.57 2.9 5.73Zm2.84 0c0 2.83-.46 5.12-1.03 5.12s-1.03-2.29-1.03-5.12.46-5.12 1.03-5.12S22.9 9.17 22.9 12Z" /></svg>
            </a>
          </div>
        </div>
      </section>

      <Experience />

      <section id="stack" className="skills-section content-section" aria-labelledby="stack-title">
        <div className="section-heading">
          <p className="section-eyebrow">Tools &amp; technologies</p>
          <h2 id="stack-title">Stack<span>.</span></h2>
        </div>
        <div className="skills-list">
          <div><h3>GenAI &amp; Agents</h3><p>LLMs · RAG · LangChain · LangGraph · LlamaIndex · LiteLLM · OpenAI API · Claude · Vector Databases</p></div>
          <div><h3>ML &amp; NLP</h3><p>PyTorch · TensorFlow · NLP · Hugging Face · QLoRA/PEFT · Model Evaluation</p></div>
          <div><h3>Backend &amp; Data</h3><p>Python · FastAPI · Flask · React · SQL · MySQL · PostgreSQL · MongoDB · ETL · Apache Kafka</p></div>
          <div><h3>Cloud &amp; DevOps</h3><p>AWS · Azure · Docker · CI/CD · Git/GitHub · Performance Monitoring</p></div>
        </div>
      </section>

      <Projects />

      <Writing />

      <section id="contact" className="contact-section content-section" aria-labelledby="contact-title">
        <div className="section-heading">
          <p className="section-eyebrow">Contact</p>
          <h2 id="contact-title">Let’s connect<span>.</span></h2>
        </div>
        <a className="contact-mail" href="mailto:msafwan2002@gmail.com">msafwan2002@gmail.com</a>
        <div className="contact-links">
          <a href="https://www.linkedin.com/in/mohammad-safwan-74a894219/" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span><span className="visually-hidden"> (opens in a new tab)</span></a>
          <a href="https://github.com/yugibuten" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span><span className="visually-hidden"> (opens in a new tab)</span></a>
          <a href="https://medium.com/@msafwan2002" target="_blank" rel="noopener noreferrer">Medium <span aria-hidden="true">↗</span><span className="visually-hidden"> (opens in a new tab)</span></a>
        </div>
      </section>
    </main>
  );
}
