import './globals.css';

export const metadata = {
  title: 'Mohammad Safwan | AI Engineer',
  description: 'Mohammad Safwan is an AI engineer building LLM applications, RAG systems, and backend services.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          if (performance.getEntriesByType('navigation')[0]?.type === 'reload') {
            history.scrollRestoration = 'manual';
            history.replaceState(history.state, '', location.pathname + location.search);
            window.scrollTo(0, 0);
            window.addEventListener('load', () => window.scrollTo(0, 0), { once: true });
          }
        ` }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Alan+Sans:wght@400;700&family=Poppins:wght@300;400;600&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
