const articles = [
  {
    number: '01',
    topic: 'AI Agents',
    title: 'Deep Dive into AI Agents: How They Actually Work (With Python Code)',
    description: 'Understand the ReAct architecture, explore how LLMs use tools, and build your own AI agent from scratch using Python.',
    url: 'https://medium.com/@msafwan2002/deep-dive-into-ai-agents-how-they-actually-work-with-python-code-f326af299065',
  },
  {
    number: '02',
    topic: 'World Models',
    title: 'What If AI Could Predict Before It Acts? Understanding World Models',
    description: 'How AI learns to imagine, predict, and understand the world around it.',
    url: 'https://medium.com/@msafwan2002/what-if-ai-could-predict-before-it-acts-understanding-world-models-631bef6b3964',
  },
  {
    number: '03',
    topic: 'AI Decision Systems',
    title: 'What Is Jev? What If AI Didn’t Have to Generate Text to Make Decisions?',
    description: 'How Jev approaches classification, scoring, and decision-making without relying on conversational text generation.',
    url: 'https://medium.com/@msafwan2002/what-is-jev-what-if-ai-didnt-have-to-generate-text-to-make-decisions-6e0cb8c896a5',
  },
];

export default function Writing() {
  return (
    <section id="writing" className="writing-section content-section" aria-labelledby="writing-title">
      <div className="section-heading">
        <p className="section-eyebrow">Ideas &amp; explorations</p>
        <h2 id="writing-title">Featured writing<span>.</span></h2>
      </div>
      <div className="writing-list">
        {articles.map((article) => (
          <a
            className="writing-card"
            href={article.url}
            key={article.number}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${article.title} (opens in a new tab)`}
          >
            <span className="writing-number" aria-hidden="true">{article.number}</span>
            <span className="writing-copy">
              <span className="writing-topic">{article.topic}</span>
              <span className="writing-title">{article.title}</span>
              <span className="writing-description">{article.description}</span>
            </span>
            <span className="writing-read-link">Read on Medium <span className="writing-arrow" aria-hidden="true">↗</span></span>
          </a>
        ))}
      </div>
    </section>
  );
}
